import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
} from '@mui/lab';
import SchoolIcon from '@mui/icons-material/School';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import { education as fallbackEducation } from '../data/portfolioData.js';
import { educationApi } from '../services/resources.js';
import { useApiData } from '../utils/useApiData.js';

export default function Education() {
  const { data: education } = useApiData(educationApi.list, fallbackEducation);

  return (
    <Box id="education" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="md">
        <SectionHeading eyebrow="Education" title="Academic Background" />
        <Timeline position="right" sx={{ px: 0 }}>
          {education.map((item, i) => (
            <TimelineItem key={item.degree}>
              <TimelineOppositeContent
                sx={{ flex: 0.25, color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}
              >
                {item.startDate ? `${item.startDate} – ${item.endDate}` : item.endDate}
              </TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot sx={{ bgcolor: 'primary.main' }}>
                  <SchoolIcon fontSize="small" />
                </TimelineDot>
                {i < education.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent sx={{ pb: 4 }}>
                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card>
                    <CardContent>
                      <Typography
                        variant="caption"
                        sx={{ display: { xs: 'block', sm: 'none' }, color: 'text.secondary', mb: 0.5 }}
                      >
                        {item.startDate ? `${item.startDate} – ${item.endDate}` : item.endDate}
                      </Typography>
                      <Typography variant="h6">{item.degree}</Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: item.score ? 0.5 : 0 }}>
                        {item.institution}
                      </Typography>
                      {item.score && (
                        <Typography variant="body2" sx={{ color: 'primary.light', fontWeight: 600 }}>
                          Score: {item.score}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </Container>
    </Box>
  );
}
