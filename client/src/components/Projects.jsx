import { Box, Container, Grid } from '@mui/material';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects as fallbackProjects } from '../data/portfolioData.js';
import { projectsApi } from '../services/resources.js';
import { useApiData } from '../utils/useApiData.js';

export default function Projects() {
  const { data: projects } = useApiData(projectsApi.list, fallbackProjects);

  return (
    <Box id="projects" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Projects"
          subtitle="Independent projects built to apply Java, JavaScript, and full-stack web development skills."
        />
        <Grid container spacing={3}>
          {projects.map((project, i) => (
            <Grid item xs={12} sm={6} md={4} key={project.slug}>
              <ProjectCard project={project} index={i} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
