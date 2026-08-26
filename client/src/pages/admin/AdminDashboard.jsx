import { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Stack, CircularProgress } from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import BuildIcon from '@mui/icons-material/Build';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import MailIcon from '@mui/icons-material/Mail';
import {
  projectsApi,
  skillsApi,
  certificationsApi,
  messagesApi,
} from '../../services/resources.js';

function StatCard({ icon, label, value, color, loading }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: `${color}22`,
              color,
            }}
          >
            {icon}
          </Box>
          <Box>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {label}
            </Typography>
            {loading ? (
              <CircularProgress size={20} sx={{ mt: 0.5 }} />
            ) : (
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {value}
              </Typography>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([projectsApi.list(), skillsApi.list(), certificationsApi.list(), messagesApi.list()])
      .then(([projects, skills, certifications, messages]) => {
        setStats({
          totalProjects: projects.length,
          totalSkills: skills.length,
          totalCertifications: certifications.length,
          unreadMessages: messages.filter((m) => !m.read).length,
        });
      })
      .catch((err) => setError(err.message || 'Failed to load dashboard stats'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Dashboard
      </Typography>

      {error && (
        <Typography variant="body2" sx={{ color: 'error.main', mb: 2 }}>
          {error} — make sure the backend is running and MONGO_URI is configured.
        </Typography>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<WorkIcon />}
            label="Total Projects"
            value={stats?.totalProjects ?? '—'}
            color="#1976D2"
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<BuildIcon />}
            label="Total Skills"
            value={stats?.totalSkills ?? '—'}
            color="#00B8D4"
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<WorkspacePremiumIcon />}
            label="Total Certifications"
            value={stats?.totalCertifications ?? '—'}
            color="#4CAF50"
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<MailIcon />}
            label="Unread Messages"
            value={stats?.unreadMessages ?? '—'}
            color="#F57C00"
            loading={loading}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
