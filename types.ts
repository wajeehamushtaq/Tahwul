
export type Status = 'Approved' | 'Pending Review' | 'In Progress' | 'Not Started' | 'Delayed' | 'Completed' | 'Partially Uploaded' | 'Fully Uploaded';

export interface TimelineEvent {
  date: string;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

export interface StatItem {
  label: string;
  value: string | number;
  icon: string;
  color: string;
}

export interface PerspectiveItem {
  id: string;
  title: string;
  percentage: number;
  subItems: {
    name: string;
    indicators: { id: number; status: Status }[];
  }[];
}

export interface Evidence {
  id: string;
  docNumber: string;
  docName: string;
  lead: string;
  preparer: string;
  date: string;
  dueDate: string;
  status: Status;
}

export interface Comment {
  id: string;
  user: string;
  avatarLetter: string;
  date: string;
  text: string;
}

export interface Activity {
  id: string;
  text: string;
  time: string;
}
