import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Instance } from '../Api/Instance';

// Import separated custom features
import CartNotification from '../components/Cartnotifiication'; 
import BuyNowModal from  "../components/Buynowmodal"; // <--- NEW COMPONENT ACCESSED HERE

// Import Material UI components
import { 
  Container, 
  Grid, 
  Typography, 
  Card, 
  CardMedia, 
  CircularProgress, 
  Box,
  Button
} from '@mui/material';

const Preview = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Controls the visibility state of the checkout form
  const [openBuyNow, setOpenBuyNow] = useState(false);

  // Notification engine access reference hook
  const notificationRef = useRef(null);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await Instance.get(`/products/${id}`);
      setProduct(response?.data);
    } catch (error) {
      console.error("Error fetching product data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Handle Order Success Notification Callback
  const handleOrderSuccess = (title) => {
    if (notificationRef.current) {
      notificationRef.current.show(`Order placed successfully for ${title}!`);
    }
  };

  // Loading State
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" className="bg-amber-50">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  // Error/Empty State
  if (!product) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" className="bg-amber-50">
        <Typography variant="h6" color="textSecondary">Product not found.</Typography>
      </Box>
    );
  }

  return (
    <Box className="bg-amber-50" minHeight="100vh" py={4}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          
          {/* Left Side: Product Image */}
          <Grid size={{xs:12, md:6}} display="flex" justifyContent="center">
            <Card 
              elevation={3} 
              sx={{ 
                borderRadius: 4, 
                overflow: 'hidden', 
                maxWidth: '320px', 
                width: '100%' ,
                marginTop: "42px"
              }}
            >
              <CardMedia
                component="img"
                height="280" 
                image={product.image || 'https://via.placeholder.com/450'} 
                alt={product.title || 'Product Image'}
                sx={{ objectFit: 'contain', bgcolor: '#fff', p: 3 }} 
              />
            </Card>
          </Grid>

          {/* Right Side: Product Details */}
          <Grid size={{xs:12, md:6}}>
            <Box display="flex" flexDirection="column" gap={2}>
              {product.category && (
                <Typography variant="subtitle2" color="textSecondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                  {product.category}
                </Typography>
              )}
              
              <Typography variant="h3" component="h1" fontWeight="bold" color="textPrimary">
                {product.title || 'No Title Available'}
              </Typography>
              
              <Typography variant="h4" sx={{ color: "#374151" }}>
                {product.category}
              </Typography>
              
              <Typography variant="h4" color="secondary" fontWeight="medium">
                ${product.price}
              </Typography>

              <Typography variant="body1" color="textSecondary" sx={{ lineHeight: 1.7, my: 2 }}>
                {product.description || 'No description available for this product.'}
              </Typography>

              <Box mt={2} display="flex" gap={2}>
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large" 
                  onClick={() => notificationRef.current?.show(product?.title)}
                  sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                >
                  Add To Cart
                </Button>
                
                <Button 
                  variant="outlined" 
                  color="primary" 
                  size="large" 
                  onClick={() => setOpenBuyNow(true)} // Open modal seamlessly
                  sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                >
                  Buy Now
                </Button>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>

      {/* Render Clean Standalone Checkout Form Component */}
      <BuyNowModal 
        open={openBuyNow} 
        onClose={() => setOpenBuyNow(false)} 
        product={product}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Render the Notification Portal Component */}
      <CartNotification ref={notificationRef} />
    </Box>
  );
};

export default Preview;