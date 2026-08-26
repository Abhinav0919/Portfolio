import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import DownloadIcon from '@mui/icons-material/Download';
import { useColorMode } from '../theme/ColorModeContext.jsx';
import { profile } from '../data/portfolioData.js';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { mode, toggleColorMode } = useColorMode();

  const handleNav = (href) => {
    setDrawerOpen(false);
    if (window.location.pathname !== '/') {
      window.location.href = '/' + href;
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <AppBar position="sticky" elevation={0} color="transparent">
        <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 0,
              mr: 4,
              fontFamily: '"JetBrains Mono", monospace',
              fontWeight: 700,
              cursor: 'pointer',
              color: 'primary.light',
            }}
            onClick={() => handleNav('#home')}
          >
            A/P
          </Typography>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ flexGrow: isMobile ? 1 : 0 }} />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {!isMobile && (
              <>
                <Tooltip title="LinkedIn">
                  <IconButton
                    component="a"
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    sx={{ color: 'text.secondary' }}
                  >
                    <LinkedInIcon />
                  </IconButton>
                </Tooltip>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<DownloadIcon />}
                  href="/resume/Abhinav_Pandey_Resume.pdf"
                  download
                >
                  Resume
                </Button>
              </>
            )}
            <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
              <IconButton
                onClick={toggleColorMode}
                aria-label="Toggle color theme"
                sx={{ color: 'text.secondary' }}
              >
                {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
              </IconButton>
            </Tooltip>
            {isMobile && (
              <IconButton
                aria-label="Open navigation menu"
                onClick={() => setDrawerOpen(true)}
                sx={{ color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }} role="presentation">
          <List>
            {NAV_LINKS.map((link) => (
              <ListItemButton key={link.href} onClick={() => handleNav(link.href)}>
                <ListItemText primary={link.label} />
              </ListItemButton>
            ))}
            <ListItemButton
              component="a"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ListItemText primary="LinkedIn" />
            </ListItemButton>
            <ListItemButton component="a" href="/resume/Abhinav_Pandey_Resume.pdf" download>
              <ListItemText primary="Download Resume" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
