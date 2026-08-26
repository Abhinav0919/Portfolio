import { Box, Container, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Typography
            variant="h1"
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: { xs: '4rem', md: '6rem' },
              color: 'primary.light',
              mb: 1,
            }}
          >
            404
          </Typography>
          <Typography variant="h5" sx={{ mb: 1 }}>
            Page Not Found
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            Looks like this page doesn't exist.
          </Typography>
          <Button component={RouterLink} to="/" variant="contained" size="large">
            Back to Home
          </Button>
        </motion.div>
      </Container>
    </Box>
  );
}
