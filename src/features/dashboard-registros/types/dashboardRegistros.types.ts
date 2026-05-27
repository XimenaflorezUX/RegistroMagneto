export type DashboardSectionId = 'resumen' | 'fricciones' | 'plan' | 'investigacion';

export interface NavItem {
  id: DashboardSectionId;
  label: string;
  icon: string;
}

export interface KpiCard {
  label: string;
  value: string;
  accent: 'blue' | 'cyan' | 'orange' | 'yellow';
  hint?: string;
}

export interface FrictionItem {
  label: string;
  value: number;
  title: string;
  icon: string;
  color: string;
  symptoms: string[];
}

export interface ActionCard {
  title: string;
  body: string;
  variant: 'orange' | 'cyan' | 'blue';
}

export interface ActionHorizon {
  id: string;
  tabLabel: string;
  tabIcon: string;
  priorityLabel: string;
  priorityVariant: 'critical' | 'high' | 'medium';
  effortLabel: string;
  effortVariant: 'low' | 'medium' | 'high';
  title: string;
  intro: string;
  cards: ActionCard[];
}

export interface ResearchCard {
  title: string;
  icon: string;
  body: string;
}
