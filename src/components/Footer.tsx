import React from 'react';
import { motion } from 'framer-motion';
import { Clover, Twitter, Github, MessageCircle, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const links = {
    product: ['Pools', 'My Tickets', 'Winners', 'How It Works'],
    resources: ['Documentation', 'Smart Contracts', 'Audit Report', 'FAQ'],
    legal: ['Terms of Service', 'Privacy Policy', 'Cookie Policy'],
  };

  const socials = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: MessageCircle, href: '#', label: 'Discord' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer className="relative py-16 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
                <Clover className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">LuckyPool</span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-sm">
              The most transparent and fair decentralized lottery on the blockchain. 
              Powered by Chainlink VRF for provably fair draws.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-primary/20 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-gray-400" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 capitalize">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 LuckyPool. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm">Built on</span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-500" />
              <span className="text-sm text-gray-300">Neura Testnet</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;