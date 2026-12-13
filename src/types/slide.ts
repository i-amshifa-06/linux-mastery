import type { ReactNode } from 'react';

export interface SlideDefinition {
  id: number;
  title: string;
  shortTitle: string;
  section: string;
  durationMinutes: number;
  presenterNotes: string[];
  render: () => ReactNode;
}
