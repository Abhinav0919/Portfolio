import { Box, Container, Grid, Card, CardContent, Typography, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SectionHeading from './SectionHeading.jsx';
import { certifications as fallbackCertifications } from '../data/portfolioData.js';
import { certificationsApi } from '../services/resources.js';
import { useApiData } from '../utils/useApiData.js';

export default function Certifications() {
  const { data: certifications } = useApiData(certificationsApi.list, fallbackCertifications);

  return (
    <Box id="certifications" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow="Certifications" title="Certifications" />
        <Grid container spacing={3}>
          {certifications.map((cert, i) => (
            <Grid item xs={12} sm={6} md={4} key={cert.title}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{ height: '100%' }}
              >
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(25,118,210,0.14)', color: 'primary.light' }}>
                      <WorkspacePremiumIcon />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {cert.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {cert.issuer}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
