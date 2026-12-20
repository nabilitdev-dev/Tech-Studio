type Pair = [string, string];

export type Story = {
  heading: string;
  intro: string;
  outro?: string;
} & (
  | { style: 'split'; items?: never }
  | { style: 'steps' | 'compare' | 'example' | 'list'; items: Pair[] }
);

export interface Branch {
  title: string;
  description: string;
  heading: Pair;
  lead: string;
  sections: Story[];
  faq: Pair[];
  closing: string;
}
