import React, { useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid'; 
import zustandstore from '../store/zustandstore';
import { Navigate, NavLink } from 'react-router-dom';

// Import GSAP and ScrollTrigger
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Carder() {
  const carddata = zustandstore((state) => state.desc);

  // Fallback testing data if your store is empty during load
  const finalData = carddata && carddata.length > 0 ? carddata : [
    { id: 1, title: "Test Product 1", description: "This is a fallback card description to prove the grid columns are working properly.", image: "https://via.placeholder.com/150", price: "29.99" },
    { id: 2, title: "Test Product 2", description: "This is a fallback card description to prove the grid columns are working properly.", image: "https://via.placeholder.com/150", price: "49.99" },
    { id: 3, title: "Test Product 3", description: "This is a fallback card description to prove the grid columns are working properly.", image: "https://via.placeholder.com/150", price: "19.99" }
  ];

  useEffect(() => {
    const cards = document.querySelectorAll('.animate-side-card');
    
    cards.forEach((card, index) => {
      // If index is even, fly from left (-120). If odd, fly from right (120).
      const isEven = index % 2 === 0;
      const startingX = isEven ? -120 : 120;

      gsap.fromTo(card, 
        { 
          opacity: 0, 
          x: startingX,
          y: 20 
        }, 
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card, 
            start: "top 90%", // Triggers when entering the screen from bottom
            end: "bottom 35%", // Optional marker safety limit
            toggleActions: "play none none reverse" // <--- CRITICAL CHANGE: "reverse" on scroll up
          }
        }
      );
    });

    // Clean up triggers on component unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [finalData]);

  return (
    <Container maxWidth="xl"  sx={{ py: 4, marginTop: 320 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Our Products
      </Typography>

      {/* The master row wrapper */}
      <Grid container spacing={4}>
        {finalData.map((value, index) => {
          return (
            // xs={12} (1 card wide on phones)
            // sm={6}  (2 cards wide on small tablets)
            // md={6}  (2 cards wide on medium screens)
            // lg={4}  (EXACTLY 3 cards wide on desktop viewports)
            <Grid size={{xs:12, md:6, lg:3}} key={value.id || index} className="animate-side-card">
              <Card 
                sx={{ 
                  width: '100%', 
                  height: 360, 
                  display: 'flex', 
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)', 
                  borderRadius: 2,
                  backgroundColor: '#ffffff',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.12)'
                  }
                }}
              >
                <CardActionArea sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
                  
                  {/* Restrains massive or strange images safely inside a bounding box */}
                  <Box sx={{ width: '100%', height: 160, padding: 2, boxSizing: 'border-box', backgroundColor: '#fcfcfc' }}>
                    <CardMedia
                      component="img"
                      image={value.image}
                      alt={value.title || "Product Image"}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain', 
                      }}
                    />
                  </Box>

                  {/* Core layout text cards */}
                  <CardContent sx={{ flexGrow: 1, padding: '16px', pt: 1 }}>
                    <Typography 
                      gutterBottom 
                      variant="subtitle1" 
                      component="div"
                      sx={{
                        fontWeight: 600,
                        lineHeight: '1.3em',
                        display: '-webkit-box',
                        WebkitLineClamp: 2, 
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        mb: 1
                      }}
                    >
                      {value.title || "Untitled Item"}
                    </Typography>

                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: 'text.secondary',
                        display: '-webkit-box',
                        WebkitLineClamp: 3, 
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {value.description || "No product summary details are available at this moment."}
                    </Typography>
                    
                  </CardContent>
                </CardActionArea>
                
                <CardActions sx={{ padding: '8px 16px 16px 16px', justifyContent: 'space-between' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    {value.price ? `$${value.price}` : ""}
                  </Typography>
                  <NavLink to={`/products/${value.id}`}>
                    <Button size="small" variant="contained" disableElevation color="primary" sx={{ borderRadius: 1.5 }}>
                      View Detail
                    </Button>
                  </NavLink>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}