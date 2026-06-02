import React, { useState } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Box, 
  Typography, 
  TextField, 
  Button 
} from '@mui/material';

const BuyNowModal = ({ open, onClose, product, onOrderSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Process order data here
    console.log("Processing order for:", product?.title, "Data:", formData);
    
    // Clear form fields
    setFormData({ fullName: '', email: '', address: '', phone: '' });
    
    // Trigger success callback to the parent component
    if (onOrderSuccess) {
      onOrderSuccess(product?.title);
    }
    
    // Close the modal
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      sx={{ zIndex: 5000 }} // Sits cleanly under your high notifications layer
    >
      <Box component="form" onSubmit={handleFormSubmit}>
        <DialogTitle sx={{ fontWeight: 'bold', pb: 1 }}>Checkout Order</DialogTitle>
        
        <DialogContent>
          <Typography variant="body2" color="textSecondary" mb={3}>
            You are purchasing: <strong>{product?.title}</strong> for <strong>${product?.price}</strong>
          </Typography>
          
          <Box display="flex" flexDirection="column" gap={2}>
            <TextField
              label="Full Name"
              name="fullName"
              variant="outlined"
              fullWidth
              required
              value={formData.fullName}
              onChange={handleInputChange}
            />
            <TextField
              label="Email Address"
              name="email"
              type="email"
              variant="outlined"
              fullWidth
              required
              value={formData.email}
              onChange={handleInputChange}
            />
            <TextField
              label="Phone Number"
              name="phone"
              type="tel"
              variant="outlined"
              fullWidth
              required
              value={formData.phone}
              onChange={handleInputChange}
            />
            <TextField
              label="Shipping Address"
              name="address"
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              required
              value={formData.address}
              onChange={handleInputChange}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="success">
            Confirm Purchase
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default BuyNowModal;