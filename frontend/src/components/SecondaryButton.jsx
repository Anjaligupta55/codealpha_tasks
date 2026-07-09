import React from 'react';
import Button from './Button';

/**
 * Secondary outline/border button
 */
const SecondaryButton = ({ children, ...props }) => {
  return (
    <Button variant="secondary" {...props}>
      {children}
    </Button>
  );
};

export default SecondaryButton;
