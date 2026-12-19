import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Stack,
  Card,
  CardContent,
  Snackbar,
  Alert,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import PlaceIcon from '@mui/icons-material/Place';
import SendIcon from '@mui/icons-material/Send';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolioData.js';
import { messagesApi } from '../services/resources.js';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.subject.trim()) next.subject = 'Subject is required';
    if (!form.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await messagesApi.send(form);
      setSnackbar({ open: true, severity: 'success', message: 'Message sent successfully.' });
      setForm(initialForm);
    } catch (err) {
      setSnackbar({
        open: true,
        severity: 'error',
        message: err.message || 'Could not send message. Please email directly instead.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <EmailIcon fontSize="small" />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <PhoneIcon fontSize="small" />, label: profile.phone, href: `tel:${profile.phone}` },
    { icon: <LinkedInIcon fontSize="small" />, label: 'LinkedIn Profile', href: profile.linkedin },
    { icon: <GitHubIcon fontSize="small" />, label: 'GitHub Profile', href: profile.github },
    { icon: <PlaceIcon fontSize="small" />, label: profile.location, href: null },
  ];

  return (
    <Box id="contact" sx={{ py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together"
          subtitle="Have an opportunity, project, or idea? Feel free to get in touch."
        />
        <Grid container spacing={5}>
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4 }}
            >
              <Card>
                <CardContent>
                  <Stack spacing={2.5}>
                    {contactInfo.map((item) => (
                      <Stack key={item.label} direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'rgba(0,184,212,0.12)',
                            color: 'secondary.main',
                          }}
                        >
                          {item.icon}
                        </Box>
                        {item.href ? (
                          <Typography
                            component="a"
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            variant="body2"
                            sx={{ color: 'text.primary', textDecoration: 'none' }}
                          >
                            {item.label}
                          </Typography>
                        ) : (
                          <Typography variant="body2">{item.label}</Typography>
                        )}
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card>
                <CardContent>
                  <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2.5}>
                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        <TextField
                          label="Name"
                          fullWidth
                          value={form.name}
                          onChange={handleChange('name')}
                          error={!!errors.name}
                          helperText={errors.name}
                        />
                        <TextField
                          label="Email"
                          fullWidth
                          value={form.email}
                          onChange={handleChange('email')}
                          error={!!errors.email}
                          helperText={errors.email}
                        />
                      </Stack>
                      <TextField
                        label="Subject"
                        fullWidth
                        value={form.subject}
                        onChange={handleChange('subject')}
                        error={!!errors.subject}
                        helperText={errors.subject}
                      />
                      <TextField
                        label="Message"
                        fullWidth
                        multiline
                        minRows={4}
                        value={form.message}
                        onChange={handleChange('message')}
                        error={!!errors.message}
                        helperText={errors.message}
                      />
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        endIcon={<SendIcon />}
                        disabled={submitting}
                        sx={{ alignSelf: 'flex-start' }}
                      >
                        {submitting ? 'Sending…' : 'Send Message'}
                      </Button>
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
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
