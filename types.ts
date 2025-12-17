import React from 'react';

export type HaramiCode = string;

export interface PopupProps {
  isOpen: boolean;
  code: HaramiCode;
  onClose: () => void;
}

export interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger';
}