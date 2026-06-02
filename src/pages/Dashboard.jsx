import React from 'react';
import { Box, Grid, Card, Typography, LinearProgress } from '@mui/material';
import Zustadstore from "../store/zustandstore"; // Reusing your state management

const Dashboard = () => {
  // Pulling the count state just like you did in App.js to show dynamic data
  const count = Zustadstore((state) => state.count);

  // Sample static stats designed for the dashboard tiles
  const stats = [
    { title: 'Global Counter Status', value: count, progress: 100, label: 'Synced with Zustand' },
    { title: 'Active Projects', value: '12', progress: 75, label: '3 tasks pending' },
    { title: 'Total Revenue', value: '$24,500', progress: 60, label: '+12% this week' },
  ];

  // Common glassmorphic styles used across dashboard layouts
  const glassStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(20px) saturate(140%)',
    WebkitBackdropFilter: 'blur(20px) saturate(140%)',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.05)',
    borderRadius: '16px',
    color: 'white',
    p: 3,
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, mt: '90px', minHeight: '80vh' }}>
      {/* Dashboard Title Panel */}
      <Box sx={{ ...glassStyle, mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ fontWeight: 800, textShadow: '1px 1px 4px rgba(0,0,0,0.3)' }}
        >
          Welcome Back, Rushi 👋
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.8, mt: 0.5 }}>
          Here is what's happening with your projects and application metrics today.
        </Typography>
      </Box>

      {/* Analytics Summary Cards Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card sx={glassStyle}>
              <Typography variant="subtitle2" sx={{ opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>
                {stat.title}
              </Typography>
              <Typography variant="h3" sx={{ my: 1.5, fontWeight: 900 }}>
                {stat.value}
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={stat.progress} 
                sx={{ 
                  height: 6, 
                  borderRadius: 3, 
                  bgcolor: 'rgba(255,255,255,0.2)',
                  '& .MuiLinearProgress-bar': { bgcolor: 'pink' }
                }} 
              />
              <Typography variant="caption" sx={{ display: 'block', mt: 1.5, opacity: 0.8 }}>
                {stat.label}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Secondary Detailed Activity Window */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box sx={glassStyle}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Recent Operational Shifts</Typography>
            {[1, 2, 3].map((item) => (
              <Box 
                key={item} 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  py: 1.5, 
                  borderBottom: item !== 3 ? '1px solid rgba(255,255,255,0.1)' : 'none' 
                }}
              >
                <Typography variant="body2">System configuration node sequence #{item * 40} deployed successfully.</Typography>
                <Typography variant="caption" sx={{ opacity: 0.6 }}>{item}h ago</Typography>
              </Box>
            ))}
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={glassStyle}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Active System Health</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>API Gateway Connection: <strong>Stable</strong></Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>Database Clusters: <strong>Operational</strong></Typography>
            <Typography variant="body2">Zustand State Engine: <strong>Active</strong></Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;