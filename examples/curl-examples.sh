#!/bin/bash

# Mock Widget API - Curl Examples
# Run this script to test all API endpoints

API_BASE="http://localhost:3001"
API_KEY="widget_key_test123"

echo "🧪 Testing Mock Widget API with curl examples..."
echo "================================================"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to make API calls
make_request() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "\n${BLUE}$description${NC}"
    echo "----------------------------------------"
    
    if [ "$method" = "GET" ]; then
        response=$(curl -s -X GET "$API_BASE$endpoint" \
            -H "x-api-key: $API_KEY")
    else
        response=$(curl -s -X POST "$API_BASE$endpoint" \
            -H "Content-Type: application/json" \
            -H "x-api-key: $API_KEY" \
            -d "$data")
    fi
    
    echo "$response" | jq '.'
    
    # Extract sessionId if it exists
    if echo "$response" | jq -e '.data.sessionId' > /dev/null; then
        SESSION_ID=$(echo "$response" | jq -r '.data.sessionId')
        echo -e "${GREEN}Session ID: $SESSION_ID${NC}"
    fi
}

# 1. Initialize session
echo -e "\n${GREEN}1. Initializing chat session...${NC}"
make_request "POST" "/api/widget/initialize" \
    '{"chatbotId": "test_bot", "visitorInfo": {"name": "John Doe", "email": "john@example.com"}, "customData": {"source": "website"}}' \
    "Initialize Chat Session"

# Wait a moment
sleep 1

# 2. Send a message (if we have a session ID)
if [ ! -z "$SESSION_ID" ]; then
    echo -e "\n${GREEN}2. Sending a message...${NC}"
    make_request "POST" "/api/widget/chat" \
        "{\"sessionId\": \"$SESSION_ID\", \"message\": \"Hello, I need help with my order\", \"messageType\": \"text\"}" \
        "Send Message"
    
    sleep 1
    
    # 3. Get chat history
    echo -e "\n${GREEN}3. Getting chat history...${NC}"
    make_request "GET" "/api/widget/chat/history?sessionId=$SESSION_ID&limit=10" \
        "" \
        "Get Chat History"
    
    sleep 1
    
    # 4. End session
    echo -e "\n${GREEN}4. Ending session...${NC}"
    make_request "POST" "/api/widget/session/end" \
        "{\"sessionId\": \"$SESSION_ID\", \"reason\": \"test_completed\"}" \
        "End Session"
else
    echo -e "${RED}No session ID received. Skipping remaining tests.${NC}"
fi

echo -e "\n${GREEN}✅ All curl examples completed!${NC}"
echo -e "\n${BLUE}Note: Install jq for better JSON formatting:${NC}"
echo "  macOS: brew install jq"
echo "  Ubuntu: sudo apt-get install jq"
