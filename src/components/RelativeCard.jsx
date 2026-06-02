import React, { useState, useMemo } from 'react'; // useState आणि useMemo इम्पोर्ट केले
// 1. Renamed your json import to 'productsData' to avoid naming conflicts
import productsData from "../products.json"; 
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  Box, 
  Button, 
  Chip, 
  Divider,
  Grid,
  TextField, // सर्च बारसाठी TextField जोडले
  InputAdornment // सर्च आयकॉन अचूक बसवण्यासाठी
} from '@mui/material';

// सिंगल कार्ड व्ह्यू (जसा आहे तसाच ठेवला आहे)
function ProductCard({ product }) {
  const { brand, category, desc, image, name, price } = product;

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/600x400/f5f5f5/a0a0a0?text=No+Image+Available";
  };

  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 'none',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0,0,0,0.08)',
        }
      }}
    >
      <Box 
        sx={{ 
          position: 'relative', 
          backgroundColor: '#f5f5f5', 
          overflow: 'hidden',
          height: 220, 
          display: 'flex',
          alignItems: 'center', 
          justifyContent: 'center',
          p: 2 
        }}
      >
        <CardMedia
          component="img"
          image={image || "https://placehold.co/600x400/f5f5f5/a0a0a0?text=No+Image+Available"}
          alt={name}
          onError={handleImageError}
          sx={{ 
            maxHeight: '100%', 
            maxWidth: '100%',
            objectFit: 'contain' 
          }}
        />
        <Chip 
          label={category} 
          size="small"
          sx={{ 
            position: 'absolute', 
            top: 12, 
            left: 12, 
            backgroundColor: 'rgba(255, 255, 255, 0.90)',
            backdropFilter: 'blur(4px)',
            fontWeight: 600,
            fontSize: '0.75rem',
            color: 'text.primary',
            textTransform: 'uppercase'
          }} 
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', pt: 2, px: 2.5, pb: 2.5 }}>
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="overline" display="block" color="text.secondary" fontWeight={700} letterSpacing={1} sx={{ mb: 0.5 }}>
            {brand}
          </Typography>

          <Typography variant="h6" component="h2" sx={{ fontWeight: 600, lineHeight: 1.3, mb: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '3.1rem' }}>
            {name}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '3.6rem' }}>
            {desc}
          </Typography>
        </Box>

        <Box sx={{ mt: 'auto', pt: 1 }}>
          <Divider sx={{ mb: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
              ${price.toFixed(2)}
            </Typography>
            <Button variant="contained" size="medium" disableElevation sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600, px: 3 }}>
              Add
            </Button>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

// मेन पॅरेंट लिस्ट व्ह्यू: यामध्ये सर्च बार आणि फिल्टर लॉजिक जोडले आहे
export default function ProductList() {
  const [searchQuery, setSearchQuery] = useState(""); // सर्च टेक्स्ट सेव्ह करण्यासाठी स्टेट

  // सर्च फिल्टर लॉजिक (Performance साठी useMemo वापरला आहे)
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  return (
    <Box sx={{ flexGrow: 1, p: 3 }}>
      
      {/* MUI Search Bar Container */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="name,brand and catergory.."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} // युझरचे इनपुट स्टेटमध्ये सेव्ह होते
          sx={{
            maxWidth: 500, // सर्च बार खूप मोठा दिसू नये म्हणून मॅक्स विड्थ दिली
            '& .MuiOutlinedInput-root': {
              borderRadius: 3, // कार्ड्ससारखाच राउंडेड कॉर्नर दिला
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                {/* जर प्रोजेक्टमध्ये मटीरिअल आयकॉन्स असतील तर तुम्ही इथे <SearchIcon /> वापरू शकता, सध्या टेक्स्ट मॅनेज केले आहे */}
                <Typography color="text.secondary" sx={{ fontSize: '1.1rem', mr: 0.5 }}>🔍</Typography>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* प्रॉडक्ट्स ग्रेड लेआउट */}
      <Grid container spacing={3}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((value) => (
            <Grid 
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3
              }} 
              key={value.id}
              sx={{
                contentVisibility: 'auto', 
                containIntrinsicSize: '0 450px' 
              }}
            >
              <ProductCard product={value} />
            </Grid>
          ))
        ) : (
        
          <Grid item xs={12} sx={{ width: '100%', textAlign: 'center', mt: 4 }}>
            <Typography variant="h6" color="text.secondary">
              not in stock
            </Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}