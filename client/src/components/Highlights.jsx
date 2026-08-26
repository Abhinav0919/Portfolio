import { Box, Container, Grid, Card, CardContent, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import LayersIcon from '@mui/icons-material/Layers';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { highlights } from '../data/portfolioData.js';

const iconMap = {
  Code: CodeIcon,
  AccountTree: AccountTreeIcon,
  Layers: LayersIcon,
  Rocket: RocketLaunchIcon,
};

export default function Highlights() {
  return (
    <Box sx={{ pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {highlights.map((h, i) => {
            const Icon = iconMap[h.icon] || CodeIcon;
            return (
              <Grid item xs={12} sm={6} md={3} key={h.title}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{ height: '100%' }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      p: 1,
                      transition: 'transform 0.2s, border-color 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        borderColor: 'primary.light',
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          bgcolor: 'rgba(0,184,212,0.12)',
                          color: 'secondary.main',
                          mb: 2,
                        }}
                      >
                        <Icon />
                      </Box>
                      <Typography variant="h6" sx={{ mb: 0.5 }}>
                        {h.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {h.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
