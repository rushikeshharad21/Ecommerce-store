import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Snackbar, Alert, Slide } from '@mui/material';

// Slide animation function
function SlideTransition(props) {
  return <Slide {...props} direction="left" />;
}

const CartNotification = forwardRef((props, ref) => {
  const [open, setOpen] = useState(false);
  const [productTitle, setProductTitle] = useState('');

  // Expose the trigger function to parent components
  useImperativeHandle(ref, () => ({
    show(title) {
      setProductTitle(title);
      setOpen(true);
    }
  }));

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
      TransitionComponent={SlideTransition}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }} // Top right placement
      sx={{ 
        marginTop: '44px',
        zIndex: 9999 // <--- CRITICAL: Forces it above everything else on the screen
      }}
    >
      <Alert 
        onClose={handleClose} 
        severity="success" 
        variant="filled"
        sx={{ 
          width: '100%',
          borderRadius: '12px',
          fontWeight: 500,
          boxShadow: '0px 4px 16px rgba(0,0,0,0.15)'
        }}
      >
        {productTitle ? `"${productTitle}" added to cart!` : 'Item added to cart successfully!'}
      </Alert>
    </Snackbar>
  );
});

export default CartNotification;