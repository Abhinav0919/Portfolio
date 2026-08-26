import { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Stack,
  Skeleton,
  Alert,
  Chip,
  IconButton,
  Snackbar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { messagesApi } from '../../services/resources.js';

export default function MessagesManager() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await messagesApi.list();
      setRows(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load messages. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openMessage = async (row) => {
    setSelected(row);
    if (!row.read) {
      try {
        await messagesApi.markRead(row._id, true);
        setRows((rs) => rs.map((r) => (r._id === row._id ? { ...r, read: true } : r)));
      } catch {
        // non-critical — the message still opens even if the read flag fails to save
      }
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete message from "${row.name}"?`)) return;
    try {
      await messagesApi.remove(row._id);
      setSnackbar({ open: true, severity: 'success', message: 'Message deleted.' });
      setSelected((s) => (s?._id === row._id ? null : s));
      load();
    } catch (err) {
      setSnackbar({ open: true, severity: 'error', message: err.message || 'Delete failed' });
    }
  };

  const columns = [
    {
      field: 'read',
      headerName: '',
      width: 50,
      sortable: false,
      renderCell: (params) =>
        !params.value ? (
          <Chip label="New" color="primary" size="small" />
        ) : null,
    },
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 140 },
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 180 },
    { field: 'subject', headerName: 'Subject', flex: 1.2, minWidth: 200 },
    {
      field: 'createdAt',
      headerName: 'Received',
      width: 160,
      valueFormatter: (params) => new Date(params.value).toLocaleString(),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filterable: false,
      width: 110,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => openMessage(params.row)} aria-label="View">
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" onClick={() => handleDelete(params.row)} aria-label="Delete">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Stack>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h5">Messages</Typography>
        <Button startIcon={<RefreshIcon />} onClick={load}>
          Refresh
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 1 }}>
        {loading ? (
          <Box sx={{ p: 2 }}>
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} height={48} sx={{ my: 0.5 }} />
            ))}
          </Box>
        ) : (
          <div style={{ height: 480, width: '100%' }}>
            <DataGrid
              rows={rows}
              columns={columns}
              getRowId={(r) => r._id}
              disableRowSelectionOnClick
              pageSizeOptions={[5, 10, 25]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            />
          </div>
        )}
      </Paper>

      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="sm" fullWidth>
        {selected && (
          <>
            <DialogTitle>{selected.subject}</DialogTitle>
            <DialogContent>
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  From: {selected.name} ({selected.email})
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {new Date(selected.createdAt).toLocaleString()}
                </Typography>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                {selected.message}
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button
                startIcon={<MarkEmailReadIcon />}
                href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
              >
                Reply by Email
              </Button>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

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
