# Base image for Python backend
FROM python:3.11-slim as backend

# Set working directory for backend
WORKDIR /app/backend

# Install system dependencies
RUN apt-get update && apt-get install -y gcc g++ && rm -rf /var/lib/apt/lists/*

# Copy backend requirements if they exist, or just install manually
COPY backend/requirements.txt* ./
RUN if [ -f requirements.txt ]; then pip install --no-cache-dir -r requirements.txt; else pip install fastapi uvicorn groq python-dotenv pydantic sentence-transformers python-multipart pypdf; fi

# Copy backend source
COPY backend/ .

# Expose backend port
EXPOSE 8000

# Start backend server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
