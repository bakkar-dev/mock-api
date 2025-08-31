// test-api.js
const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001';
const API_KEY = 'widget_key_test123';

async function testAPI() {
  try {
    console.log('🧪 Testing Mock Widget API...\n');

    // 1. Initialize a chat session
    console.log('1. Initializing chat session...');
    const initResponse = await axios.post(`${API_BASE_URL}/api/widget/initialize`, {
      chatbotId: 'chatbot_123',
      visitorInfo: {
        name: 'John Doe',
        email: 'john@example.com'
      },
      customData: {
        source: 'website',
        page: '/contact'
      }
    }, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      }
    });

    const sessionId = initResponse.data.data.sessionId;
    console.log(`✅ Session initialized: ${sessionId}\n`);

    // 2. Send a message
    console.log('2. Sending a message...');
    const chatResponse = await axios.post(`${API_BASE_URL}/api/widget/chat`, {
      sessionId: sessionId,
      message: 'Hello, I need help with my order',
      messageType: 'text'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      }
    });

    console.log(`✅ Message sent. AI Response: ${chatResponse.data.data.response.text}\n`);

    // 3. Get chat history
    console.log('3. Getting chat history...');
    const historyResponse = await axios.get(`${API_BASE_URL}/api/widget/chat/history`, {
      params: {
        sessionId: sessionId,
        limit: 10
      },
      headers: {
        'x-api-key': API_KEY
      }
    });

    console.log(`✅ Chat history retrieved. Total messages: ${historyResponse.data.data.totalCount}\n`);

    // 4. End the session
    console.log('4. Ending session...');
    const endResponse = await axios.post(`${API_BASE_URL}/api/widget/session/end`, {
      sessionId: sessionId,
      reason: 'test_completed'
    }, {
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY
      }
    });

    console.log(`✅ Session ended. Duration: ${endResponse.data.data.sessionDuration} seconds\n`);

    console.log('🎉 All tests passed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testAPI();
