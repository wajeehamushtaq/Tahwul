
import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  CheckSquare, 
  FileText, 
  PieChart, 
  Users,
  TrendingUp,
  ListChecks,
  CheckCircle2,
  Files,
  Upload
} from 'lucide-react';
import { TimelineEvent, StatItem, PerspectiveItem, Evidence, Comment, Activity } from './types';

export const NAV_ITEMS = [
  { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, id: 'dashboard' },
  { name: 'Perspectives', icon: <BarChart3 className="w-5 h-5" />, id: 'perspectives' },
  { name: 'Tasks', icon: <CheckSquare className="w-5 h-5" />, id: 'tasks' },
  { name: 'Documents', icon: <FileText className="w-5 h-5" />, id: 'documents' },
  { name: 'Reports', icon: <PieChart className="w-5 h-5" />, id: 'reports' },
  { name: 'Users & Roles', icon: <Users className="w-5 h-5" />, id: 'users' },
];

export const TIMELINE: TimelineEvent[] = [
  { date: 'Mar 17', label: 'Kickoff Workshop', status: 'completed' },
  { date: 'March 18', label: 'Data Collection', status: 'completed' },
  { date: 'May 8', label: 'Initial Phase', status: 'upcoming' },
  { date: 'May 9–July 12', label: 'Verification', status: 'upcoming' },
  { date: 'July 13', label: 'Completion Reviews', status: 'upcoming' },
  { date: 'August 21', label: 'Cycle Conclusion', status: 'upcoming' },
];

export const DASHBOARD_STATS: StatItem[] = [
  { label: 'Overall Progress', value: '78%', icon: 'TrendingUp', color: 'text-rose-500' },
  { label: 'Total Criteria', value: 95, icon: 'ListChecks', color: 'text-rose-500' },
  { label: 'Completed Criteria', value: 52, icon: 'CheckCircle2', color: 'text-rose-500' },
  { label: 'Evidence Documents', value: 386, icon: 'Files', color: 'text-rose-500' },
  { label: 'Evidence (Completed)', value: 302, icon: 'FileCheck', color: 'text-rose-500' },
  { label: 'Uploaded To DGA', value: 258, icon: 'Upload', color: 'text-rose-500' },
];

export const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: '1',
    title: 'Strategy And Planning',
    percentage: 97.78,
    subItems: [
      { name: 'Digital Transformation', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }] },
      { name: 'Digital Governance', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'In Progress' }] },
      { name: 'Enterprise Architecture', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }] },
    ]
  },
  {
    id: '2',
    title: 'Organization And Culture',
    percentage: 70.83,
    subItems: [
      { name: 'Digital Culture And Environment', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'Completed' }] },
      { name: 'Leadership Development', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }] },
      { name: 'Skills & Capacity Building', indicators: [{ id: 1, status: 'In Progress' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }] },
    ]
  },
  {
    id: '3',
    title: 'Operations And Execution',
    percentage: 80.00,
    subItems: [
      { name: 'Business Processes', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }, { id: 4, status: 'Completed' }] },
    ]
  },
  {
    id: '4',
    title: 'Business Continuity',
    percentage: 90.59,
    subItems: [
      { name: 'Risk Management', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }, { id: 5, status: 'Completed' }] },
      { name: 'Business Continuity', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Not Started' }, { id: 3, status: 'Not Started' }, { id: 4, status: 'Completed' }, { id: 5, status: 'Completed' }, { id: 6, status: 'Not Started' }, { id: 7, status: 'Completed' }] },
    ]
  },
  {
    id: '5',
    title: 'Information Technology',
    percentage: 75.00,
    subItems: [
      { name: 'Support Systems', indicators: [{ id: 1, status: 'Fully Uploaded' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }, { id: 5, status: 'Completed' }] },
      { name: 'IT Infrastructure', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }, { id: 5, status: 'Partially Uploaded' }, { id: 6, status: 'Completed' }, { id: 7, status: 'Completed' }] },
      { name: 'Cloud Infrastructure', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Fully Uploaded' }] },
    ]
  },
  {
    id: '6',
    title: 'Comprehensive Governance',
    percentage: 64.44,
    subItems: [
      { name: 'Governance Platforms', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Not Started' }, { id: 5, status: 'Completed' }, { id: 6, status: 'Completed' }, { id: 7, status: 'Completed' }, { id: 8, status: 'Completed' }, { id: 9, status: 'Completed' }] },
    ]
  },
  {
    id: '7',
    title: 'Channels And Services',
    percentage: 100,
    subItems: [
      { name: 'Service Quality', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }] },
      { name: 'Digital Channels', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'Completed' }, { id: 4, status: 'Completed' }] },
    ]
  },
  {
    id: '8',
    title: 'Beneficiary Centralization',
    percentage: 60.00,
    subItems: [
      { name: 'User Engagement', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }, { id: 4, status: 'In Progress' }] },
      { name: 'User Relationship', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }] },
      { name: 'User Experience', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'Completed' }, { id: 4, status: 'In Progress' }, { id: 5, status: 'Completed' }] },
    ]
  },
  {
    id: '9',
    title: 'Government Data',
    percentage: 87.50,
    subItems: [
      { name: 'Data Governance', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }] },
      { name: 'Data Usage & Availability', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'In Progress' }, { id: 3, status: 'In Progress' }] },
      { name: 'Open Data', indicators: [{ id: 1, status: 'Completed' }, { id: 2, status: 'Completed' }, { id: 3, status: 'In Progress' }] },
    ]
  },
  {
    id: '10',
    title: 'Research And Innovation',
    percentage: 17.65,
    subItems: [
      { name: 'Innovation', indicators: [{ id: 1, status: 'Delayed' }, { id: 2, status: 'Delayed' }, { id: 3, status: 'Delayed' }, { id: 4, status: 'Delayed' }] },
      { name: 'Creative Solutions', indicators: [{ id: 1, status: 'In Progress' }, { id: 2, status: 'Delayed' }] },
    ]
  }
];

export const PERFORMANCE_DATA = [
  { month: 'Jan', value: 85 },
  { month: 'Feb', value: 72 },
  { month: 'Mar', value: 78 },
  { month: 'Apr', value: 45 },
  { month: 'May', value: 88 },
  { month: 'Jun', value: 75 },
  { month: 'Jul', value: 50 },
  { month: 'Aug', value: 82 },
  { month: 'Sept', value: 70 },
  { month: 'Oct', value: 55 },
  { month: 'Nov', value: 80 },
  { month: 'Dec', value: 68 },
];

export const EVIDENCE_LIST: Evidence[] = [
  { id: '1', docNumber: '5.4.1.1', docName: 'Digital_Transformation_Plan.Pdf', lead: 'Ahmed Khaled', preparer: 'Ahmed Khaled', date: '2025-08-01', dueDate: '2025-08-01', status: 'Approved' },
  { id: '2', docNumber: '5.4.1.2', docName: 'KPI_Framework.Xlsx', lead: 'Mona Hamed', preparer: 'Mona Hamed', date: '2025-08-01', dueDate: '2025-08-01', status: 'Pending Review' },
  { id: '3', docNumber: '5.4.1.3', docName: 'Roadmap_Version1.Docx', lead: 'Rami AlSharif', preparer: 'Rami AlSharif', date: '2025-08-01', dueDate: '2025-08-01', status: 'Pending Review' },
];

export const COMMENTS: Comment[] = [
  { id: '1', user: 'Sara Ibrahim', avatarLetter: 'S', date: '2025-08-05', text: 'Ensure The Plan Includes A Clear Governance Model.' },
  { id: '2', user: 'Mona Hamed', avatarLetter: 'M', date: '2025-08-05', text: 'Ensure The Plan Includes A Clear Governance Model.' },
];

export const ACTIVITIES: Activity[] = [
  { id: '1', text: 'Roadmap_Version1.Docx Uploaded By Rami AlSharif', time: '5 Mins Ago' },
  { id: '2', text: 'KPI_Framework.Xlsx Uploaded By Mona Hamed', time: '20 Mins Ago' },
  { id: '3', text: 'Digital_Transformation_Plan.Pdf Approved By Advisory Team', time: '1 Hour Ago' },
];
