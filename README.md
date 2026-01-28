# Task Flow - Full Stack TODO Application

## Architecture

**Frontend**: React + TypeScript + Vite + Tailwind CSS  
**Backend**: Java Spring Boot + PostgreSQL  
**Infrastructure**: Docker + GitLab CI/CD

## Local Development

```bash
git clone <YOUR_GIT_URL>
cd task-flow-epita

# Start all services
docker-compose up -d

# Access:
# Frontend: http://localhost:80
# Backend API: http://localhost:8080
# Database: localhost:5432
```

## CI/CD Pipeline

### Stages

1. **Build**
   - `build_frontend`: Builds React app Docker image
   - `build_backend`: Builds Spring Boot app Docker image

2. **Test**
   - `test_backend`: Runs Maven tests

3. **Deploy**
   - `deploy_production`: Deploys to production server (manual trigger)

### Required GitLab CI/CD Variables

**Settings → CI/CD → Variables**

| Variable | Type | Value |
|----------|------|-------|
| `DOCKER_PASSWORD` | Masked | Docker Hub access token |
| `SSH_PRIVATE_KEY` | File | Base64-encoded SSH private key |

### Setup Instructions

#### 1. Docker Hub
```bash
# Create access token at hub.docker.com
# Add to GitLab: DOCKER_PASSWORD
```

#### 2. SSH Key for Deployment
```bash
# Generate key
ssh-keygen -t rsa -b 4096 -f deploy_key

# Encode for GitLab
base64 -w 0 deploy_key > deploy_key.b64

# Add deploy_key.b64 content to GitLab: SSH_PRIVATE_KEY
# Add deploy_key.pub to server: ~/.ssh/authorized_keys
```

#### 3. Server Setup
```bash
# Install Docker on deployment server
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER

# Create volume
docker volume create postgres_data
```

### Pipeline Triggers

- **Automatic**: Push to `main` or `develop` → Build + Test
- **Manual**: Production deployment (requires approval)

### Production URLs

- Frontend: `http://<IP_SERVER>`
- Backend API: `http://<IP_SERVER>:8080`

## Technology Stack

**Frontend**: React, TypeScript, Vite, shadcn-ui, Tailwind CSS  
**Backend**: Spring Boot, Maven, PostgreSQL  
**DevOps**: Docker, GitLab CI, Nginx
