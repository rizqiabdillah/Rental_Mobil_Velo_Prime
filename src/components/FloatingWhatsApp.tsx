import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../utils/whatsapp';
import './FloatingWhatsApp.css';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="floating-wa-label">Chat WhatsApp</span>
    </a>
  );
};
