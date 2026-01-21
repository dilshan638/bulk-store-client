interface BSLLogoProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'square' | 'banner';
}

const BSLLogo = ({ className = '', size = 'medium', variant = 'square' }: BSLLogoProps) => {
  const sizeMap = {
    small: { square: 40, text: 16 },
    medium: { square: 64, text: 24 },
    large: { square: 96, text: 36 }
  };

  const dimensions = sizeMap[size];

  if (variant === 'banner') {
    return (
      <div className={`bsl-logo-banner ${className}`}>
        <svg 
          width={dimensions.square} 
          height={dimensions.square} 
          viewBox="0 0 64 64" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="bsl-logo-icon"
        >
          <defs>
            <linearGradient id="bslGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A90E2" />
              <stop offset="100%" stopColor="#2E5C8A" />
            </linearGradient>
          </defs>
          {/* Background Square */}
          <rect width="64" height="64" rx="8" fill="url(#bslGradient)"/>
          
          {/* BSL Text */}
          <text 
            x="32" 
            y="28" 
            fontSize="28" 
            fontWeight="700" 
            fill="white" 
            textAnchor="middle" 
            fontFamily="Arial, sans-serif"
            letterSpacing="2"
          >
            BSL
          </text>
          
          {/* Boxes Illustration */}
          {/* Bottom Left Box */}
          <rect x="12" y="42" width="14" height="10" fill="white" opacity="0.9" rx="1"/>
          <line x1="12" y1="46" x2="26" y2="46" stroke="#2E5C8A" strokeWidth="0.5"/>
          <line x1="19" y1="42" x2="19" y2="52" stroke="#2E5C8A" strokeWidth="0.5"/>
          
          {/* Bottom Right Box */}
          <rect x="28" y="42" width="14" height="10" fill="white" opacity="0.9" rx="1"/>
          <line x1="28" y1="46" x2="42" y2="46" stroke="#2E5C8A" strokeWidth="0.5"/>
          <line x1="35" y1="42" x2="35" y2="52" stroke="#2E5C8A" strokeWidth="0.5"/>
          
          {/* Top Box (stacked) */}
          <rect x="12" y="34" width="14" height="8" fill="white" opacity="0.9" rx="1"/>
          <line x1="12" y1="37" x2="26" y2="37" stroke="#2E5C8A" strokeWidth="0.5"/>
          <line x1="19" y1="34" x2="19" y2="42" stroke="#2E5C8A" strokeWidth="0.5"/>
          
          {/* Curved Path Line */}
          <path 
            d="M 8 56 Q 16 50, 20 46" 
            stroke="white" 
            strokeWidth="2" 
            fill="none" 
            opacity="0.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={`bsl-logo-container ${className}`}>
      <svg 
        width={dimensions.square} 
        height={dimensions.square} 
        viewBox="0 0 64 64" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="bsl-logo-icon"
      >
        <defs>
          <linearGradient id="bslGradientSquare" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A90E2" />
            <stop offset="100%" stopColor="#2E5C8A" />
          </linearGradient>
        </defs>
        {/* Background Square */}
        <rect width="64" height="64" rx="8" fill="url(#bslGradientSquare)"/>
        
        {/* BSL Text */}
        <text 
          x="32" 
          y="28" 
          fontSize="28" 
          fontWeight="700" 
          fill="white" 
          textAnchor="middle" 
          fontFamily="Arial, sans-serif"
          letterSpacing="2"
        >
          BSL
        </text>
        
        {/* Boxes Illustration */}
        {/* Bottom Left Box */}
        <rect x="12" y="42" width="14" height="10" fill="white" opacity="0.9" rx="1"/>
        <line x1="12" y1="46" x2="26" y2="46" stroke="#2E5C8A" strokeWidth="0.5"/>
        <line x1="19" y1="42" x2="19" y2="52" stroke="#2E5C8A" strokeWidth="0.5"/>
        
        {/* Bottom Right Box */}
        <rect x="28" y="42" width="14" height="10" fill="white" opacity="0.9" rx="1"/>
        <line x1="28" y1="46" x2="42" y2="46" stroke="#2E5C8A" strokeWidth="0.5"/>
        <line x1="35" y1="42" x2="35" y2="52" stroke="#2E5C8A" strokeWidth="0.5"/>
        
        {/* Top Box (stacked) */}
        <rect x="12" y="34" width="14" height="8" fill="white" opacity="0.9" rx="1"/>
        <line x1="12" y1="37" x2="26" y2="37" stroke="#2E5C8A" strokeWidth="0.5"/>
        <line x1="19" y1="34" x2="19" y2="42" stroke="#2E5C8A" strokeWidth="0.5"/>
        
        {/* Curved Path Line */}
        <path 
          d="M 8 56 Q 16 50, 20 46" 
          stroke="white" 
          strokeWidth="2" 
          fill="none" 
          opacity="0.6"
          strokeLinecap="round"
        />
      </svg>
      <div className="bsl-logo-text-group">
        <span className="bsl-logo-text">Bulk Store Leader</span>
        <span className="bsl-logo-subtitle">Wholesale</span>
      </div>
    </div>
  );
};

export default BSLLogo;

