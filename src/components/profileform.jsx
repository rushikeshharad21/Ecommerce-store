import React, { useState } from 'react';
import { 
  Modal, 
  Box, 
  Typography, 
  TextField, 
  Button, 
  IconButton,
  InputAdornment
} from '@mui/material';

const ProfileForm = ({ open, handleClose }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Account Created Data:", formData);
    // Add logic here to create your user account
    handleClose(); // Close modal after submission
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="create-account-title"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // Make backdrop subtle to showcase the glass form
        backdropFilter: 'blur(4px)', 
        backgroundColor: 'rgba(0,0,0,0.2)'
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          position: 'relative',
          width: { xs: '90%', sm: 400 },
          p: 4,
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
          
          // ✨ Pure Glassmorphism Architecture matching your Navbar style
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 16px 32px 0 rgba(0, 0, 0, 0.1)',
          color: '#fff',
        }}
      >
        {/* Close Button Cross */}
        <IconButton 
          onClick={handleClose}
          sx={{ 
            position: 'absolute', 
            top: 8, 
            right: 8, 
            color: 'rgba(255,255,255,0.7)',
            '&:hover': { color: '#fff' }
          }}
        >
          ✕
        </IconButton>

        <Typography 
          id="create-account-title" 
          variant="h5" 
          component="h2" 
          align="center"
          sx={{ 
            fontWeight: 800, 
            letterSpacing: '0.05rem',
            textShadow: '1px 1px 4px rgba(0,0,0,0.3)',
            mb: 1
          }}
        >
          Create Account
        </Typography>

        {/* Input Fields customized for dark/translucent readability */}
        <TextField
          label="Username"
          name="username"
          variant="outlined"
          fullWidth
          required
          value={formData.username}
          onChange={handleChange}
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
          InputProps={{
            style: { color: '#fff', borderRadius: '8px' },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
              '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.6)' },
              '&.Mui-focused fieldset': { borderColor: '#fff' },
              backgroundColor: 'rgba(255,255,255,0.08)'
            }
          }}
        />

        <TextField
          label="Email Address"
          name="email"
          type="email"
          variant="outlined"
          fullWidth
          required
          value={formData.email}
          onChange={handleChange}
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
          InputProps={{
            style: { color: '#fff', borderRadius: '8px' },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
              '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.6)' },
              '&.Mui-focused fieldset': { borderColor: '#fff' },
              backgroundColor: 'rgba(255,255,255,0.08)'
            }
          }}
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          variant="outlined"
          fullWidth
          required
          value={formData.password}
          onChange={handleChange}
          InputLabelProps={{ style: { color: 'rgba(255,255,255,0.8)' } }}
          InputProps={{
            style: { color: '#fff', borderRadius: '8px' },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.3)' },
              '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.6)' },
              '&.Mui-focused fieldset': { borderColor: '#fff' },
              backgroundColor: 'rgba(255,255,255,0.08)'
            }
          }}
        />

        {/* Submit Button styled to match NavLink active aesthetics */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          sx={{
            mt: 1,
            py: 1.5,
            borderRadius: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            color: '#fff',
            fontWeight: 700,
            textTransform: 'none',
            fontSize: '16px',
            border: '1px solid rgba(255,255,255,0.4)',
            boxShadow: 'none',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.45)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }
          }}
        >
          Sign Up
        </Button>
      </Box>
    </Modal>
  );
};

export default ProfileForm;