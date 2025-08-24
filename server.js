const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const AIChatbot = require('./chatbot');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

class WebChatbot extends AIChatbot {
  constructor() {
    super();
    this.sessions = new Map();
  }

  async sendWebMessage(sessionId, message) {
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, []);
    }

    const conversationHistory = this.sessions.get(sessionId);
    
    try {
      conversationHistory.push({
        role: 'user',
        content: message
      });

      let response;
      
      if (this.provider === 'openai') {
        const completion = await this.openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful AI assistant. Be concise and helpful in your responses.'
            },
            ...conversationHistory
          ],
          max_tokens: 1000,
          temperature: 0.7,
        });
        response = completion.choices[0].message.content;
      } else if (this.provider === 'gemini') {
        const conversationText = conversationHistory
          .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
          .join('\n');
        
        const prompt = `You are a helpful AI assistant. Be concise and helpful in your responses.\n\n${conversationText}\nAssistant:`;
        
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      }
      
      conversationHistory.push({
        role: 'assistant',
        content: response
      });

      this.sessions.set(sessionId, conversationHistory);
      return response;
    } catch (error) {
      console.error(`Error calling ${this.provider.toUpperCase()} API:`, error.message);
      throw new Error('Sorry, I encountered an error processing your request.');
    }
  }

  clearSession(sessionId) {
    this.sessions.delete(sessionId);
  }
}

const webChatbot = new WebChatbot();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;
    
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await webChatbot.sendWebMessage(sessionId, message);
    res.json({ 
      response,
      provider: webChatbot.provider 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/clear', (req, res) => {
  const { sessionId = 'default' } = req.body;
  webChatbot.clearSession(sessionId);
  res.json({ message: 'Session cleared' });
});

app.get('/api/status', (req, res) => {
  res.json({ 
    provider: webChatbot.provider,
    status: 'running'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 AI Chatbot server running on http://localhost:${PORT}`);
  console.log(`🤖 Using ${webChatbot.provider.toUpperCase()} as AI provider`);
});