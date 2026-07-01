# AI Chat Application

A responsive AI chatbot UI built with React, featuring chat history, a
typing/typewriter animation, and dark mode — using a **completely free,
no-signup AI text API**.

## Tech stack
- React 18 + Vite
- Pollinations Text API (free, no API key) — https://pollinations.ai
- Plain CSS (light/dark theme via CSS variables), React Hooks for state

---

## 1. Install and run

You need [Node.js](https://nodejs.org) 18+ installed. Then, in this folder:

```bash
npm install
npm run dev
```

Open the URL Vite prints — usually **http://localhost:5173**.

That's it — **no API key, no `.env` file, no signup required.** The app
talks straight to a free public endpoint.

Other commands:
```bash
npm run build     # production build, output goes to /dist
npm run preview   # preview the production build locally
```

---

## 2. About the free API

This app uses **Pollinations' OpenAI-compatible chat endpoint**:

```
POST https://text.pollinations.ai/openai
Content-Type: application/json

{
  "model": "openai",
  "messages": [
    { "role": "system", "content": "..." },
    { "role": "user", "content": "Hello!" }
  ]
}
```

It's a community-run, free service with **no API key and no billing** —
great for demos and portfolio projects. Because it's free and public:
- It can be slower or rate-limited during high traffic.
- It's not meant for production apps with real users/sensitive data.
- Docs / source: https://github.com/pollinations/pollinations/blob/master/APIDOCS.md

**Want to swap in a different provider later** (OpenAI, Anthropic,
OpenRouter, etc.)? You only need to edit one file: `src/api/chat.js`. The
rest of the app just calls `sendChatMessage(history)` and expects a string
back, so nothing else needs to change.

---

## 3. Features implemented

- **Chat history** — the full conversation (not just the latest message) is
  sent to the API on every turn, so the assistant has context.
- **Typing animation** — assistant replies stream in character-by-character
  via a custom `useTypewriter` hook, with a blinking cursor while "typing."
- **Dark mode** — toggle in the top bar, implemented with a `data-theme`
  attribute and CSS variables (no flash-of-wrong-theme, no libraries).
- **Responsive UI** — works down to small mobile widths; input area and
  bubbles resize accordingly.
- **Clear chat** — resets back to the welcome message.
- Basic error handling if the API is rate-limited or unreachable.

---

## Project structure

```
ai-chat-app/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # top-level state + layout
│   ├── index.css                # all styling incl. dark/light theme
│   ├── api/
│   │   └── chat.js              # call to the free chat API
│   ├── hooks/
│   │   └── useTypewriter.js     # typing animation logic
│   └── components/
│       ├── MessageBubble.jsx
│       ├── TypingIndicator.jsx
│       ├── ChatInput.jsx
│       └── ThemeToggle.jsx
```

## Ideas to extend
- Persist chat history with `localStorage` (kept in-memory only for now)
- Markdown rendering for assistant replies (code blocks, lists, etc.)
- Streaming responses token-by-token from the API instead of animating a
  full response client-side
- Multiple conversation threads
