import { Box, Container, Typography, Grid, Card, CardContent, Stack, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import PlaceIcon from '@mui/icons-material/Place';
import FlagIcon from '@mui/icons-material/Flag';
import BuildIcon from '@mui/icons-material/Build';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolioData.js';

const infoRows = [
  { icon: <PlaceIcon fontSize="small" />, label: 'Location', value: profile.location },
  { icon: <SchoolIcon fontSize="small" />, label: 'Degree', value: 'B.Tech — Information Technology' },
  { icon: <FlagIcon fontSize="small" />, label: 'Current Status', value: 'Final-year student' },
  { icon: <BuildIcon fontSize="small" />, label: 'Focus', value: 'Software Development' },
];

export default function About() {
  return (
    <Box id="about" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="About" title="About Me" />
        <Grid container spacing={5} alignItems="flex-start">
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.05rem', mb: 2 }}>
                {profile.objective}
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: '1.05rem' }}>
                Outside of coursework, he builds independent projects spanning web
                development and core Java applications, focusing on practical,
                working software over theory alone.
              </Typography>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card sx={{ p: 1 }}>
                <CardContent>
                  <Stack spacing={2.5} divider={<Divider flexItem />}>
                    {infoRows.map((row) => (
                      <Stack key={row.label} direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'rgba(25,118,210,0.12)',
                            color: 'primary.light',
                          }}
                        >
                          {row.icon}
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {row.label}
                          </Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {row.value}
                          </Typography>
                        </Box>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
