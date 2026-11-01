export interface Snippet {
  title: string;
  language: string;
  description: string;
  code: string;
}

export interface Roadmap {
  id: string;
  title: string;
  desc: string;
  icon: string;
  steps: string[];
}
