#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Starting Todo Application...${NC}"

# Create network if not exists
docker network create todo-network 2>/dev/null || true

# Create volume for postgres data
docker volume create postgres_data 2>/dev/null || true

# Stop and remove existing containers
echo -e "${YELLOW}Cleaning up existing containers...${NC}"
docker stop todo-postgres todo-backend todo-frontend 2>/dev/null || true
docker rm todo-postgres todo-backend todo-frontend 2>/dev/null || true

# Build images
echo -e "${YELLOW}Building images...${NC}"
docker build -t todo-frontend .
docker build -t todo-backend ./backend-examples

# Start PostgreSQL
echo -e "${GREEN}Starting PostgreSQL...${NC}"
docker run -d \
  --name todo-postgres \
  --network todo-network \
  -e POSTGRES_DB=tododb \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -v postgres_data:/var/lib/postgresql/data \
  -p 5432:5432 \
  postgres:16-alpine

# Wait for PostgreSQL to be ready
echo -e "${YELLOW}Waiting for PostgreSQL to be ready...${NC}"
until docker exec todo-postgres pg_isready -U postgres > /dev/null 2>&1; do
  sleep 2
done
echo -e "${GREEN}PostgreSQL is ready!${NC}"

# Start Backend
echo -e "${GREEN}Starting Backend...${NC}"
docker run -d \
  --name todo-backend \
  --network todo-network \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://todo-postgres:5432/tododb \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=postgres \
  -e SPRING_JPA_HIBERNATE_DDL_AUTO=update \
  -e SPRING_PROFILES_ACTIVE=prod \
  -p 8080:8080 \
  todo-backend

# Wait for Backend to be ready
echo -e "${YELLOW}Waiting for Backend to be ready...${NC}"
sleep 10
until curl -s http://localhost:8080/actuator/health > /dev/null 2>&1; do
  sleep 3
done
echo -e "${GREEN}Backend is ready!${NC}"

# Start Frontend
echo -e "${GREEN}Starting Frontend...${NC}"
docker run -d \
  --name todo-frontend \
  --network todo-network \
  -p 80:80 \
  todo-frontend

echo -e "${GREEN}======================================${NC}"
echo -e "${GREEN}All services started successfully!${NC}"
echo -e "${GREEN}======================================${NC}"
echo -e "Frontend:  http://localhost"
echo -e "Backend:   http://localhost:8080"
echo -e "Database:  localhost:5432"
echo -e ""
echo -e "To stop all containers: ./stop-docker.sh"
