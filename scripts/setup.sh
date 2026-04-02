#!/bin/bash
set -e

echo "🔍 Lost & Found Campus App — Setup"
echo "===================================="

# Backend setup
echo "📦 Installing backend dependencies..."
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env 2>/dev/null || true
cd ..

# Frontend setup
echo "🎨 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Start services:  docker-compose -f infrastructure/docker/docker-compose.yml up -d"
echo "  2. Run migrations:  cd backend && alembic upgrade head"
echo "  3. Start backend:   cd backend && uvicorn src.main:app --reload"
echo "  4. Start frontend:  cd frontend && npm run dev"
echo ""
echo "  Or just run:  ./scripts/start.sh"
