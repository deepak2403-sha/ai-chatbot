const OpenAI = require('openai');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const readline = require('readline');
require('dotenv').config();

class AIChatbot {
  constructor() {
    this.provider = process.env.AI_PROVIDER || 'openai';
    
    if (this.provider === 'openai') {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    } else if (this.provider === 'gemini') {
      this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }
    
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    
    this.conversationHistory = [];
  }

  async sendMessage(message) {
    try {
      this.conversationHistory.push({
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
            ...this.conversationHistory
          ],
          max_tokens: 1000,
          temperature: 0.7,
        });
        response = completion.choices[0].message.content;
      } else if (this.provider === 'gemini') {
        const conversationText = this.conversationHistory
          .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
          .join('\n');
        
        const prompt = `You are a helpful AI assistant. Be concise and helpful in your responses.\n\n${conversationText}\nAssistant:`;
        
        const result = await this.model.generateContent(prompt);
        response = result.response.text();
      }
      
      this.conversationHistory.push({
        role: 'assistant',
        content: response
      });

      return response;
    } catch (error) {
      console.error(`Error calling ${this.provider.toUpperCase()} API:`, error.message);
      return 'Sorry, I encountered an error processing your request.';
    }
  }

  async startChat() {
    console.log(`🤖 AI Chatbot started using ${this.provider.toUpperCase()}! Type "quit" or "exit" to end the conversation.\n`);
    
    const askQuestion = () => {
      this.rl.question('You: ', async (input) => {
        if (input.toLowerCase() === 'quit' || input.toLowerCase() === 'exit') {
          console.log('👋 Goodbye!');
          this.rl.close();
          return;
        }

        if (input.trim() === '') {
          askQuestion();
          return;
        }

        console.log('🤖 Thinking...');
        const response = await this.sendMessage(input);
        console.log(`Bot: ${response}\n`);
        
        askQuestion();
      });
    };

    askQuestion();
  }

  clearHistory() {
    this.conversationHistory = [];
    console.log('Conversation history cleared.');
  }
}

module.exports = AIChatbot;

if (require.main === module) {
  const chatbot = new AIChatbot();
  chatbot.startChat();
}