import { useEffect, useState } from 'react';
import { useParams, Link as RouterLink, Navigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  Button,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { projects as fallbackProjects } from '../data/portfolioData.js';
import { projectsApi } from '../services/resources.js';

export default function ProjectDetails() {
  const { slug } = useParams();
  const [project, setProject] = useState(() => fallbackProjects.find((p) => p.slug === slug));
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    projectsApi
      .getBySlug(slug)
      .then((result) => {
        if (!cancelled && result) setProject(result);
      })
      .catch(() => {
        // fall back to bundled data (already set as initial state);
        // if that also has nothing for this slug, show 404 below.
        if (!cancelled && !fallbackProjects.find((p) => p.slug === slug)) {
          setNotFound(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (notFound) return <Navigate to="/404" replace />;

  if (loading && !project) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
        <CircularProgress size={28} />
      </Box>
    );
  }

  if (!project) return <Navigate to="/404" replace />;

  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Button
            component={RouterLink}
            to="/#projects"
            startIcon={<ArrowBackIcon />}
            sx={{ mb: 3, color: 'text.secondary' }}
          >
            Back to Projects
          </Button>

          <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            {project.title}
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
            {project.technologies.map((tech) => (
              <Chip key={tech} label={tech} size="small" color="primary" variant="outlined" />
            ))}
          </Stack>

          <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
            {project.githubUrl && (
              <Button
                variant="outlined"
                startIcon={<GitHubIcon />}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </Button>
            )}
            {project.liveUrl && (
              <Button
                variant="contained"
                startIcon={<LaunchIcon />}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </Button>
            )}
          </Stack>

          <Divider sx={{ mb: 4 }} />

          <Typography variant="h6" sx={{ mb: 1.5 }}>
            Overview
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
            {project.fullDescription}
          </Typography>

          {project.features?.length > 0 && (
            <>
              <Typography variant="h6" sx={{ mb: 1.5 }}>
                Features
              </Typography>
              <List sx={{ mb: 2 }}>
                {project.features.map((feature) => (
                  <ListItem key={feature} disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 36, color: 'success.main' }}>
                      <CheckCircleOutlineIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary={feature} />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </motion.div>
      </Container>
    </Box>
  );
}
