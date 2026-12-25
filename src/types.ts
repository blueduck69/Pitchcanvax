import { Node } from '@xyflow/react';

export interface FounderBlockData extends Record<string, unknown> {
  title: string;
  content: string;
  description?: string;
  color?: string;
  tag?: string;
  onContentChange?: (content: string) => void;
}

export interface BoardNode extends Node<FounderBlockData> {
  type: string;
}

export interface Board {
  id: string;
  title: string;
  templateType: string;
  startupIdea: string;
  createdAt: number;
  updatedAt: number;
  nodes: BoardNode[];
  edges: any[];
}

export interface StartupTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  blocks: {
    title: string;
    description: string;
    type: string;
    defaultX: number;
    defaultY: number;
    color?: string;
  }[];
}

export const STARTUP_TEMPLATES: StartupTemplate[] = [
  {
    id: 'startup-idea-map',
    name: 'Startup Idea Map',
    description: 'Structure your startup idea into a clear opportunity map.',
    icon: 'Lightbulb',
    blocks: [
      { title: 'The Problem', description: 'What is the core pain point you are solving?', type: 'problem', defaultX: 0, defaultY: 0, color: '#EF4444' },
      { title: 'The Solution', description: 'How does your product solve this pain point?', type: 'solution', defaultX: 350, defaultY: 0, color: '#10B981' },
      { title: 'Monetization', description: 'How do you plan to generate revenue?', type: 'monetization', defaultX: 700, defaultY: 0, color: '#F59E0B' },
    ]
  },
  {
    id: 'business-model-canvas',
    name: 'Business Model Canvas',
    description: 'Map how your startup creates, delivers, and captures value.',
    icon: 'Grid',
    blocks: [
      { title: 'Value Proposition', description: 'What unique value do you deliver?', type: 'uvp', defaultX: 0, defaultY: 0, color: '#3B82F6' },
      { title: 'Customer Segments', description: 'Who are your most important customers?', type: 'customers', defaultX: 350, defaultY: 0, color: '#8B5CF6' },
      { title: 'Revenue Streams', description: 'How do you capture value?', type: 'revenue', defaultX: 700, defaultY: 0, color: '#EC4899' },
    ]
  },
  {
    id: 'pitch-story-board',
    name: 'Pitch Story Board',
    description: 'Turn your startup into a compelling investor-ready narrative.',
    icon: 'Monitor',
    blocks: [
      { title: 'The Hook', description: 'The compelling opening that grabs attention.', type: 'hook', defaultX: 0, defaultY: 0, color: '#6366F1' },
      { title: 'The Vision', description: 'The big picture of where this startup is going.', type: 'vision', defaultX: 350, defaultY: 0, color: '#06B6D4' },
      { title: 'The Ask', description: 'What resources do you need to reach the next milestone?', type: 'ask', defaultX: 700, defaultY: 0, color: '#F97316' },
    ]
  },
  {
    id: 'gtm-strategy',
    name: 'GTM Strategy Board',
    description: 'Plan how to launch, acquire users, and grow traction.',
    icon: 'Filter',
    blocks: [
      { title: 'Channels', description: 'Where will you find and reach your users?', type: 'channels', defaultX: 0, defaultY: 0, color: '#14B8A6' },
      { title: 'Messaging', description: 'What is the core message for your audience?', type: 'messaging', defaultX: 350, defaultY: 0, color: '#A855F7' },
      { title: 'Launch Plan', description: 'The steps to your first 100 customers.', type: 'launch', defaultX: 700, defaultY: 0, color: '#F43F5E' },
    ]
  },
  {
    id: 'mvp-scope-planner',
    name: 'MVP Scope Planner',
    description: 'Decide what to build first and what to test next.',
    icon: 'Rocket',
    blocks: [
      { title: 'Core Features', description: 'The non-negotiable features for launch.', type: 'features', defaultX: 0, defaultY: 0, color: '#22C55E' },
      { title: 'Phase 1', description: 'The immediate roadmap for the next 3 months.', type: 'phase1', defaultX: 350, defaultY: 0, color: '#EAB308' },
      { title: 'Phase 2', description: 'Future expansion and scale-up features.', type: 'phase2', defaultX: 700, defaultY: 0, color: '#3B82F6' },
    ]
  },
  {
    id: 'lean-canvas',
    name: 'Lean Canvas',
    description: 'A 1-page business plan optimized for startups and fast iteration.',
    icon: 'Filter',
    blocks: [
      { title: 'Problem', description: 'Top 3 problems you are solving.', type: 'problem', defaultX: 0, defaultY: 0, color: '#EF4444' },
      { title: 'Solution', description: 'Top 3 features of your product.', type: 'solution', defaultX: 350, defaultY: 0, color: '#10B981' },
      { title: 'UVP', description: 'Single, clear, compelling message.', type: 'uvp', defaultX: 700, defaultY: 0, color: '#3B82F6' },
    ]
  },
  {
    id: 'user-persona',
    name: 'User Persona Board',
    description: 'Deep dive into your ideal customer profiles and their behaviors.',
    icon: 'Monitor',
    blocks: [
      { title: 'Goals', description: 'What is the user trying to achieve?', type: 'goals', defaultX: 0, defaultY: 0, color: '#8B5CF6' },
      { title: 'Pain Points', description: 'What frustrates the user today?', type: 'pain', defaultX: 350, defaultY: 0, color: '#F43F5E' },
      { title: 'Behaviors', description: 'How does the user currently solve the problem?', type: 'behaviors', defaultX: 700, defaultY: 0, color: '#06B6D4' },
    ]
  },
  {
    id: 'problem-solution-fit',
    name: 'Problem-Solution Fit',
    description: 'Validate that your solution actually solves a real user problem.',
    icon: 'Lightbulb',
    blocks: [
      { title: 'Customer Problem', description: 'The validated pain point.', type: 'problem', defaultX: 0, defaultY: 0, color: '#F97316' },
      { title: 'Solution Value', description: 'How the solution addresses the pain.', type: 'value', defaultX: 350, defaultY: 0, color: '#14B8A6' },
      { title: 'Validation', description: 'Evidence that the solution works.', type: 'validation', defaultX: 700, defaultY: 0, color: '#EC4899' },
    ]
  }
];
