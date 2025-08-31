# Quick Setup Guide for Developers

## 🚀 Get Started in 3 Steps

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd mock-api
npm install
```

### 2. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3001`

### 3. Test the API

```bash
# Run the automated test
node test-api.js

# Or test manually with curl
curl -X POST http://localhost:3001/api/widget/initialize \
  -H "Content-Type: application/json" \
  -H "x-api-key: widget_key_test123" \
  -d '{"chatbotId": "test_bot", "visitorInfo": {"name": "Test User"}}'
```

## 🔧 Development

### Start with Auto-restart

```bash
npm run dev
```

### Available Scripts

- `npm start` - Start the server
- `npm run dev` - Start with nodemon (auto-restart on changes)
- `node test-api.js` - Run the test suite

## 📋 API Testing Checklist

- [ ] Server starts without errors
- [ ] Initialize session returns sessionId
- [ ] Send message returns AI response
- [ ] Get chat history works
- [ ] End session works
- [ ] API key validation works

## 🔑 Test API Key

Use this API key for testing: `widget_key_test123`

## 📁 Project Structure

```
mock-api/
├── mock-widget-api.js  # Main server file
├── test-api.js        # Test script
├── package.json       # Dependencies
├── README.md         # Full documentation
└── SETUP.md          # This file
```

## 🐛 Troubleshooting

**Port already in use?**

```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

**Dependencies issues?**

```bash
rm -rf node_modules package-lock.json
npm install
```

**Need to change port?**

```bash
PORT=3002 npm start
```
