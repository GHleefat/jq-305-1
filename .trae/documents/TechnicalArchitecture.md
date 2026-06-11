## 1. 架构设计

```mermaid
graph TD
    A["React 前端应用"] --> B["状态管理层 (Zustand)"]
    A --> C["组件层"]
    C --> C1["首页组件 - 三要素选择"]
    C --> C2["故事页组件 - 展示与朗读"]
    B --> D["数据层 - 故事模板库"]
    D --> D1["主角配置数据"]
    D --> D2["场景配置数据"]
    D --> D3["主题配置数据"]
    D --> D4["故事模板数据"]
    A --> E["浏览器 API"]
    E --> E1["Web Speech API - 语音合成"]
```

## 2. 技术说明

- **前端**：React@18 + TypeScript + Vite + Tailwind CSS@3
- **状态管理**：Zustand
- **路由**：react-router-dom
- **语音合成**：浏览器原生 Web Speech API (SpeechSynthesis)
- **图片资源**：使用预设的文本转图片 API 生成简单插图

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页 - 三要素选择界面 |
| /story | 故事展示页 - 逐段显示故事、插图和语音朗读 |

## 4. 数据模型

### 4.1 核心类型定义

```typescript
// 主角类型
type Character = 'rabbit' | 'bear';

// 场景类型
type Scene = 'forest' | 'seaside';

// 主题类型
type Theme = 'friendship' | 'bravery';

// 故事配置
interface StoryConfig {
  character: Character;
  scene: Scene;
  theme: Theme;
}

// 故事段落
interface StoryParagraph {
  text: string;
  imagePrompt: string;
}

// 完整故事
interface Story {
  title: string;
  paragraphs: StoryParagraph[];
}

// 故事模板
interface StoryTemplate {
  id: string;
  themes: Theme[];
  titleTemplate: string;
  paragraphTemplates: string[];
}
```

### 4.2 故事模板设计

故事模板使用占位符，例如：
- `{主角}` → 替换为小兔子/小熊
- `{场景}` → 替换为森林/海边
- `{朋友}` → 替换为另一个动物角色
- `{挑战}` → 根据主题替换为具体挑战内容

## 5. 核心模块设计

### 5.1 故事生成模块 (src/utils/storyGenerator.ts)
- 负责根据选择的三要素匹配合适的故事模板
- 填充模板占位符，生成完整故事段落
- 为每段故事生成对应的图片提示词

### 5.2 语音朗读模块 (src/hooks/useSpeech.ts)
- 封装 Web Speech API
- 提供播放、暂停、继续、停止功能
- 支持段落切换时自动朗读
- 处理浏览器兼容性

### 5.3 状态管理 (src/store/useStoryStore.ts)
- 管理用户选择的三要素
- 管理生成的故事内容
- 管理当前阅读进度
- 管理语音播放状态
