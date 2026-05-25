import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  href, 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyles = "group inline-flex items-center justify-center space-x-3 rounded-full transition-all font-bold uppercase tracking-widest";
  
  const variants = {
    primary: "bg-yellow-600 hover:bg-yellow-500 text-white shadow-[0_0_20px_rgba(202,138,4,0.2)] hover:shadow-[0_0_30px_rgba(202,138,4,0.4)]",
    outline: "bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white",
    ghost: "bg-transparent hover:bg-white/10 text-white"
  };
  
  const sizes = {
    sm: "px-6 py-3 text-[10px]",
    md: "px-8 md:px-10 py-4 md:py-5 text-xs",
    lg: "px-10 md:px-12 py-5 md:py-6 text-sm"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    // Si es un link externo (empieza con http)
    if (href.startsWith('http')) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClassName}>
          {icon && <span className="text-yellow-500">{icon}</span>}
          <span>{children}</span>
        </a>
      );
    }
    // Si es un ancla interna
    return (
      <a href={href} className={combinedClassName}>
        {icon && <span className="text-yellow-500">{icon}</span>}
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {icon && <span className="text-yellow-500">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

export default Button;
