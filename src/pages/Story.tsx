import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Home,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useStoryStore } from "@/store/useStoryStore";
import { useSpeech } from "@/hooks/useSpeech";

export default function Story() {
  const navigate = useNavigate();
  const { story, currentParagraphIndex, nextParagraph, prevParagraph, reset } =
    useStoryStore();
  const { togglePlay, isPlaying, stop } = useSpeech();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [textVisible, setTextVisible] = useState(true);

  useEffect(() => {
    if (!story) {
      navigate("/");
    }
  }, [story, navigate]);

  useEffect(() => {
    setImageLoaded(false);
    setTextVisible(false);
    const timer = setTimeout(() => setTextVisible(true), 100);
    return () => clearTimeout(timer);
  }, [currentParagraphIndex]);

  if (!story) {
    return null;
  }

  const currentParagraph = story.paragraphs[currentParagraphIndex];
  const isFirst = currentParagraphIndex === 0;
  const isLast = currentParagraphIndex === story.paragraphs.length - 1;

  const handleGoHome = () => {
    stop();
    reset();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-6 px-4 pb-36">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleGoHome}
            className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-md hover:shadow-lg transition-all text-gray-700 hover:bg-white"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">返回首页</span>
          </button>

          <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-md">
            <span className="text-purple-500">📖</span>
            <span className="text-gray-700 font-medium">
              第 {currentParagraphIndex + 1} / {story.paragraphs.length} 页
            </span>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            {story.title}
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="relative">
            <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl bg-gradient-to-br from-sky-100 to-pink-100 border-4 border-white">
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl animate-pulse">🎨</div>
                </div>
              )}
              <img
                src={currentParagraph.imagePrompt}
                alt="故事插图"
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect fill="%23e0e7ff" width="400" height="400"/><text x="50%" y="50%" font-size="80" text-anchor="middle" dominant-baseline="middle">🌈</text></svg>';
                  setImageLoaded(true);
                }}
              />
            </div>

            <div className="absolute -top-3 -left-3 w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce">
              ⭐
            </div>
            <div
              className="absolute -bottom-3 -right-3 w-12 h-12 bg-pink-300 rounded-full flex items-center justify-center text-2xl shadow-lg animate-bounce"
              style={{ animationDelay: "0.5s" }}
            >
              💫
            </div>
          </div>

          <div className="relative">
            <div
              className={`bg-white/90 backdrop-blur-sm rounded-[2rem] p-8 shadow-2xl border-4 border-white min-h-[400px] flex flex-col justify-center transition-all duration-500 ${
                textVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <div className="absolute -top-4 left-8 text-5xl">💭</div>

              <p className="text-xl md:text-2xl leading-relaxed text-gray-700 font-medium">
                {currentParagraph.text}
              </p>
            </div>

            <div className="absolute -top-2 right-4 text-4xl animate-bounce">
              {isPlaying ? "🔊" : "🔈"}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {story.paragraphs.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                useStoryStore.getState().setCurrentParagraphIndex(idx);
              }}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                idx === currentParagraphIndex
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 w-8 shadow-md"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white/95 to-white/80 backdrop-blur-sm border-t border-gray-100 px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <button
              onClick={prevParagraph}
              disabled={isFirst}
              className={`p-4 rounded-full shadow-lg transition-all duration-300 ${
                isFirst
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-purple-600 hover:bg-purple-50 hover:shadow-xl active:scale-95"
              }`}
            >
              <SkipBack className="w-6 h-6" />
            </button>

            <button
              onClick={togglePlay}
              className={`p-6 rounded-full shadow-xl transition-all duration-300 transform active:scale-95 ${
                isPlaying
                  ? "bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:scale-105"
                  : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-105"
              }`}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8" />
              ) : (
                <Play className="w-8 h-8 ml-1" />
              )}
            </button>

            <button
              onClick={nextParagraph}
              disabled={isLast}
              className={`p-4 rounded-full shadow-lg transition-all duration-300 ${
                isLast
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-purple-600 hover:bg-purple-50 hover:shadow-xl active:scale-95"
              }`}
            >
              <SkipForward className="w-6 h-6" />
            </button>

            <div className="ml-4 px-4 py-2 bg-gray-50 rounded-full flex items-center gap-2 text-gray-600">
              {isPlaying ? (
                <Volume2 className="w-5 h-5 text-green-500" />
              ) : (
                <VolumeX className="w-5 h-5 text-gray-400" />
              )}
              <span className="text-sm font-medium hidden sm:inline">
                {isPlaying ? "朗读中..." : "点击播放"}
              </span>
            </div>
          </div>

          {isLast && isPlaying && (
            <p className="text-center text-green-500 mt-3 text-sm font-medium animate-pulse">
              🎉 故事快要讲完啦~
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
