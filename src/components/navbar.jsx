import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { NavLink } from 'react-router-dom';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from 'react';
import ProfileForm from  "./profileform" // 👈 Imported the new form component

const pages = ['Products', 'Pricing', 'Blog'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  
  // State to manage the profile glassmorphism modal visibility
  const [isFormOpen, setIsFormOpen] = React.useState(false); 

  const navbarRef = useRef(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  
  // Custom click handler for setting items
  const handleUserMenuClick = (setting) => {
    setAnchorElUser(null);
    if (setting === 'Profile') {
      setIsFormOpen(true); // Open the account creation form
    }
  };

  const handleCloseUserMenu = () => setAnchorElUser(null);

  useGSAP(() => {
    gsap.from(navbarRef.current, {
      y: -100,          
      opacity: 0,       
      duration: 1.2,    
      ease: "power3.out" 
    });
  }); 

  return (
    <>
      <AppBar 
        ref={navbarRef} // Re-added the reference hook to keep GSAP functioning 
        position="fixed"
        elevation={0}
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.4)', 
          backgroundImage: 'none',
          boxShadow: 'none',
          backdropFilter: 'blur(16px) saturate(140%)', 
          WebkitBackdropFilter: 'blur(16px) saturate(140%)',
        }}
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.4) !important', 
          backgroundImage: 'none !important',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.05) !important', 
          backdropFilter: 'blur(16px) saturate(140%) !important',
          WebkitBackdropFilter: 'blur(16px) saturate(140%) !important',
          borderBottom: '1px solid rgba(255, 255, 255, 0.25)', 
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>

            {/* ── DESKTOP LOGO ── */}
            <Typography
              variant="h6"
              noWrap
              component={NavLink}
              to="/"
              className='rj'
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 900,
                letterSpacing: '.3rem',
                color: 'white',
                textDecoration: 'none',
                textShadow: '1px 1px 4px rgba(0,0,0,0.6)', 
              }}
            >
              Rushi
            </Typography>

            {/* ── MOBILE MENU ── */}
            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                aria-label="open navigation menu"
                aria-controls="mobile-menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
                sx={{ fontSize: '1.8rem', padding: '8px', color: 'white' }} 
              >
                ☰ 
              </IconButton>

              <Menu
                id="mobile-menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: 'block', md: 'none' } }}
                PaperProps={{
                  sx: { 
                    bgcolor: 'rgba(255, 255, 255, 0.9)', 
                    backdropFilter: 'blur(10px)',
                    color: 'black' 
                  }
                }}
              >
                {pages.map((page) => (
                  <MenuItem
                    key={page}
                    component={NavLink}
                    to={`/${page.toLowerCase()}`}
                    onClick={handleCloseNavMenu}
                  >
                    <Typography sx={{ textAlign: 'center', fontWeight: 600 }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>

            {/* ── MOBILE LOGO ── */}
            <Typography
              variant="h5"
              noWrap
              component={NavLink}
              to="/"
              sx={{
                mr: 2,
                display: { xs: 'flex', md: 'none' },
                flexGrow: 1,
                fontFamily: 'monospace',
                fontWeight: 900,
                letterSpacing: '.3rem',
                color: 'white',
                textDecoration: 'none',
                textShadow: '1px 1px 4px rgba(0,0,0,0.6)',
              }}
            >
              Rushi
            </Typography>

            {/* ── DESKTOP NAV LINKS ── */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
              {pages.map((page) => (
                <Button
                  key={page}
                  component={NavLink}
                  to={`/${page.toLowerCase()}`}
                  onClick={handleCloseNavMenu}
                  sx={{
                    my: 2,
                    color: 'pink',
                    display: 'block',
                    borderRadius: '8px',
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '15px',
                    px: 2,
                    textShadow: '1px 1px 3px rgba(0,0,0,0.4)',
                    '&.active': {
                      backgroundColor: 'rgba(255, 255, 255, 0.3)', 
                    },
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    },
                  }}
                >
                  {page}
                </Button>
              ))}
            </Box>

            {/* ── USER AVATAR DROPDOWN ── */}
            <Box sx={{ flexGrow: 0 }}>
              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                  <Avatar
                    alt="Rushi"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.3)',
                      border: '2px solid rgba(255,255,255,0.5)',
                      fontWeight: 700,
                      color: 'white',
                      fontSize: '16px',
                    }}
                  >
                    R
                  </Avatar>
                </IconButton>
              </Tooltip>

              <Menu
                sx={{ mt: '45px' }}
                id="user-menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {settings.map((setting) => {
                  // Profile modal logic opens locally without updating browser URLs.
                  // Dashboard options route dynamically using standard NavLink actions.
                  const isLinkNode = setting === 'Dashboard' || setting === 'Account';
                  
                  return (
                    <MenuItem 
                      key={setting} 
                      component={isLinkNode ? NavLink : 'li'}
                      to={isLinkNode ? `/${setting.toLowerCase()}` : undefined}
                      onClick={() => handleUserMenuClick(setting)}
                    >
                      <Typography sx={{ textAlign: 'center', width: '100%' }}>{setting}</Typography>
                    </MenuItem>
                  );
                })}
              </Menu>
            </Box>

          </Toolbar>
        </Container>
      </AppBar>

      {/* ── PROFILE GLASSMORPHISM FORM MODAL ── */}
      <ProfileForm open={isFormOpen} handleClose={() => setIsFormOpen(false)} />
    </>
  );
}

export default Navbar;