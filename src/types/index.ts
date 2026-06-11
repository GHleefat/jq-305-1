export type Character = 'rabbit' | 'bear';

export type Scene = 'forest' | 'seaside';

export type Theme = 'friendship' | 'bravery';

export interface StoryConfig {
  character: Character;
  scene: Scene;
  theme: Theme;
}

export interface StoryParagraph {
  text: string;
  imagePrompt: string;
}

export interface Story {
  title: string;
  paragraphs: StoryParagraph[];
}

export interface CharacterOption {
  id: Character;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export interface SceneOption {
  id: Scene;
  name: string;
  emoji: string;
  description: string;
  bgGradient: string;
}

export interface ThemeOption {
  id: Theme;
  name: string;
  emoji: string;
  description: string;
  color: string;
}
