#!/bin/bash

echo ""
echo "  =========================================="
echo "    EduPath AI — Starting Server..."
echo "  =========================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "  ERROR: Node.js is not installed!"
    echo "  Install from: https://nodejs.org"
    echo "  Or run: brew install node  (Mac)"
    exit 1
fi

# Check .env
if [ ! -f ".env" ]; then
    echo "  ERROR: .env file not found!"
    echo "  Please create a .env file with your API key."
    echo "  See README.md for instructions."
    exit 1
fi

echo "  Starting server at http://localhost:3000"
echo "  Press Ctrl+C to stop."
echo ""

# Open browser after 2 seconds in background
(sleep 2 && open "http://localhost:3000" 2>/dev/null || xdg-open "http://localhost:3000" 2>/dev/null) &

node server.js
