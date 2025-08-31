# Developer Guide - Mock Widget API

## 🎯 Project Overview

This is a mock API server that simulates a chat widget backend. It provides endpoints for:

- Chat session management
- Message handling with mock AI responses
- Chat history retrieval
- Session analytics

## 🚀 Quick Start (3 minutes)

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the server:**

   ```bash
   npm start
   ```

3. **Test the API:**
   ```bash
   npm test
   ```

That's it! The server is running on `http://localhost:3001`

## 📁 Project Structure

```
mock-api/
├── mock-widget-api.js          # Main Express server
├── test-api.js                # Automated test suite
├── package.json               # Dependencies & scripts
├── README.md                  # Full API documentation
├── SETUP.md                   # Quick setup guide
├── DEVELOPER_GUIDE.md         # This file
├── .gitignore                 # Git ignore rules
└── examples/                  # Testing examples
    ├── curl-examples.sh       # Shell script for curl testing
    └── postman-collection.json # Postman collection
```

## 🔧 Development Workflow

### Starting Development

```bash
npm run dev  # Auto-restart on file changes
```

### Running Tests

```bash
npm test     # Run automated tests
```

### Manual Testing Options

1. **Automated Test Script:**

   ```bash
   node test-api.js
   ```

2. **Curl Examples:**

   ```bash
   ./examples/curl-examples.sh
   ```

3. **Postman Collection:**
   - Import `examples/postman-collection.json` into Postman
   - All requests are pre-configured with variables

## 🔑 API Authentication

All endpoints require an API key header:

```
x-api-key: widget_key_test123
```

**Test API Key:** `widget_key_test123`

## 📋 Available Endpoints

| Method | Endpoint                   | Description                    |
| ------ | -------------------------- | ------------------------------ |
| POST   | `/api/widget/initialize`   | Create new chat session        |
| POST   | `/api/widget/chat`         | Send message & get AI response |
| GET    | `/api/widget/chat/history` | Get chat history               |
| POST   | `/api/widget/session/end`  | End chat session               |

## 🧪 Testing Strategies

### 1. Automated Testing

The `test-api.js` file runs through all endpoints automatically:

- Initializes a session
- Sends a message
- Retrieves chat history
- Ends the session

### 2. Manual Testing with Curl

```bash
# Initialize session
curl -X POST http://localhost:3001/api/widget/initialize \
  -H "Content-Type: application/json" \
  -H "x-api-key: widget_key_test123" \
  -d '{"chatbotId": "test_bot", "visitorInfo": {"name": "Test User"}}'
```

### 3. Postman Testing

- Import the collection from `examples/postman-collection.json`
- Variables are pre-configured
- Session ID is automatically saved between requests

## 🔍 Understanding the Code

### Key Components

1. **Express Server Setup** (`mock-widget-api.js:1-10`)

   - CORS enabled for cross-origin requests
   - JSON body parsing

2. **API Key Validation** (`mock-widget-api.js:15-25`)

   - Middleware that checks for valid API key
   - Must start with `widget_key_`

3. **Data Storage** (`mock-widget-api.js:12-13`)

   - In-memory storage using Map objects
   - Data persists until server restart

4. **Session Management** (`mock-widget-api.js:28-65`)

   - Generates unique session IDs
   - Stores visitor information and custom data

5. **Mock AI Responses** (`mock-widget-api.js:85-95`)
   - Random responses from predefined array
   - Includes quick replies and action buttons

## 🛠️ Customization Points

### Adding New Endpoints

1. Add route handler in `mock-widget-api.js`
2. Include `validateApiKey` middleware
3. Add test in `test-api.js`
4. Update documentation

### Modifying AI Responses

Edit the responses array in the chat endpoint:

```javascript
const responses = [
  "Your custom response here",
  "Another custom response",
  // Add more responses...
];
```

### Changing Port

```bash
PORT=3002 npm start
```

## 🐛 Common Issues & Solutions

### Port Already in Use

```bash
lsof -ti:3001 | xargs kill -9
```

### Dependencies Issues

```bash
rm -rf node_modules package-lock.json
npm install
```

### API Key Errors

- Ensure header is exactly: `x-api-key: widget_key_test123`
- Check for typos in the API key

### Session Not Found

- Sessions are in-memory only
- Restarting the server clears all sessions
- Check that sessionId is correct

## 📚 Additional Resources

- **Full API Documentation:** `README.md`
- **Quick Setup:** `SETUP.md`
- **Curl Examples:** `examples/curl-examples.sh`
- **Postman Collection:** `examples/postman-collection.json`

## 🤝 Contributing

When making changes:

1. Test with `npm test`
2. Update documentation if needed
3. Add new examples if adding endpoints
4. Ensure API key validation is included

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section in `SETUP.md`
2. Run the test suite to verify functionality
3. Check server logs for error messages
4. Verify all dependencies are installed
