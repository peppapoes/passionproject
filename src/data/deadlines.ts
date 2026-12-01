export interface Deadline {
  title: string;
  kind: 'deadline' | 'report' | 'presentation' | 'milestone';
  /** YYYY-MM-DD. Leave out while the date is unknown. */
  date?: string;
  /** Last day, for something that spans several days. */
  end?: string;
  note?: string;
  done?: boolean;
}

// Edit this list to update the agenda. Order does not matter.
// Your own milestones use kind: 'milestone'.
export const deadlines: Deadline[] = [
  { title: 'Core project statement, version 1', kind: 'deadline', note: 'Submit before the pitch.' },
  { title: 'Work schedule', kind: 'deadline', note: 'Detailed schedule for the coming weeks.' },
  { title: 'Pitch', kind: 'presentation', date: '2026-12-05', note: 'Pitch day for all experts. Reflect on it afterwards and discuss with coach.' },
  { title: 'Process report 1', kind: 'report' },
  { title: 'Process report 2', kind: 'report' },
  { title: 'Process report 3', kind: 'report' },
  { title: 'Process report 4', kind: 'report' },
  { title: 'Rehearsal with coach', kind: 'presentation', date: '2027-02-01', end: '2027-02-05', note: 'Full final presentation, the week before the jury. Exact day to be confirmed.' },
  { title: 'Final presentation, external jury', kind: 'presentation', date: '2027-02-08', end: '2027-02-12', note: 'Exact day to be confirmed.' },
  { title: 'Final submission', kind: 'deadline', note: 'Final core project statement, presentation, source files and final process report.' },
  { title: 'Submit to the Rookies 2027', kind: 'deadline', note: 'More info to be announced. A D&AD brief also goes to D&AD.' },
];
