export interface Link {
  id: string;
  title: string;
  url: string;
  description?: string;
  category: string;
  tags: string[];
  icon?: string;
  slug?: string;
  clickCount: number;
  isPinned: boolean;
  isVisible: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface LinkStatsSummary {
  totalLinks: number;
  totalClicks: number;
  categoryCounts: Record<string, number>;
  topLinks: Link[];
}
