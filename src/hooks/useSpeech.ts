import { useCallback, useEffect, useRef } from "react";
import { useStoryStore } from "@/store/useStoryStore";

export function useSpeech() {
  const {
    story,
    currentParagraphIndex,
    isPlaying,
    setIsPlaying,
    nextParagraph,
  } = useStoryStore();
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback(
    (text: string) => {
      if (!("speechSynthesis" in window)) {
        console.warn("当前浏览器不支持语音合成");
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 1;

      utterance.onend = () => {
        const { currentParagraphIndex: idx, story: s } =
          useStoryStore.getState();
        if (s && idx < s.paragraphs.length - 1) {
          setTimeout(() => {
            nextParagraph();
          }, 500);
        } else {
          setIsPlaying(false);
        }
      };

      utterance.onerror = () => {
        setIsPlaying(false);
      };

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    },
    [nextParagraph, setIsPlaying],
  );

  const pause = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    }
  }, [setIsPlaying]);

  const resume = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
    }
  }, [setIsPlaying]);

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  }, [setIsPlaying]);

  const togglePlay = useCallback(() => {
    if (!story) return;

    if (isPlaying) {
      pause();
    } else {
      const currentText = story.paragraphs[currentParagraphIndex].text;
      if (window.speechSynthesis.paused) {
        resume();
      } else {
        speak(currentText);
      }
    }
  }, [story, currentParagraphIndex, isPlaying, speak, pause, resume]);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying && story) {
      stop();
      const currentText = story.paragraphs[currentParagraphIndex].text;
      speak(currentText);
    }
  }, [currentParagraphIndex]);

  return {
    speak,
    pause,
    resume,
    stop,
    togglePlay,
    isPlaying,
  };
}
