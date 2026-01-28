#!/bin/bash

# Colors for output
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${RED}Stopping Todo Application...${NC}"

docker stop todo-frontend todo-backend todo-postgres 2>/dev/null || true
docker rm todo-frontend todo-backend todo-postgres 2>/dev/null || true

echo -e "${RED}All containers stopped and removed.${NC}"
