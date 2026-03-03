export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  name: string;
  subjectId: string;
  completed: boolean;
  createdAt: number;
}
