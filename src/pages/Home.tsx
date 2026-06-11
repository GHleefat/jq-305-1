import { useNavigate } from "react-router-dom";
import { Sparkles, Wand2 } from "lucide-react";
import { useStoryStore } from "@/store/useStoryStore";
import { characterOptions, sceneOptions, themeOptions } from "@/data/options";
import type { Character, Scene, Theme } from "@/types";

function CharacterSection() {
  const { character, setCharacter } = useStoryStore();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
        <span className="text-2xl">🌟</span>
        选择故事主角
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {characterOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setCharacter(opt.id as Character)}
            className={`relative p-6 rounded-3xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${opt.color} ${
              character === opt.id
                ? "ring-4 ring-pink-400 shadow-xl scale-105"
                : "shadow-md hover:shadow-lg"
            }`}
          >
            <div className="text-6xl mb-3 animate-bounce">{opt.emoji}</div>
            <h3 className="text-xl font-bold text-gray-800">{opt.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{opt.description}</p>
            {character === opt.id && (
              <div className="absolute top-3 right-3 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-lg shadow-md">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function SceneSection() {
  const { scene, setScene } = useStoryStore();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
        <span className="text-2xl">🗺️</span>
        选择故事场景
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {sceneOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setScene(opt.id as Scene)}
            className={`relative p-6 rounded-3xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${opt.bgGradient} ${
              scene === opt.id
                ? "ring-4 ring-sky-400 shadow-xl scale-105"
                : "shadow-md hover:shadow-lg"
            }`}
          >
            <div className="text-6xl mb-3">{opt.emoji}</div>
            <h3 className="text-xl font-bold text-gray-800">{opt.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{opt.description}</p>
            {scene === opt.id && (
              <div className="absolute top-3 right-3 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-lg shadow-md">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function ThemeSection() {
  const { theme, setTheme } = useStoryStore();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-700 mb-4 flex items-center gap-2">
        <span className="text-2xl">💫</span>
        选择故事主题
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {themeOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setTheme(opt.id as Theme)}
            className={`relative p-6 rounded-3xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${opt.color} ${
              theme === opt.id
                ? "ring-4 ring-purple-400 shadow-xl scale-105"
                : "shadow-md hover:shadow-lg"
            }`}
          >
            <div className="text-6xl mb-3">{opt.emoji}</div>
            <h3 className="text-xl font-bold text-gray-800">{opt.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{opt.description}</p>
            {theme === opt.id && (
              <div className="absolute top-3 right-3 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white text-lg shadow-md">
                ✓
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { character, scene, theme, generateAndSetStory } = useStoryStore();

  const allSelected = character && scene && theme;

  const handleGenerate = () => {
    const success = generateAndSetStory();
    if (success) {
      navigate("/story");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-pink-50 to-amber-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex justify-center items-center gap-3 mb-4">
            <span className="text-5xl animate-bounce">📚</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
              睡前故事魔法屋
            </h1>
            <span
              className="text-5xl animate-bounce"
              style={{ animationDelay: "0.3s" }}
            >
              ✨
            </span>
          </div>
          <p className="text-gray-600 text-lg">
            选选看，让我们一起变出一个有趣的故事吧！
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] p-8 shadow-2xl border-4 border-white">
          <CharacterSection />
          <SceneSection />
          <ThemeSection />

          <button
            onClick={handleGenerate}
            disabled={!allSelected}
            className={`w-full py-5 px-8 rounded-2xl text-2xl font-bold text-white shadow-xl transition-all duration-300 transform flex items-center justify-center gap-3 ${
              allSelected
                ? "bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400 hover:scale-105 hover:shadow-2xl active:scale-95 cursor-pointer"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            <Wand2 className="w-7 h-7" />
            {allSelected ? "变出故事！" : "请先选完三个选项~"}
            <Sparkles className="w-7 h-7" />
          </button>

          {!allSelected && (
            <p className="text-center text-gray-500 mt-3 text-sm">
              还差
              {!character && " 主角"}
              {!scene && " 场景"}
              {!theme && " 主题"} 没有选哦～
            </p>
          )}
        </div>

        <div className="text-center mt-8 text-gray-400 text-sm">
          🌙 愿每个小朋友都有甜甜的梦
        </div>
      </div>
    </div>
  );
}
