// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@chainlink/contracts/src/v0.8/interfaces/VRFCoordinatorV2Interface.sol";
import "@chainlink/contracts/src/v0.8/VRFConsumerBaseV2.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title LuckyPool
 * @dev A decentralized lottery smart contract using Chainlink VRF for provably fair randomness
 */
contract LuckyPool is VRFConsumerBaseV2, Ownable, ReentrancyGuard {
    
    // Chainlink VRF Variables
    VRFCoordinatorV2Interface private immutable i_vrfCoordinator;
    bytes32 private immutable i_gasLane;
    uint64 private immutable i_subscriptionId;
    uint32 private immutable i_callbackGasLimit;
    uint16 private constant REQUEST_CONFIRMATIONS = 3;
    uint32 private constant NUM_WORDS = 5;

    // Pool Structure
    struct Pool {
        uint256 id;
        string name;
        uint256 ticketPrice;
        uint256 prizePool;
        uint256 maxParticipants;
        uint256 endTime;
        PoolStatus status;
        uint8[5] winningNumbers;
        address winner;
    }

    // Ticket Structure
    struct Ticket {
        uint256 poolId;
        address owner;
        uint8[5] numbers;
        uint256 purchaseTime;
    }

    // Pool Status Enum
    enum PoolStatus {
        Active,
        Drawing,
        Completed,
        Cancelled
    }

    // State Variables
    uint256 public poolCounter;
    uint256 public ticketCounter;
    uint256 public platformFeePercent = 10; // 10% platform fee
    
    mapping(uint256 => Pool) public pools;
    mapping(uint256 => Ticket[]) public poolTickets;
    mapping(uint256 => uint256) public vrfRequestToPool;
    mapping(address => uint256[]) public userTickets;

    // Events
    event PoolCreated(uint256 indexed poolId, string name, uint256 ticketPrice, uint256 maxParticipants, uint256 endTime);
    event TicketPurchased(uint256 indexed poolId, address indexed buyer, uint256 ticketId, uint8[5] numbers);
    event DrawInitiated(uint256 indexed poolId, uint256 requestId);
    event WinnerSelected(uint256 indexed poolId, address indexed winner, uint256 prize, uint8[5] winningNumbers);
    event PrizeClaimed(uint256 indexed poolId, address indexed winner, uint256 amount);
    event PoolCancelled(uint256 indexed poolId);

    // Errors
    error PoolNotActive();
    error PoolFull();
    error InvalidTicketPrice();
    error InvalidNumbers();
    error PoolNotEnded();
    error NotWinner();
    error AlreadyClaimed();
    error TransferFailed();

    constructor(
        address vrfCoordinatorV2,
        bytes32 gasLane,
        uint64 subscriptionId,
        uint32 callbackGasLimit
    ) VRFConsumerBaseV2(vrfCoordinatorV2) {
        i_vrfCoordinator = VRFCoordinatorV2Interface(vrfCoordinatorV2);
        i_gasLane = gasLane;
        i_subscriptionId = subscriptionId;
        i_callbackGasLimit = callbackGasLimit;
    }

    /**
     * @dev Create a new lottery pool
     */
    function createPool(
        string memory _name,
        uint256 _ticketPrice,
        uint256 _maxParticipants,
        uint256 _duration
    ) external onlyOwner returns (uint256) {
        poolCounter++;
        
        pools[poolCounter] = Pool({
            id: poolCounter,
            name: _name,
            ticketPrice: _ticketPrice,
            prizePool: 0,
            maxParticipants: _maxParticipants,
            endTime: block.timestamp + _duration,
            status: PoolStatus.Active,
            winningNumbers: [0, 0, 0, 0, 0],
            winner: address(0)
        });

        emit PoolCreated(poolCounter, _name, _ticketPrice, _maxParticipants, block.timestamp + _duration);
        return poolCounter;
    }

    /**
     * @dev Purchase a ticket for a specific pool
     */
    function purchaseTicket(uint256 _poolId, uint8[5] calldata _numbers) external payable nonReentrant {
        Pool storage pool = pools[_poolId];
        
        if (pool.status != PoolStatus.Active) revert PoolNotActive();
        if (poolTickets[_poolId].length >= pool.maxParticipants) revert PoolFull();
        if (msg.value != pool.ticketPrice) revert InvalidTicketPrice();
        if (!_validateNumbers(_numbers)) revert InvalidNumbers();

        ticketCounter++;
        
        Ticket memory newTicket = Ticket({
            poolId: _poolId,
            owner: msg.sender,
            numbers: _numbers,
            purchaseTime: block.timestamp
        });

        poolTickets[_poolId].push(newTicket);
        userTickets[msg.sender].push(ticketCounter);

        // Add to prize pool (minus platform fee)
        uint256 prizeContribution = (msg.value * (100 - platformFeePercent)) / 100;
        pool.prizePool += prizeContribution;

        emit TicketPurchased(_poolId, msg.sender, ticketCounter, _numbers);
    }

    /**
     * @dev Initiate the draw for a pool using Chainlink VRF
     */
    function initiateDraw(uint256 _poolId) external onlyOwner {
        Pool storage pool = pools[_poolId];
        
        if (pool.status != PoolStatus.Active) revert PoolNotActive();
        if (block.timestamp < pool.endTime) revert PoolNotEnded();

        pool.status = PoolStatus.Drawing;

        uint256 requestId = i_vrfCoordinator.requestRandomWords(
            i_gasLane,
            i_subscriptionId,
            REQUEST_CONFIRMATIONS,
            i_callbackGasLimit,
            NUM_WORDS
        );

        vrfRequestToPool[requestId] = _poolId;
        emit DrawInitiated(_poolId, requestId);
    }

    /**
     * @dev Callback function for Chainlink VRF
     */
    function fulfillRandomWords(uint256 requestId, uint256[] memory randomWords) internal override {
        uint256 poolId = vrfRequestToPool[requestId];
        Pool storage pool = pools[poolId];

        // Generate winning numbers (1-49)
        uint8[5] memory winningNumbers;
        for (uint256 i = 0; i < 5; i++) {
            winningNumbers[i] = uint8((randomWords[i] % 49) + 1);
        }

        pool.winningNumbers = winningNumbers;
        
        // Find winner
        address winner = _findWinner(poolId, winningNumbers);
        pool.winner = winner;
        pool.status = PoolStatus.Completed;

        if (winner != address(0)) {
            emit WinnerSelected(poolId, winner, pool.prizePool, winningNumbers);
        }
    }

    /**
     * @dev Find the winner based on matching numbers
     */
    function _findWinner(uint256 _poolId, uint8[5] memory _winningNumbers) internal view returns (address) {
        Ticket[] storage tickets = poolTickets[_poolId];
        address bestMatch = address(0);
        uint256 bestMatchCount = 0;

        for (uint256 i = 0; i < tickets.length; i++) {
            uint256 matchCount = _countMatches(tickets[i].numbers, _winningNumbers);
            if (matchCount > bestMatchCount) {
                bestMatchCount = matchCount;
                bestMatch = tickets[i].owner;
            }
        }

        return bestMatch;
    }

    /**
     * @dev Count matching numbers between ticket and winning numbers
     */
    function _countMatches(uint8[5] memory _ticketNumbers, uint8[5] memory _winningNumbers) internal pure returns (uint256) {
        uint256 matches = 0;
        for (uint256 i = 0; i < 5; i++) {
            for (uint256 j = 0; j < 5; j++) {
                if (_ticketNumbers[i] == _winningNumbers[j]) {
                    matches++;
                    break;
                }
            }
        }
        return matches;
    }

    /**
     * @dev Validate ticket numbers (1-49, no duplicates)
     */
    function _validateNumbers(uint8[5] calldata _numbers) internal pure returns (bool) {
        for (uint256 i = 0; i < 5; i++) {
            if (_numbers[i] < 1 || _numbers[i] > 49) return false;
            for (uint256 j = i + 1; j < 5; j++) {
                if (_numbers[i] == _numbers[j]) return false;
            }
        }
        return true;
    }

    /**
     * @dev Claim prize for winner
     */
    function claimPrize(uint256 _poolId) external nonReentrant {
        Pool storage pool = pools[_poolId];
        
        if (pool.status != PoolStatus.Completed) revert PoolNotActive();
        if (pool.winner != msg.sender) revert NotWinner();
        if (pool.prizePool == 0) revert AlreadyClaimed();

        uint256 prize = pool.prizePool;
        pool.prizePool = 0;

        (bool success, ) = payable(msg.sender).call{value: prize}("");
        if (!success) revert TransferFailed();

        emit PrizeClaimed(_poolId, msg.sender, prize);
    }

    /**
     * @dev Get pool details
     */
    function getPool(uint256 _poolId) external view returns (Pool memory) {
        return pools[_poolId];
    }

    /**
     * @dev Get tickets for a pool
     */
    function getPoolTickets(uint256 _poolId) external view returns (Ticket[] memory) {
        return poolTickets[_poolId];
    }

    /**
     * @dev Get user's tickets
     */
    function getUserTickets(address _user) external view returns (uint256[] memory) {
        return userTickets[_user];
    }

    /**
     * @dev Withdraw platform fees
     */
    function withdrawFees() external onlyOwner {
        uint256 balance = address(this).balance;
        (bool success, ) = payable(owner()).call{value: balance}("");
        if (!success) revert TransferFailed();
    }

    /**
     * @dev Update platform fee percentage
     */
    function setPlatformFee(uint256 _feePercent) external onlyOwner {
        require(_feePercent <= 20, "Fee too high");
        platformFeePercent = _feePercent;
    }

    receive() external payable {}
}
