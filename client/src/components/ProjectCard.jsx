import { Card, CardContent, Typography, Box, Chip, Stack, Button, CardActionArea } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import LaunchIcon from '@mui/icons-material/Launch';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      style={{ height: '100%' }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: 'primary.light',
            boxShadow: '0 16px 40px rgba(25,118,210,0.18)',
          },
        }}
      >
        <Box
          sx={{
            height: 140,
            background:
              'linear-gradient(135deg, rgba(25,118,210,0.18), rgba(0,184,212,0.12))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', letterSpacing: 2 }}
          >
            PROJECT PREVIEW
          </Typography>
        </Box>
        <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {project.title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, flex: 1 }}>
            {project.shortDescription}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
            {project.technologies.map((tech) => (
              <Chip key={tech} label={tech} size="small" variant="outlined" />
            ))}
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ mt: 'auto' }}>
            <Button
              component={RouterLink}
              to={`/projects/${project.slug}`}
              size="small"
              endIcon={<ArrowForwardIcon />}
            >
              View Project
            </Button>
            {project.githubUrl && (
              <Button
                size="small"
                variant="text"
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
                size="small"
                variant="text"
                startIcon={<LaunchIcon />}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live
              </Button>
            )}
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );
}
