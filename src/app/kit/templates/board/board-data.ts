export type LabelKey = 'design' | 'eng' | 'bug' | 'research' | 'ops';
export type ColumnId = 'backlog' | 'todo' | 'doing' | 'review' | 'done';

export interface Person { name: string; color: string; }
export interface CheckItem { text: string; done: boolean; }
export interface Task {
  id: string;
  title: string;
  label: LabelKey;
  who: string;
  due?: string;
  points?: number;
  comments?: number;
  body?: string;
  checklist?: CheckItem[];
}
export interface Column { id: ColumnId; title: string; tone: string; limit?: number; }

export const LABELS: Record<LabelKey, { name: string; color: string }> = {
  design: { name: 'Design', color: '#c084fc' },
  eng: { name: 'Engineering', color: '#60a5fa' },
  bug: { name: 'Bug', color: '#f87171' },
  research: { name: 'Research', color: '#fbbf24' },
  ops: { name: 'Ops', color: '#34d399' },
};

export const PEOPLE: Record<string, Person> = {
  ari: { name: 'Ari Mendez', color: '#7c3aed' },
  bea: { name: 'Bea Okoro', color: '#0891b2' },
  cam: { name: 'Cam Liu', color: '#c2410c' },
  dev: { name: 'Dev Patel', color: '#15803d' },
  eli: { name: 'Eli Novak', color: '#be185d' },
};

export const COLUMNS: Column[] = [
  { id: 'backlog', title: 'Backlog', tone: '#71717a' },
  { id: 'todo', title: 'To do', tone: '#a1a1aa' },
  { id: 'doing', title: 'In progress', tone: '#60a5fa', limit: 4 },
  { id: 'review', title: 'In review', tone: '#fbbf24' },
  { id: 'done', title: 'Done', tone: '#34d399' },
];

const list = (...items: string[]) => items.map(text => ({ text, done: false }));

export const TASKS: Task[] = [
  { id: 't1', title: 'Interview five teams about recurring tasks', label: 'research', who: 'bea', due: 'Mar 18', points: 3, comments: 4,
    body: 'Find out how teams handle work that repeats weekly, and where the board gets in the way.',
    checklist: [{ text: 'Write the discussion guide', done: true }, { text: 'Book five calls', done: true }, ...list('Run the interviews', 'Share a summary')] },
  { id: 't2', title: 'Board: keyboard shortcuts cheat sheet', label: 'design', who: 'ari', points: 2 },
  { id: 't3', title: 'Export a sprint as CSV', label: 'eng', who: 'dev', points: 3, comments: 1 },
  { id: 't4', title: 'Audit colour contrast on labels', label: 'design', who: 'eli', due: 'Mar 21', points: 1 },
  { id: 't5', title: 'Recurring tasks: data model', label: 'eng', who: 'cam', due: 'Mar 14', points: 5, comments: 6,
    body: 'A task can repeat on a schedule. The next copy is created when the current one is done, keeping its checklist.',
    checklist: [{ text: 'Draft the schema', done: true }, ...list('Review with Dev', 'Migration plan')] },
  { id: 't6', title: 'Due-date picker remembers the last month', label: 'bug', who: 'dev', due: 'Mar 12', points: 1, comments: 2 },
  { id: 't7', title: 'Onboarding: empty board illustrations', label: 'design', who: 'ari', due: 'Mar 20', points: 3, comments: 3 },
  { id: 't8', title: 'Drag cards between columns on touch', label: 'eng', who: 'cam', due: 'Mar 13', points: 5, comments: 9,
    body: 'Long lists on phones: a handle starts the drag so the rest of the card still scrolls the board.',
    checklist: [{ text: 'Handle on coarse pointers', done: true }, { text: 'Auto-scroll near the edges', done: true }, ...list('Test on small phones')] },
  { id: 't9', title: 'Notifications arrive twice after reconnecting', label: 'bug', who: 'eli', due: 'Mar 11', points: 2, comments: 5 },
  { id: 't10', title: 'Rotate the staging database password', label: 'ops', who: 'dev', points: 1 },
  { id: 't11', title: 'Sprint report: burndown chart', label: 'eng', who: 'bea', due: 'Mar 15', points: 3, comments: 2 },
  { id: 't12', title: 'Card cover images', label: 'design', who: 'eli', points: 2, comments: 7 },
  { id: 't13', title: 'Comment mentions with @', label: 'eng', who: 'cam', points: 3, comments: 3 },
  { id: 't14', title: 'Status page for the API', label: 'ops', who: 'dev', points: 2, comments: 1 },
  { id: 't15', title: 'Pricing page: compare plans table', label: 'design', who: 'ari', points: 2, comments: 4 },
  { id: 't16', title: 'Search tasks by label and person', label: 'eng', who: 'bea', points: 3 },
];

export const START: Record<ColumnId, string[]> = {
  backlog: ['t1', 't2', 't3', 't4'],
  todo: ['t5', 't6', 't7'],
  doing: ['t8', 't9', 't11'],
  review: ['t13', 't10'],
  done: ['t12', 't14', 't15', 't16'],
};
