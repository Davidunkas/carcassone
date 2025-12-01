import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-bold transition-all transform active:scale-95 duration-200 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-carc-text text-white shadow-lg hover:shadow-xl hover:bg-slate-800",
    secondary: "bg-carc-roadDark text-white shadow-md hover:bg-amber-700",
    outline: "border-2 border-carc-text text-carc-text hover:bg-carc-text hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};