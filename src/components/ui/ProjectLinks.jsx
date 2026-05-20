// Helper to render project link buttons/icons for GitHub, Android, iOS
import React from 'react';
import { FaGithub, FaAndroid, FaApple } from 'react-icons/fa';
import { motion } from 'framer-motion';

const linkMeta = [
  {
    key: 'github',
    icon: FaGithub,
    label: 'GitHub',
    color: 'from-gray-700 to-gray-900',
    hoverColor: 'hover:from-gray-600 hover:to-gray-800',
    textColor: 'text-foreground',
  },
  {
    key: 'android',
    icon: FaAndroid,
    label: 'Play Store',
    color: 'from-green-500 to-emerald-600',
    hoverColor: 'hover:from-green-600 hover:to-emerald-700',
    textColor: 'text-foreground',
  },
  {
    key: 'ios',
    icon: FaApple,
    label: 'App Store',
    color: 'from-slate-100 to-gray-200',
    hoverColor: 'hover:from-slate-200 hover:to-gray-300',
    textColor: 'text-gray-900',
  },
];

export function ProjectLinks({ links, size = 'md', className = '' }) {
  if (!links) return null;
  return (
    <div className={`flex gap-3 ${size === 'sm' ? 'mt-2' : 'mt-4'} ${className}`}>
      {linkMeta.map(({ key, icon: Icon, label, color, hoverColor, textColor }) => {
        const url = links[key];
        if (!url) return null;
        if (typeof url !== 'string' || !url.trim()) return null;
        return (
          <motion.a
            key={key}
            href={url}
            className={`inline-flex items-center gap-2 rounded-lg border-0 px-4 py-2.5 text-sm font-medium bg-gradient-to-r ${color} ${hoverColor} ${textColor} transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:scale-110 shadow-lg hover:shadow-xl`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label={label}
          >
            <Icon className={size === 'sm' ? 'text-base' : 'text-lg'} />
            <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>{label}</span>
          </motion.a>
        );
      })}
    </div>
  );
}
