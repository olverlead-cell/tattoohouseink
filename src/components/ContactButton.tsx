import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ContactButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  label?: string;
  onClick?: () => void;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'Agendar Cita',
  onClick,
  className = '',
  ...props
}) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02, backgroundColor: '#FFFFFF', color: '#0C0C0C' }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={`rounded-full px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest select-none cursor-pointer border border-white bg-transparent text-white transition-all duration-200 shadow-sm ${className}`}
      {...props}
    >
      {label}
    </motion.button>
  );
};

export default ContactButton;
