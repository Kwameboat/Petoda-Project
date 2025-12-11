import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  to, 
  onClick, 
  variant = 'primary', 
  className = '', 
  type = 'button',
  fullWidth = false
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 border text-base font-medium rounded-md transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "border-transparent text-white bg-petoda-gold hover:bg-amber-700 focus:ring-amber-500",
    secondary: "border-transparent text-white bg-petoda-dark hover:bg-slate-800 focus:ring-slate-500",
    outline: "border-petoda-gold text-petoda-gold bg-transparent hover:bg-amber-50 focus:ring-amber-500",
    white: "border-transparent text-petoda-dark bg-white hover:bg-gray-100 focus:ring-white",
  };

  const widthClass = fullWidth ? "w-full" : "";

  const classes = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  if (to) {
    const handleNav = (e: React.MouseEvent) => {
      e.preventDefault();
      window.location.hash = to;
      if (onClick) onClick();
    };

    return (
      <a href={`#${to}`} className={classes} onClick={handleNav}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
};

export default Button;