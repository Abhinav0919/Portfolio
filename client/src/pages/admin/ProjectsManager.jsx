import ResourceManager from '../../components/admin/ResourceManager.jsx';
import { projectsApi } from '../../services/resources.js';

const columns = [
  { field: 'title', headerName: 'Title', flex: 1, minWidth: 160 },
  { field: 'slug', headerName: 'Slug', flex: 1, minWidth: 140 },
  { field: 'featured', headerName: 'Featured', width: 100, type: 'boolean' },
];

const fields = [
  { name: 'title', label: 'Title', required: true },
  { name: 'slug', label: 'Slug (URL-friendly, unique)', required: true },
  { name: 'shortDescription', label: 'Short Description', required: true, multiline: true },
  { name: 'fullDescription', label: 'Full Description', required: true, multiline: true },
  { name: 'technologies', label: 'Technologies', type: 'array' },
  { name: 'features', label: 'Features', type: 'array' },
  { name: 'githubUrl', label: 'GitHub URL' },
  { name: 'liveUrl', label: 'Live Demo URL' },
  { name: 'order', label: 'Display Order', type: 'number' },
];

export default function ProjectsManager() {
  return <ResourceManager title="Projects" api={projectsApi} columns={columns} fields={fields} />;
}
