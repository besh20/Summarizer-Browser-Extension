# AI Content Summarizer Browser Extension

A Chrome/Brave browser extension that summarizes text or articles using AI. Built with **React** for the popup UI and **Flask** for the backend API. The extension saves your last summarized text so it persists even after closing the popup.

---

## Features

- Summarize any pasted text with a single click.
- Persistent storage: summary remains even after closing or reopening the popup.
- Clear button to reset text and summary.
- Simple and lightweight UI with React.
- Backend powered by Groq AI models via API.

---

## Tech Stack

- **Frontend:** React, Vite
- **Backend:** Flask, Python
- **AI:** Groq API (LLaMA models)
- **Storage:** `chrome.storage.local` for persistent summaries
- **Extension:** Manifest v3 Chrome/Brave extension

---

## Project Structure

