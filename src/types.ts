export interface Topic {
  id: string;
  title: string;
  isAnchored: boolean;
  postCreator?: string;
  lastPost?: string;
  lastPostDate?: Date;
  category?: string;
  tags?: string[];
}

export interface Rule {
  id: string;
  title: string;
  description?: string;
}

export interface BestOf {
  id: string;
  title: string;
  description: string;
  topicId?: string;
}

export interface WikiGuide {
  id: string;
  title: string;
  description: string;
  content: string;
}

export type ViewMode = 'categories' | 'posters' | 'tags' | 'date';
