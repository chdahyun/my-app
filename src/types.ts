export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  content: string;
  createdAt: number;
}
