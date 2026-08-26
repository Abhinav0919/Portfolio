import ResourceManager from '../../components/admin/ResourceManager.jsx';
import { educationApi } from '../../services/resources.js';

const columns = [
  { field: 'degree', headerName: 'Degree', flex: 1, minWidth: 180 },
  { field: 'institution', headerName: 'Institution', flex: 1, minWidth: 200 },
  { field: 'endDate', headerName: 'End Date', width: 110 },
  { field: 'score', headerName: 'Score', width: 100 },
];

const fields = [
  { name: 'degree', label: 'Degree / Level', required: true },
  { name: 'institution', label: 'Institution', required: true },
  { name: 'location', label: 'Location' },
  { name: 'startDate', label: 'Start Date' },
  { name: 'endDate', label: 'End Date' },
  { name: 'score', label: 'Score / Percentage' },
  { name: 'type', label: 'Type (university / school)' },
  { name: 'order', label: 'Display Order', type: 'number' },
];

export default function EducationManager() {
  return (
    <ResourceManager title="Education" api={educationApi} columns={columns} fields={fields} />
  );
}
