import { useEffect, useState, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Snackbar,
  Alert,
  IconButton,
  Skeleton,
  Paper,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';

const emptyFromFields = (fields) =>
  Object.fromEntries(fields.map((f) => [f.name, f.type === 'boolean' ? false : '']));

// A reusable admin CRUD screen: a DataGrid of items plus an Add/Edit dialog
// built from a field schema. `api` must expose { list, create, update, remove }.
// `fields` describes the edit form; array-type fields are edited as
// comma-separated text and split/joined automatically.
export default function ResourceManager({ title, api, columns, fields, getRowId = (r) => r._id }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRow, setEditingRow] = useState(null);
  const [form, setForm] = useState(emptyFromFields(fields));
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, severity: 'success', message: '' });

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.list();
      setRows(data || []);
    } catch (err) {
      setError(err.message || 'Failed to load data. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditingRow(null);
    setForm(emptyFromFields(fields));
    setDialogOpen(true);
  };

  const openEdit = (row) => {
    setEditingRow(row);
    const next = {};
    for (const f of fields) {
      const val = row[f.name];
      next[f.name] = f.type === 'array' ? (val || []).join(', ') : val ?? '';
    }
    setForm(next);
    setDialogOpen(true);
  };

  const handleFieldChange = (name) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const buildPayload = () => {
    const payload = {};
    for (const f of fields) {
      if (f.type === 'array') {
        payload[f.name] = form[f.name]
          ? form[f.name]
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
      } else if (f.type === 'number') {
        payload[f.name] = form[f.name] === '' ? 0 : Number(form[f.name]);
      } else {
        payload[f.name] = form[f.name];
      }
    }
    return payload;
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = buildPayload();
      if (editingRow) {
        await api.update(editingRow._id, payload);
      } else {
        await api.create(payload);
      }
      setDialogOpen(false);
      setSnackbar({ open: true, severity: 'success', message: `${title} saved.` });
      load();
    } catch (err) {
      setSnackbar({ open: true, severity: 'error', message: err.message || 'Save failed' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row) => {
    if (!window.confirm(`Delete "${row.title || row.name || row.degree}"?`)) return;
    try {
      await api.remove(row._id);
      setSnackbar({ open: true, severity: 'success', message: 'Deleted.' });
      load();
    } catch (err) {
      setSnackbar({ open: true, severity: 'error', message: err.message || 'Delete failed' });
    }
  };

  const gridColumns = [
    ...columns,
    {
      field: 'actions',
      headerName: 'Actions',
      sortable: false,
      filterable: false,
      width: 110,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.5}>
          <IconButton size="small" onClick={() => openEdit(params.row)} aria-label="Edit">
            <EditIcon fontSize="small" />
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
        <Typography variant="h5">{title}</Typography>
        <Stack direction="row" spacing={1}>
          <Button startIcon={<RefreshIcon />} onClick={load}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
            Add {title.replace(/s$/, '')}
          </Button>
        </Stack>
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
              columns={gridColumns}
              getRowId={getRowId}
              disableRowSelectionOnClick
              pageSizeOptions={[5, 10, 25]}
              initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
            />
          </div>
        )}
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingRow ? `Edit ${title.replace(/s$/, '')}` : `Add ${title.replace(/s$/, '')}`}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            {fields.map((f) => (
              <TextField
                key={f.name}
                label={f.label}
                value={form[f.name] ?? ''}
                onChange={handleFieldChange(f.name)}
                fullWidth
                multiline={f.multiline}
                minRows={f.multiline ? 3 : undefined}
                helperText={f.type === 'array' ? 'Comma-separated' : f.helperText}
                required={f.required}
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </Button>
        </DialogActions>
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
