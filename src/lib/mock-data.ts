export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  avatar: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'On Hold';
  progress: number;
  members: string[];
}

export interface Task {
  id: string;
  title: string;
  status: 'Todo' | 'In Progress' | 'Done';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}

export const mockUsers: User[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'active', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Sarah Miller', email: 'sarah@example.com', role: 'Editor', status: 'active', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'James Wilson', email: 'james@example.com', role: 'Viewer', status: 'pending', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Emily Davis', email: 'emily@example.com', role: 'Designer', status: 'active', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'Michael Brown', email: 'michael@example.com', role: 'Developer', status: 'inactive', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export const mockProjects: Project[] = [
  { id: '1', name: 'Website Redesign', description: 'Modernizing the landing page', status: 'In Progress', progress: 65, members: ['1', '4'] },
  { id: '2', name: 'Mobile App', description: 'React Native development', status: 'On Hold', progress: 30, members: ['2', '5'] },
  { id: '3', name: 'API Integration', description: 'Connecting third-party services', status: 'Completed', progress: 100, members: ['1', '5'] },
];

export const mockTasks: Task[] = [
  { id: '1', title: 'Design System Update', status: 'In Progress', priority: 'High', dueDate: '2024-06-15' },
  { id: '2', title: 'Fix Login Bug', status: 'Todo', priority: 'High', dueDate: '2024-06-12' },
  { id: '3', title: 'User Interviews', status: 'Done', priority: 'Medium', dueDate: '2024-06-10' },
  { id: '4', title: 'Security Audit', status: 'Todo', priority: 'High', dueDate: '2024-06-20' },
];

export const mockMessages = [
  { id: '1', user: 'Alex Johnson', text: 'Hey, how is the project going?', time: '10:30 AM', unread: true },
  { id: '2', user: 'Sarah Miller', text: 'I updated the designs.', time: 'Yesterday', unread: false },
  { id: '3', user: 'James Wilson', text: 'Can we meet at 2 PM?', time: '2 days ago', unread: false },
];

export const mockNotifications = [
  { id: '1', title: 'New User Joined', description: 'Emily Davis has joined the team.', time: '5m ago', type: 'info' },
  { id: '2', title: 'Project Completed', description: 'API Integration is now live.', time: '2h ago', type: 'success' },
  { id: '3', title: 'Task Overdue', description: 'Fix Login Bug is past its due date.', time: '1d ago', type: 'warning' },
];
