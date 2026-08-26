import ResourceManager from '../../components/admin/ResourceManager.jsx';
import { skillsApi } from '../../services/resources.js';

const columns = [
  { field: 'category', headerName: 'Category', flex: 1, minWidth: 140 },
  { field: 'name', headerName: 'Skill', flex: 1, minWidth: 160 },
  { field: 'level', headerName: 'Level', flex: 1, minWidth: 160 },
];

const fields = [
  { name: 'category', label: 'Category (e.g. Programming, Tools)', required: true },
  { name: 'name', label: 'Skill Name', required: true },
  {
    name: 'level',
    label: 'Level (Beginner / Familiar / Working Knowledge / Strong Foundation)',
    required: true,
  },
  { name: 'order', label: 'Display Order', type: 'number' },
];

export default function SkillsManager() {
  return <ResourceManager title="Skills" api={skillsApi} columns={columns} fields={fields} />;
}
