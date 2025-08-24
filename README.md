# AI Chatbot

A simple AI chatbot built with Node.js that supports both OpenAI GPT and Google Gemini models.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment file and add your API keys:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and configure your preferred AI provider:

   **For Gemini (Google):**
   ```
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   AI_PROVIDER=gemini
   ```

   **For OpenAI:**
   ```
   OPENAI_API_KEY=your_actual_openai_api_key_here
   AI_PROVIDER=openai
   ```

## Usage

**Web Interface (Recommended):**
```bash
npm start
```
Then open http://localhost:3000 in your browser

**CLI Interface:**
```bash
npm run cli
```
Type your messages and press Enter to chat with the AI. Type "quit" or "exit" to end the conversation.

## Features

- 🌐 **Web Interface**: Beautiful, responsive chat UI
- 💻 **CLI Interface**: Terminal-based chat for developers
- 🤖 **Multi-Provider**: Support for OpenAI GPT and Google Gemini
- 💾 **Session Management**: Conversation history per session
- 🎨 **Modern UI**: Gradient design with typing indicators
- 🔧 **Easy Deploy**: Ready for Vercel, Railway, or other platforms

## Getting API Keys

**For Gemini (Free tier available):**
1. Go to https://makersuite.google.com/app/apikey
2. Create a new API key
3. Gemini has a generous free tier

**For OpenAI:**
1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Requires billing setup after free credits

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - `GEMINI_API_KEY`: Your Gemini API key
   - `AI_PROVIDER`: `gemini`

### Deploy to Railway

1. Connect your GitHub repo to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically on git push

### Deploy to Other Platforms

The app works on any Node.js hosting platform. Just set the environment variables and run `npm start`.

## Requirements

- Node.js 12 or higher
- API key for your chosen provider (Gemini or OpenAI)