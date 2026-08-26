import { Box, Container, Grid, Card, CardContent, Typography, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import { skills as fallbackSkills } from '../data/portfolioData.js';
import { skillsApi } from '../services/resources.js';
import { useApiData } from '../utils/useApiData.js';

// Groups a flat list of { category, name, level } skill docs (as returned
// by the API) into the { category, items: [...] } shape the UI renders.
function groupByCategory(flatSkills) {
  const map = new Map();
  for (const skill of flatSkills) {
    if (!map.has(skill.category)) map.set(skill.category, []);
    map.get(skill.category).push(skill);
  }
  return Array.from(map.entries()).map(([category, items]) => ({ category, items }));
}

export default function Skills() {
  const { data: rawSkills } = useApiData(skillsApi.list, null);
  const groups = rawSkills ? groupByCategory(rawSkills) : fallbackSkills;

  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Technologies and fundamentals Abhinav has worked with, organized by category."
        />
        <Grid container spacing={3}>
          {groups.map((group, i) => (
            <Grid item xs={12} sm={6} md={3} key={group.category}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                style={{ height: '100%' }}
              >
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography
                      variant="subtitle2"
                      sx={{ color: 'primary.light', mb: 2, letterSpacing: 1 }}
                    >
                      {group.category.toUpperCase()}
                    </Typography>
                    <Stack spacing={1.2}>
                      {group.items.map((item) => (
                        <Box key={item.name}>
                          <Chip
                            label={item.name}
                            size="small"
                            variant="outlined"
                            sx={{
                              borderColor: 'divider',
                              color: 'text.primary',
                              width: '100%',
                              justifyContent: 'flex-start',
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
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
