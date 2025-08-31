# Mock Widget API

A simple Express server that provides mock API endpoints for widget chat functionality.

## Features

- Chat session initialization
- Message sending with mock AI responses
- Chat history retrieval
- Session management
- API key validation
- CORS enabled

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

The server will run on port 3001 by default (or the port specified in the `PORT` environment variable).

## API Endpoints

### Authentication

All endpoints require an API key in the `x-api-key` header that starts with `widget_key_`.

### 1. Initialize Chat Session

**POST** `/api/widget/initialize`

**Headers:**

```
x-api-key: widget_key_your_api_key_here
```

**Body:**

```json
{
  "chatbotId": "chatbot_123",
  "visitorId": "visitor_456",
  "visitorInfo": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "customData": {
    "source": "website",
    "page": "/contact"
  }
}
```

### 2. Send Message

**POST** `/api/widget/chat`

**Headers:**

```
x-api-key: widget_key_your_api_key_here
```

**Body:**

```json
{
  "sessionId": "widget_session_1234567890_abc123",
  "message": "Hello, I need help with my order",
  "messageType": "text",
  "attachments": []
}
```

### 3. Get Chat History

**GET** `/api/widget/chat/history?sessionId=widget_session_1234567890_abc123&limit=50`

**Headers:**

```
x-api-key: widget_key_your_api_key_here
```

### 4. End Session

**POST** `/api/widget/session/end`

**Headers:**

```
x-api-key: widget_key_your_api_key_here
```

**Body:**

```json
{
  "sessionId": "widget_session_1234567890_abc123",
  "reason": "user_closed"
}
```

## Example Usage

### Using curl

1. Initialize a session:

```bash
curl -X POST http://localhost:3001/api/widget/initialize \
  -H "Content-Type: application/json" \
  -H "x-api-key: widget_key_test123" \
  -d '{
    "chatbotId": "chatbot_123",
    "visitorInfo": {
      "name": "John Doe",
      "email": "john@example.com"
    }
  }'
```

2. Send a message:

```bash
curl -X POST http://localhost:3001/api/widget/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: widget_key_test123" \
  -d '{
    "sessionId": "YOUR_SESSION_ID",
    "message": "Hello, I need help"
  }'
```

## Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": {
    // Response data here
  }
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error Type",
  "details": "Detailed error message"
}
```

## Mock Data

The server uses in-memory storage (Map objects) to store sessions and messages. Data will be lost when the server restarts.

## License

MIT
