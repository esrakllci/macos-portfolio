import { experiences } from '🍎/data/experiences';
import { projects } from '🍎/data/projects';

export interface DesktopItem {
	id: string;
	name: string;
	type: 'folder' | 'file';
	fileType?: 'pdf' | 'image' | 'document' | 'txt' | 'project' | 'experience';
	path?: string;
	icon?: string;
	description?: string;
	data?: any;
	x?: number;
	y?: number;
}

export interface FolderStructure {
	[key: string]: {
		name: string;
		parent?: string;
		items?: DesktopItem[] | (() => DesktopItem[]);
	};
}

// Desktop'ta görünecek ana öğeler
export const desktopItems: DesktopItem[] = [
	{
		id: 'work-experience',
		name: 'Work Experience',
		type: 'folder',
		icon: '/desktop/macbook-folder.png',
		x: 80,
		y: 80,
	},
	{
		id: 'projects',
		name: 'Projects',
		type: 'folder',
		icon: '/desktop/macbook-folder.png',
		x: 80,
		y: 200,
	},
	{
		id: 'about',
		name: 'About',
		type: 'folder',
		icon: '/desktop/macbook-folder.png',
		x: 80,
		y: 320,
	},
	{
		id: 'cv-pdf',
		name: 'Esra-KELLECI.pdf',
		type: 'file',
		fileType: 'pdf',
		path: '/desktop/Esra-KELLECI.pdf',
		icon: 'pdf',
		x: 250,
		y: 80,
	},
];

// Finder için klasör yapısı
export const createFolderStructure = (): FolderStructure => ({
	desktop: {
		name: 'Desktop',
		items: desktopItems
	},
	'work-experience': {
		name: 'Work Experience',
		parent: 'desktop',
		items: [
			{
				id: 'cv-file',
				name: 'Esra-KELLECI.pdf',
				type: 'file',
				fileType: 'pdf',
				icon: 'pdf',
				path: '/desktop/Esra-KELLECI.pdf'
			},
			...experiences.map(exp => ({
				id: exp.id || `exp-${exp.company_name}`,
				name: exp.company_name,
				type: 'file' as const,
				fileType: 'experience' as const,
				icon: exp.icon,
				description: exp.description,
				data: exp
			}))
		]
	},
	projects: {
		name: 'Projects',
		parent: 'desktop',
		items: projects.map(project => ({
			id: project.id || `project-${project.name}`,
			name: project.name,
			type: 'file' as const,
			fileType: 'project' as const,
			icon: project.image,
			description: project.description,
			data: project
		}))
	},
	about: {
		name: 'About',
		parent: 'desktop',
		items: [
			{
				id: 'about-me',
				name: 'About.txt',
				type: 'file',
				fileType: 'txt',
				icon: '/app-icons/notes/256.png',
				path: '/desktop/about.txt',
				description: 'Learn more about Esra Kelleci - Frontend Developer'
			},
			{
				id: 'Esra-KELLECI.pdf',
				name: 'Esra-KELLECI.pdf',
				type: 'file',
				fileType: 'pdf',
				icon: 'pdf',
				path: '/desktop/Esra-KELLECI.pdf',
				description: 'Professional resume and CV'
			}
		]
	}
});
