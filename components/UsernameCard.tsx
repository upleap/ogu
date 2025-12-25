import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface UsernameCardProps {
  username: string;
}

const UsernameCard: React.FC<UsernameCardProps> = ({ username }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(username);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      onClick={handleCopy}
      className="group relative flex items-center justify-between p-4 bg-dark-surface border border-dark-border rounded-lg hover:border-brand/50 hover:bg-[#232323] cursor-pointer transition-all duration-200"
    >
      <span className="font-mono text-base text-dark-text group-hover:text-brand transition-colors truncate pr-8">
        @{username}
      </span>
      <div className="absolute right-4 text-dark-muted group-hover:text-brand transition-colors">
        {copied ? <Check size={16} /> : <Copy size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />}
      </div>
    </div>
  );
};

export default UsernameCard;