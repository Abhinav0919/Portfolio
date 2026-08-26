import { Box, Container, Typography, Stack, IconButton, Divider } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import DownloadIcon from '@mui/icons-material/Download';
import { profile } from '../data/portfolioData.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 5 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={3}
        >
          <Box>
            <Typography variant="h6" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
              {profile.name}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {profile.role}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <IconButton
              component="a"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              sx={{ color: 'text.secondary' }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              component="a"
              href={`mailto:${profile.email}`}
              aria-label="Email"
              sx={{ color: 'text.secondary' }}
            >
              <EmailIcon />
            </IconButton>
            <IconButton
              component="a"
              href={`tel:${profile.phone}`}
              aria-label="Phone"
              sx={{ color: 'text.secondary' }}
            >
              <PhoneIcon />
            </IconButton>
            <IconButton
              component="a"
              href="/resume/Abhinav_Pandey_Resume.pdf"
              download
              aria-label="Download Resume"
              sx={{ color: 'text.secondary' }}
            >
              <DownloadIcon />
            </IconButton>
          </Stack>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          © {year} {profile.name}. Built with React & Material UI.
        </Typography>
      </Container>
    </Box>
  );
}
