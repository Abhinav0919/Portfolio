import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Box sx={{ mb: 5, textAlign: align }}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.4 }}
      >
        {eyebrow && (
          <Typography
            variant="overline"
            sx={{ color: 'primary.light', letterSpacing: 3, fontWeight: 700 }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, mt: 0.5 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1.5, maxWidth: 620 }}>
            {subtitle}
          </Typography>
        )}
      </motion.div>
    </Box>
  );
}
