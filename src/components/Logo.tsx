interface LogoProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

const Logo = ({ className = '', size = 'medium' }: LogoProps) => {
  const sizeMap = {
    small: 32,
    medium: 48,
    large: 64
  };

  const iconSize = sizeMap[size];

  return (
    <div className={`logo-container ${className}`}>
      <svg 
        width={iconSize} 
        height={iconSize} 
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="logo-icon"
      >
        {/* Background Circle */}
        <circle cx="32" cy="32" r="30" fill="url(#logoGradient)" stroke="currentColor" strokeWidth="2"/>
        
        {/* Shopping Bag Icon */}
        <path 
          d="M20 24L18 48C18 49.1046 18.8954 50 20 50H44C45.1046 50 46 49.1046 46 48L44 24H20Z" 
          fill="currentColor" 
          opacity="0.9"
        />
        <path 
          d="M18 24C18 22.8954 18.8954 22 20 22H24C25.1046 22 26 22.8954 26 24V26H38V24C38 22.8954 38.8954 22 40 22H44C45.1046 22 46 22.8954 46 24" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
        
        {/* Leader Crown */}
        <path 
          d="M28 18L30 28L32 22L34 28L36 18" 
          stroke="url(#logoGradient)" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          fill="url(#logoGradient)"
        />
        
        {/* Star Accent */}
        <circle cx="50" cy="14" r="3" fill="currentColor" opacity="0.6"/>
        
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF6A00" />
            <stop offset="100%" stopColor="#FF8C42" />
          </linearGradient>
        </defs>
      </svg>
      <div className="logo-text-group">
        <span className="logo-text">Bulk Store Leader</span>
        <span className="logo-subtitle">Wholesale</span>
      </div>
    </div>
  );
};

export default Logo;

