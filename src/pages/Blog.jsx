import React from 'react';
import Vr from "../../public/ki.jpg";
import { 
  Box, 
  Container, 
  Typography, 
  Avatar, 
  Stack, 
  Chip, 
  Divider, 
  Card, 
  CardMedia,
  Button,
  Grid
} from '@mui/material';

export default function BlogPage() {
  return (
    <Box 
      component="main" // Semantically identifies this as the core page content
      sx={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(180deg, #f3f4f6 0%, #ffffff 100%)',
        
        /* 
          FIX: Safe Top Spacing
          Account for standard fixed Navbars. 
          Combines navbar height + premium breathing padding.
        */
        pt: { xs: '100px', sm: '120px', md: '140px' }, 
        pb: 8,
        px: 2
      }}
    >
      <Container maxWidth="md">
        
        {/* 1. Blog Categories & Tags */}
        <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
          <Chip 
            label="Technology" 
            color="primary" 
            size="small" 
            sx={{ fontWeight: 600, borderRadius: 1.5 }} 
          />
          <Chip 
            label="React & MUI" 
            variant="outlined" 
            size="small" 
            sx={{ fontWeight: 600, borderRadius: 1.5 }} 
          />
        </Stack>

        {/* 2. Main Blog Title */}
        <Typography 
          variant="h3" 
          component="h1" 
          sx={{ 
            fontWeight: 800, 
            color: 'text.primary',
            lineHeight: 1.25,
            mb: 3,
            fontSize: { xs: '2.25rem', md: '3.5rem' }
          }}
        >
          How to Build Clean and Modern Web Designs Using Material-UI
        </Typography>

        {/* 3. Author & Meta Information */}
        <Stack 
          direction="row" 
          spacing={2} 
          alignItems="center" 
          sx={{ mb: 5 }}
        >
          <Avatar 
            src={Vr}
            alt="Rushikesh Harad"
            sx={{ 
              width: 48, 
              height: 48, 
              border: '2px solid #ffffff', 
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)' 
            }}
          />
          <Box>
            <Typography variant="subtitle1" fontWeight={700} color="text.primary">
              Rushikesh Harad
            </Typography>
            <Typography variant="caption" color="text.secondary">
              May 28, 2026 • 5 min read
            </Typography>
          </Box>
        </Stack>

        {/* 4. Blog Hero Image */}
        <Card 
          sx={{ 
            borderRadius: 4, 
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            mb: 6,
            overflow: 'hidden'
          }}
        >
          <CardMedia
            component="img"
            height="450"
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80"
            alt="Blog Hero"
            sx={{ objectFit: 'cover' }}
          />
        </Card>

        {/* 5. Main Blog Content Section */}
        <Box 
          sx={{ 
            typography: 'body1', 
            color: 'text.primary',
            lineHeight: 1.8,
            fontSize: '1.15rem',
            '& p': { mb: 4 }
          }}
        >
          <Typography variant="body1" sx={{ fontSize: '1.25rem', color: 'text.secondary', mb: 4, fontStyle: 'italic' }}>
            In the world of web development, User Experience (UX) is paramount. Today, we will explore how leveraging MUI components can help you establish world-class designs in a minimal timeframe.
          </Typography>

          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mt: 5, mb: 2, color: 'primary.main' }}>
            1. The Importance of Material Design
          </Typography>
          <p>
            Google's Material Design system isn't just about colors; it's heavily centered around spacing, shadows, and clean typographic hierarchies. MUI handles these strict structural rules straight out of the box, allowing developers to build beautiful apps without getting bogged down in low-level CSS configurations.
          </p>

          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mt: 5, mb: 2, color: 'primary.main' }}>
            2. Perfecting Responsive Layouts
          </Typography>
          <p>
            Ensuring your website renders immaculately across mobile phones, tablets, and wide desktop screens is critical. Utilizing layout utilities like MUI's `Grid` or flexible `Box` components enables precise breakpoint configuration (e.g., `xs: 12, md: 6`) to handle layout shifts effortlessly.
          </p>

          {/* Highlighted Blockquote Section */}
          <Box 
            sx={{ 
              borderLeft: '4px solid',
              borderColor: 'primary.main',
              pl: 3, 
              my: 5,
              py: 1,
              backgroundColor: 'rgba(25, 118, 210, 0.04)',
              borderRadius: '0 8px 8px 0'
            }}
          >
            <Typography variant="h6" sx={{ fontStyle: 'italic', fontWeight: 500, color: 'text.primary' }}>
              "Great design isn't just what looks beautiful to the eye; it is what feels inherently intuitive and frictionless to the user."
            </Typography>
          </Box>

          <p>
            Ultimately, combining subtle background gradients with generous padding ensures that your content breathes well, keeping your readers engaged from the first sentence to the final paragraph.
          </p>
        </Box>

        <Divider sx={{ my: 6 }} />

        {/* 6. Footer / Sharing Section */}
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          justifyContent="space-between" 
          alignItems="center" 
          spacing={2}
        >
          <Typography variant="body2" color="text.secondary">
            Did you enjoy reading this? Share it with your network.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" size="small" sx={{ borderRadius: 2, textTransform: 'none' }}>
              👍 Like
            </Button>
            <Button variant="contained" size="small" disableElevation sx={{ borderRadius: 2, textTransform: 'none' }}>
              🔗 Copy Link
            </Button>
          </Stack>
        </Stack>

      </Container>
    </Box>
  );
}