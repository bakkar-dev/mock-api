// mock-widget-api.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Mock data storage
const sessions = new Map();
const messages = new Map();

// API Key validation middleware
const validateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || !apiKey.startsWith('widget_key_')) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      details: 'Invalid or missing API key'
    });
  }
  next();
};

// Initialize chat session
app.post('/api/widget/initialize', validateApiKey, (req, res) => {
  const { chatbotId, visitorId, visitorInfo, customData } = req.body;
  
  const sessionId = `widget_session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const visitorIdFinal = visitorId || `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  sessions.set(sessionId, {
    sessionId,
    chatbotId,
    visitorId: visitorIdFinal,
    visitorInfo,
    customData,
    createdAt: new Date().toISOString(),
    messages: []
  });

  res.json({
    success: true,
    data: {
      sessionId,
      chatbotId,
      visitorId: visitorIdFinal,
      chatbotInfo: {
        name: "Customer Support AI",
        description: "AI assistant for customer support",
        avatar: "https://example.com/avatar.png",
        welcomeMessage: "Hello! How can I help you today?",
        theme: {
          primaryColor: "#1976d2",
          secondaryColor: "#f5f5f5",
          textColor: "#333333",
          fontFamily: "Arial, sans-serif"
        }
      },
      sessionExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      message: "Chat session initialized successfully"
    }
  });
});

// Send message
app.post('/api/widget/chat', validateApiKey, (req, res) => {
  const { sessionId, message, messageType = 'text', attachments = [] } = req.body;
  
  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      details: 'Session not found'
    });
  }

  const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  // Mock AI response
  const responses = [
    "I understand your question. Let me help you with that.",
    "That's a great question! Here's what I can tell you...",
    "I'd be happy to assist you with that. Let me provide some information...",
    "Thank you for reaching out. I can help you with this matter.",
    "I see what you're asking about. Here's what you need to know..."
  ];
  
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  // Add message to session
  session.messages.push({
    id: messageId,
    type: 'user',
    content: message,
    timestamp: new Date().toISOString(),
    attachments
  });

  res.json({
    success: true,
    data: {
      sessionId,
      messageId,
      response: {
        text: randomResponse,
        type: 'text',
        actions: [
          {
            type: 'button',
            text: 'Learn More',
            action: 'open_url',
            url: 'https://example.com/learn-more'
          }
        ],
        quickReplies: ['More Info', 'Contact Support', 'FAQ']
      },
      timestamp: new Date().toISOString(),
      typingIndicator: false
    }
  });
});

// Get chat history
app.get('/api/widget/chat/history', validateApiKey, (req, res) => {
  const { sessionId, limit = 50, before } = req.query;
  
  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      details: 'Session not found'
    });
  }

  let messages = session.messages;
  if (before) {
    const beforeIndex = messages.findIndex(m => m.id === before);
    if (beforeIndex > 0) {
      messages = messages.slice(0, beforeIndex);
    }
  }

  messages = messages.slice(-limit);

  res.json({
    success: true,
    data: {
      sessionId,
      messages,
      hasMore: session.messages.length > messages.length,
      totalCount: session.messages.length
    }
  });
});

// End session
app.post('/api/widget/session/end', validateApiKey, (req, res) => {
  const { sessionId, reason } = req.body;
  
  const session = sessions.get(sessionId);
  if (!session) {
    return res.status(404).json({
      success: false,
      error: 'Not Found',
      details: 'Session not found'
    });
  }

  sessions.delete(sessionId);

  res.json({
    success: true,
    data: {
      sessionId,
      endedAt: new Date().toISOString(),
      totalMessages: session.messages.length,
      sessionDuration: Math.floor((Date.now() - new Date(session.createdAt).getTime()) / 1000),
      message: "Session ended successfully"
    }
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Mock Widget API running on port ${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`- POST /api/widget/initialize`);
  console.log(`- POST /api/widget/chat`);
  console.log(`- GET /api/widget/chat/history`);
  console.log(`- POST /api/widget/session/end`);
});
