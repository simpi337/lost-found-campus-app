#!/bin/bash
echo "🚀 Starting Lost & Found Campus App..."

# Start DB services
docker-compose -f infrastructure/docker/docker-compose.yml up -d postgres redis

echo "⏳ Waiting for database..."
sleep 4

# Run migrations
cd backend
source venv/bin/activate 2>/dev/null || true
alembic upgrade head

# Start backend in background
uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!

cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ App is running!"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services"

trap "kill $BACKEND_PID $FRONTEND_PID; docker-compose -f ../infrastructure/docker/docker-compose.yml stop" SIGINT
wait
