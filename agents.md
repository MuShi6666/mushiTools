# 📦 Web Toolbox - "VibeCase" 
> **Slogan:** Minimalist aesthetics meets maximum utility.

## 🎨 视觉风格 (Vibe & UI)
* **风格关键词：** 极简主义、赛博朋克边缘感、毛玻璃效果 (Glassmorphism)。
* **色调：** 深色模式背景 (`#0a0a0a`)，搭配荧光紫或初音绿的线性渐变流光。
* **动效：** 拖拽区域带有呼吸灯边框，卡片切换使用平滑的缩进效果。
* **布局：** 侧边栏导航 + 中央功能大卡片，适配所有端。

---

## 🛠️ 技术栈 (Tech Stack)
* **Frontend:** React (Vite) + Tailwind CSS + Framer Motion (动效) + Lucide React (图标)。
* **Backend:** Node.js + Koa2 + Multer (文件处理) + FFmpeg (多媒体转换)。
* **Communication:** Axios + SSE (用于大文件转换进度实时反馈)。
---
## 🚀 核心功能模块 (Features)

### 1. 🖼️ 图片实验室 (Image Lab)
* **Base64 转换器：** 拖拽图片即刻生成 Base64 编码，支持一键 Copy。
* **格式全能转：** WebP / PNG / JPG / AVIF 互转，支持无损压缩。
* **九宫格切图：** 自动将图片等分为 9 份（社交媒体专用）。

### 2. 🎵 音乐工坊 (Audio Lab)
* **格式转换：** MP3 / WAV / OGG / FLAC 互转。
* **采样调节：** 支持设置比特率 (Bitrate) 和采样率。
* **音频提取：** 上传视频文件，一键提取背景音乐。

### 3. 🛠️ 开发者工具 (Dev Utils)
* **JSON 格式化：** 炫酷的层级高亮展示。
* **JWT 解码：** 纯前端解析验证。
* **Cron 表达式：** 可视化生成与解析。

---

## 🏗️ 架构设计 (System Architecture)



### 前端逻辑 (React + Tailwind)
使用 `react-dropzone` 处理文件拖拽。对于图片转 Base64 这种轻量任务，直接在浏览器端用 `FileReader API` 完成，不占用服务器带宽。

### 后端逻辑 (Koa + FFmpeg)
使用 `fluent-ffmpeg` 包装库处理音视频转换。

```javascript
// 后端核心逻辑示例
const ffmpeg = require('fluent-ffmpeg');

router.post('/convert/audio', async (ctx) => {
  const { targetFormat } = ctx.request.body;
  const filePath = ctx.file.path;
  
  await new Promise((resolve, reject) => {
    ffmpeg(filePath)
      .toFormat(targetFormat)
      .on('end', resolve)
      .on('error', reject)
      .save(`./output.${targetFormat}`);
  });
  // 返回流或下载地址
});
```

---

## 📝 开发路线图 (Roadmap for Codex)

### 第一步：基础脚手架
> "Create a React app with Vite and Tailwind. Design a minimalist dashboard with a sidebar and a glowing card area."

### 第二步：图片 Base64 (纯前端)
> "Implement a 'Image to Base64' tool. Use a drag-and-drop area. When a file is dropped, convert it to Base64 and display the string with a 'Copy' button. Use Framer Motion for the success animation."

### 第三步：Koa 后端搭建
> "Setup a Koa server with multer for file uploads. Integrate fluent-ffmpeg to handle audio conversions between mp3 and wav. Ensure the API returns the converted file as a downloadable stream."

### 第四步：样式打磨
> "Add a glassmorphism effect to all cards. Implement a rainbow gradient border that moves when a file is being processed."

---

### 💡 小贴士 (Vibe Check)
* **图标选择：** 全部使用 `Lucide` 库中的线性图标，保持线条粗细一致 (Stroke Width: 1.5)。
* **字体推荐：** 英文使用 `Inter` 或 `JetBrains Mono`，中文使用等宽字体，增加极客感。
* **彩蛋：** 转换成功时，让页面角落闪过一串“Kawaii”颜文字（如：` (｡♥‿♥｡) Done!`）。