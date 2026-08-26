import { Box, Container, Typography, Button, Stack, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import { profile } from '../data/portfolioData.js';

const codeLines = [
  { text: 'class Developer {', indent: 0, color: '#42A5F5' },
  { text: '', indent: 0 },
  { text: 'String name = "Abhinav Pandey";', indent: 1, color: '#B0BEC5' },
  { text: 'String role = "Software Developer";', indent: 1, color: '#B0BEC5' },
  { text: '', indent: 0 },
  { text: 'void build() {', indent: 1, color: '#42A5F5' },
  { text: 'solveProblems();', indent: 2, color: '#00B8D4' },
  { text: 'learnTechnology();', indent: 2, color: '#00B8D4' },
  { text: 'buildProducts();', indent: 2, color: '#00B8D4' },
  { text: '}', indent: 1, color: '#42A5F5' },
  { text: '}', indent: 0, color: '#42A5F5' },
];

export default function Hero() {
  return (
    <Box id="home" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
            gap: { xs: 6, md: 4 },
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="overline"
              sx={{ color: 'primary.light', letterSpacing: 3, fontWeight: 700 }}
            >
              SOFTWARE DEVELOPER
            </Typography>
            <Typography
              variant="h2"
              sx={{ mt: 1, mb: 2, fontSize: { xs: '2.25rem', md: '3.25rem' } }}
            >
              Hi, I'm {profile.name}.
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: 'text.secondary', fontWeight: 500, mb: 3 }}
            >
              {profile.roles.join(' | ')}
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: 'text.secondary', maxWidth: 520, mb: 4 }}
            >
              {profile.tagline}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                href="#projects"
              >
                View Projects
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<DownloadIcon />}
                href="/resume/Abhinav_Pandey_Resume.pdf"
                download
              >
                Download Resume
              </Button>
              <Button variant="text" size="large" href="#contact">
                Contact Me
              </Button>
            </Stack>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Paper
              elevation={0}
              sx={{
                bgcolor: '#0F1522',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(25,118,210,0.15)',
              }}
            >
              <Box
                sx={{
                  px: 2,
                  py: 1.2,
                  display: 'flex',
                  gap: 1,
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {['#FF5F56', '#FFBD2E', '#27C93F'].map((c) => (
                  <Box key={c} sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: c }} />
                ))}
                <Typography
                  variant="caption"
                  sx={{ ml: 1, color: 'text.secondary', fontFamily: 'JetBrains Mono, monospace' }}
                >
                  Developer.java
                </Typography>
              </Box>
              <Box sx={{ p: 3, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem' }}>
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                  >
                    <Typography
                      component="div"
                      sx={{
                        pl: line.indent * 2.5,
                        color: line.color || 'text.secondary',
                        fontFamily: 'inherit',
                        fontSize: 'inherit',
                        minHeight: '1.6em',
                        whiteSpace: 'pre',
                      }}
                    >
                      {line.text}
                    </Typography>
                  </motion.div>
                ))}
              </Box>
            </Paper>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
}
