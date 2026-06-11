import { create } from "zustand";
import type { Character, Scene, Theme, Story, StoryConfig } from "@/types";
import { generateStory } from "@/utils/storyGenerator";

interface StoryState {
  character: Character | null;
  scene: Scene | null;
  theme: Theme | null;
  story: Story | null;
  currentParagraphIndex: number;
  isPlaying: boolean;

  setCharacter: (character: Character) => void;
  setScene: (scene: Scene) => void;
  setTheme: (theme: Theme) => void;
  generateAndSetStory: () => boolean;
  setCurrentParagraphIndex: (index: number) => void;
  nextParagraph: () => void;
  prevParagraph: () => void;
  setIsPlaying: (playing: boolean) => void;
  reset: () => void;
}

export const useStoryStore = create<StoryState>((set, get) => ({
  character: null,
  scene: null,
  theme: null,
  story: null,
  currentParagraphIndex: 0,
  isPlaying: false,

  setCharacter: (character) => set({ character }),
  setScene: (scene) => set({ scene }),
  setTheme: (theme) => set({ theme }),

  generateAndSetStory: () => {
    const { character, scene, theme } = get();
    if (!character || !scene || !theme) {
      return false;
    }
    const config: StoryConfig = { character, scene, theme };
    const story = generateStory(config);
    set({ story, currentParagraphIndex: 0 });
    return true;
  },

  setCurrentParagraphIndex: (index) => set({ currentParagraphIndex: index }),

  nextParagraph: () => {
    const { currentParagraphIndex, story } = get();
    if (story && currentParagraphIndex < story.paragraphs.length - 1) {
      set({ currentParagraphIndex: currentParagraphIndex + 1 });
    }
  },

  prevParagraph: () => {
    const { currentParagraphIndex } = get();
    if (currentParagraphIndex > 0) {
      set({ currentParagraphIndex: currentParagraphIndex - 1 });
    }
  },

  setIsPlaying: (playing) => set({ isPlaying: playing }),

  reset: () =>
    set({
      story: null,
      currentParagraphIndex: 0,
      isPlaying: false,
    }),
}));
