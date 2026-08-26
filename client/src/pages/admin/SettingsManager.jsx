import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  Grid,
  Divider,
  Snackbar,
  Alert,
  Skeleton,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import { settingsApi } from '../../services/resources.js';

export default function SettingsManager() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });

  useEffect(() => {
    settingsApi
      .get()
      .then(setSettings)
      .catch((err) => setError(err.message || 'Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const update = (path, value) => {
    setSettings((s) => {
      const next = { ...s };
      if (path.includes('.')) {
        const [parent, child] = path.split('.');
        next[parent] = { ...next[parent], [child]: value };
      } else {
        next[path] = value;
      }
      return next;
    });
  };

  const updateLanguage = (index, key, value) => {
    setSettings((s) => {
      const languages = [...s.languages];
      languages[index] = { ...languages[index], [key]: value };
      return { ...s, languages };
    });
  };

  const addLanguage = () =>
    setSettings((s) => ({ ...s, languages: [...s.languages, { name: '', level: '' }] }));

  const removeLanguage = (index) =>
    setSettings((s) => ({ ...s, languages: s.languages.filter((_, i) => i !== index) }));

  const updateInterest = (index, value) => {
    setSettings((s) => {
      const interests = [...s.interests];
      interests[index] = value;
      return { ...s, interests };
    });
  };

  const addInterest = () => setSettings((s) => ({ ...s, interests: [...s.interests, ''] }));
  const removeInterest = (index) =>
    setSettings((s) => ({ ...s, interests: s.interests.filter((_, i) => i !== index) }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const saved = await settingsApi.update(settings);
      setSettings(saved);
      setSnackbar({ open: true, severity: 'success', message: 'Settings saved.' });
    } catch (err) {
      setSnackbar({ open: true, severity: 'error', message: err.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box>
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} height={56} sx={{ my: 1 }} />
        ))}
      </Box>
    );
  }

  if (error || !settings) {
    return (
      <Alert severity="error">{error || 'Settings could not be loaded.'}</Alert>
    );
  }

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h5">Site Settings</Typography>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Saving…' : 'Save Changes'}
        </Button>
      </Stack>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Profile
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Name"
              fullWidth
              value={settings.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Role"
              fullWidth
              value={settings.role}
              onChange={(e) => update('role', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Location"
              fullWidth
              value={settings.location}
              onChange={(e) => update('location', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Resume URL"
              fullWidth
              value={settings.resumeUrl}
              onChange={(e) => update('resumeUrl', e.target.value)}
              helperText="Path to the resume file the Download Resume buttons link to"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              fullWidth
              value={settings.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Phone"
              fullWidth
              value={settings.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Tagline"
              fullWidth
              multiline
              minRows={2}
              value={settings.tagline}
              onChange={(e) => update('tagline', e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Objective"
              fullWidth
              multiline
              minRows={3}
              value={settings.objective}
              onChange={(e) => update('objective', e.target.value)}
            />
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
          Social Links
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="LinkedIn URL"
              fullWidth
              value={settings.social?.linkedin || ''}
              onChange={(e) => update('social.linkedin', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="GitHub URL"
              fullWidth
              value={settings.social?.github || ''}
              onChange={(e) => update('social.github', e.target.value)}
              helperText="Leave blank to hide the GitHub icon — not in the original resume"
            />
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Languages
          </Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={addLanguage}>
            Add
          </Button>
        </Stack>
        <Stack spacing={2}>
          {settings.languages.map((lang, i) => (
            <Stack key={i} direction="row" spacing={2} alignItems="center">
              <TextField
                label="Language"
                value={lang.name}
                onChange={(e) => updateLanguage(i, 'name', e.target.value)}
                sx={{ flex: 1 }}
              />
              <TextField
                label="Level"
                value={lang.level}
                onChange={(e) => updateLanguage(i, 'level', e.target.value)}
                sx={{ flex: 1 }}
              />
              <IconButton onClick={() => removeLanguage(i)} aria-label="Remove language">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          ))}
        </Stack>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Interests
          </Typography>
          <Button size="small" startIcon={<AddIcon />} onClick={addInterest}>
            Add
          </Button>
        </Stack>
        <Stack spacing={2}>
          {settings.interests.map((interest, i) => (
            <Stack key={i} direction="row" spacing={2} alignItems="center">
              <TextField
                fullWidth
                value={interest}
                onChange={(e) => updateInterest(i, e.target.value)}
              />
              <IconButton onClick={() => removeInterest(i)} aria-label="Remove interest">
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Stack>
          ))}
        </Stack>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
