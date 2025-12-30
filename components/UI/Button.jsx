import React from 'react';

const Button = ({
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-gold text-brand-900 hover:bg-brand-goldLight focus:ring-brand-gold",
    secondary: "bg-brand-900 text-white hover:bg-brand-800 focus:ring-brand-800",
    outline: "border border-brand-900 text-brand-900 hover:bg-gray-100 focus:ring-brand-900",
    ghost: "text-brand-700 hover:bg-gray-100 hover:text-brand-900",
  };

  const sizes = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-base",
    lg: "h-12 px-8 text-lg",
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;