import React from 'react';

/**
 * Reusable Card component for ConnectHub
 */
const Card = ({
  variant = 'default',
  children,
  className = '',
  ...props
}) => {
  const variantClasses = {
    default: 'card',
    flat: 'card-flat',
    interactive: 'card-interactive',
  };

  const cardClasses = `${variantClasses[variant] || 'card'} ${className}`;

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

// Sub-components for modular React cards
Card.Header = ({ children, className = '', ...props }) => (
  <div className={`card-header ${className}`} {...props}>
    {children}
  </div>
);

Card.Body = ({ children, className = '', ...props }) => (
  <div className={`card-body ${className}`} {...props}>
    {children}
  </div>
);

Card.Footer = ({ children, className = '', ...props }) => (
  <div className={`card-footer ${className}`} {...props}>
    {children}
  </div>
);

// Display names for debugging
Card.Header.displayName = 'Card.Header';
Card.Body.displayName = 'Card.Body';
Card.Footer.displayName = 'Card.Footer';

export default Card;
