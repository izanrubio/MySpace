#!/bin/bash
set -euo pipefail

echo "Setting up MySpace"
echo ""

if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18 or newer."
    exit 1
fi

echo "Node.js $(node -v) detected"

if ! command -v psql &> /dev/null; then
    echo "PostgreSQL was not detected. Make sure it is installed and running."
fi

echo ""
echo "Installing backend dependencies..."
cd backend
npm install

echo ""
echo "Installing frontend dependencies..."
cd ../frontend
npm install

echo ""
echo "Install complete."
echo ""
echo "Next steps:"
echo ""
echo "1. Create the database:"
echo "   createdb myspace_db"
echo ""
echo "2. Configure backend/.env:"
echo "   cd backend"
echo "   cp .env.example .env"
echo "   # Edit .env with your credentials and secrets"
echo ""
echo "3. Run Prisma migrations:"
echo "   cd backend"
echo "   npx prisma generate"
echo "   npx prisma migrate dev"
echo ""
echo "4. Start the backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "5. In another terminal, start the frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "Then open http://localhost:5173"
