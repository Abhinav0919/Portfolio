import ResourceManager from '../../components/admin/ResourceManager.jsx';
import { certificationsApi } from '../../services/resources.js';

const columns = [
  { field: 'title', headerName: 'Title', flex: 1, minWidth: 200 },
  { field: 'issuer', headerName: 'Issuer', flex: 1, minWidth: 160 },
  { field: 'date', headerName: 'Date', width: 120 },
];

const fields = [
  { name: 'title', label: 'Certification Title', required: true },
  { name: 'issuer', label: 'Issuer', required: true },
  { name: 'date', label: 'Date' },
  { name: 'credentialUrl', label: 'Credential URL' },
  { name: 'order', label: 'Display Order', type: 'number' },
];

export default function CertificationsManager() {
  return (
    <ResourceManager
      title="Certifications"
      api={certificationsApi}
      columns={columns}
      fields={fields}
    />
  );
}
