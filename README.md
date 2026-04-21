# DevOps Deployment Portal - B.Tech Major Project

A professional, production-grade DevOps management portal for monitoring Kubernetes clusters and Docker containers. This application provides real-time cluster monitoring, deployment management, container health tracking, and live build logs through an elegant dark-themed dashboard.

## Features

### Dashboard
- Real-time cluster metrics and health monitoring
- Pod status overview (Running, Pending, Failed)
- Visual charts for pod distribution and resource utilization
- Live status indicators

### Deploy Section
- Deploy applications directly from GitHub URLs
- Branch selection and deployment history tracking
- Deployment status monitoring (Pending, Building, Deployed, Failed)
- Container management interface

### Monitoring Tab
- Container health monitoring with resource metrics
- CPU and memory utilization charts
- Uptime tracking per container
- System resource overview

### Terminal View
- Live build logs and deployment output
- Real-time log streaming
- Build status indicators
- Log export and clearing capabilities

## Tech Stack

### Frontend
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe code
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Professional data visualization
- **Lucide Icons**: Beautiful, consistent icons
- **Vite**: Fast development and build tool

### Backend & Database
- **MongoDB**: NoSQL database for deployments and configurations
- **Redis**: In-memory caching and real-time data
- **Node.js**: Backend runtime

### DevOps
- **Docker**: Multi-stage containerization
- **Docker Compose**: Local orchestration with MongoDB and Redis
- **Kubernetes**: Production deployment
- **Nginx**: Reverse proxy and static file serving

## Prerequisites

- Node.js 20+ and npm
- Docker and Docker Compose (for local development)
- Kubernetes cluster (Minikube, Docker Desktop, or cloud provider)
- kubectl CLI tool
- Git

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
npm run preview
```

## Docker Deployment

### Build Docker Image

```bash
docker build -t devops-portal:latest .
```

### Run with Docker

```bash
docker run -d \
  -p 3000:80 \
  --name devops-portal \
  devops-portal:latest
```

Access at `http://localhost:3000`

### Run with Docker Compose (Recommended)

```bash
docker-compose up -d
```

This will start:
- **Portal**: DevOps application on port 3000
- **MongoDB**: Database on port 27017
- **Redis**: Cache on port 6379

View logs:
```bash
docker-compose logs -f
```

Stop services:
```bash
docker-compose down
```

## Kubernetes Deployment

### Step 1: Prepare Your Kubernetes Cluster

**For Minikube:**
```bash
minikube start --cpus=4 --memory=4096
eval $(minikube docker-env)
```

**For Docker Desktop:**
Enable Kubernetes in Docker Desktop settings.

### Step 2: Build Docker Image

```bash
docker build -t devops-portal:latest .
```

For Minikube, the image is automatically available in the local Docker environment. For other clusters, push to a registry:
```bash
docker tag devops-portal:latest your-registry/devops-portal:latest
docker push your-registry/devops-portal:latest
```

### Step 3: Update Configuration

Edit `k8s/configmap.yaml` with your environment settings:
```yaml
data:
  MONGO_URL: "mongodb://admin:password@mongodb-service:27017/devops_portal"
  REDIS_URL: "redis://:password@redis-service:6379"
```

### Step 4: Deploy to Kubernetes

Apply manifests in order:
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

### Step 5: Verify Deployment

Check deployment status:
```bash
kubectl get deployments
kubectl get pods
kubectl get svc
```

View pod logs:
```bash
kubectl logs -f deployment/devops-portal-deployment
```

### Step 6: Access the Application

**For Minikube:**
```bash
minikube service devops-portal-service
```

**For Docker Desktop:**
```bash
kubectl port-forward svc/devops-portal-service 3000:80
```
Then access at `http://localhost:3000`

**For Cloud Providers (LoadBalancer):**
```bash
kubectl get svc devops-portal-service
```
Use the external IP provided.

## Kubernetes Management Commands

### Scaling

Scale to specific replicas:
```bash
kubectl scale deployment devops-portal-deployment --replicas=5
```

### Rolling Updates

Update deployment after rebuilding image:
```bash
kubectl set image deployment/devops-portal-deployment \
  devops-portal=devops-portal:v2 \
  --record
```

Check rollout status:
```bash
kubectl rollout status deployment/devops-portal-deployment
```

Rollback if needed:
```bash
kubectl rollout undo deployment/devops-portal-deployment
```

### View Autoscaler Status

```bash
kubectl get hpa
kubectl describe hpa devops-portal-hpa
```

### Delete Deployment

```bash
kubectl delete -f k8s/
```

## Project Structure

```
devops-portal/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx       # Cluster monitoring & metrics
│   │   ├── DeploySection.tsx   # GitHub deployment interface
│   │   ├── Monitoring.tsx      # Container health monitoring
│   │   └── Terminal.tsx        # Live build logs
│   ├── App.tsx                 # Main application
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── k8s/
│   ├── configmap.yaml          # Configuration & secrets
│   ├── deployment.yaml         # Deployment & HPA
│   ├── service.yaml            # Service definitions
│   └── ingress.yaml            # Ingress routing
├── Dockerfile                  # Multi-stage production build
├── docker-compose.yml          # Local development stack
└── README.md                   # This file
```

## Deployment Architecture

### Local Development (Docker Compose)
```
┌─────────────────┐
│   Docker Host   │
├─────────────────┤
│  DevOps Portal  │ ◄─── localhost:3000
│  MongoDB        │ ◄─── localhost:27017
│  Redis          │ ◄─── localhost:6379
└─────────────────┘
```

### Production (Kubernetes)
```
┌──────────────────────────────────────────┐
│        Kubernetes Cluster                │
├──────────────────────────────────────────┤
│  Ingress/LoadBalancer ◄─── External     │
│          ▼                                │
│  ┌─────────────────────────────┐        │
│  │  devops-portal-service      │        │
│  └─────────────────────────────┘        │
│          ▼                                │
│  ┌─────────────────────────────┐        │
│  │  HPA (3-10 replicas)        │        │
│  │  ┌─────────────────┐        │        │
│  │  │  Pod 1          │        │        │
│  │  │  Pod 2          │        │        │
│  │  │  Pod 3          │        │        │
│  │  └─────────────────┘        │        │
│  └─────────────────────────────┘        │
│          ▼                                │
│  ┌─────────────────────────────┐        │
│  │  MongoDB ◄── Persistent Vol │        │
│  │  Redis ◄── Persistent Vol   │        │
│  └─────────────────────────────┘        │
└──────────────────────────────────────────┘
```

## Configuration Files

### docker-compose.yml
- Multi-service orchestration
- MongoDB with authentication
- Redis with persistence
- Health checks for all services
- Volume management

### Dockerfile (Multi-stage)
- **Stage 1**: Frontend build with Node.js
- **Stage 2**: Production runtime with Nginx
- Health checks
- Security optimizations

### Kubernetes Manifests

**deployment.yaml**
- 3 replicas (configurable)
- Rolling update strategy
- Resource requests/limits
- Liveness & readiness probes
- HPA with auto-scaling (3-10 replicas)

**service.yaml**
- LoadBalancer service for external access
- ClusterIP service for internal communication
- Session affinity configured

**configmap.yaml**
- Environment variables
- MongoDB and Redis URLs
- Nginx configuration

**ingress.yaml**
- Domain-based routing
- SSL/TLS support (with cert-manager)
- Rate limiting
- Network policies

## Performance Optimization

- **Gzip compression** enabled for faster transfers
- **Static asset caching** with long expiration
- **Pod anti-affinity** to spread across nodes
- **Resource limits** to prevent resource hogging
- **Horizontal autoscaling** based on CPU/Memory

## Security Features

- **Network policies** for pod-to-pod communication
- **RBAC-ready** configuration
- **Security headers** in Nginx (X-Frame-Options, CSP, etc.)
- **Non-root containers** in production
- **Read-only root filesystem** where applicable
- **Resource quotas** to prevent resource exhaustion

## Troubleshooting

### Docker Issues

**Port already in use:**
```bash
docker-compose down
# Or specify different port
docker run -p 8000:80 devops-portal:latest
```

**Connection refused:**
```bash
docker logs devops-portal
docker-compose logs
```

### Kubernetes Issues

**Pods stuck in CrashLoopBackOff:**
```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name> --previous
```

**Service not accessible:**
```bash
kubectl get svc
kubectl describe svc devops-portal-service
kubectl port-forward svc/devops-portal-service 3000:80
```

**Image pull errors:**
```bash
# For Minikube
eval $(minikube docker-env)
docker build -t devops-portal:latest .

# For other registries
docker tag devops-portal:latest registry/devops-portal:latest
docker push registry/devops-portal:latest
```

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
```

## Production Checklist

- [ ] Update database connection strings in `k8s/configmap.yaml`
- [ ] Configure MongoDB with persistent volumes
- [ ] Set up SSL/TLS certificates
- [ ] Configure domain in ingress
- [ ] Set resource limits based on cluster capacity
- [ ] Configure monitoring and logging
- [ ] Set up automated backups for MongoDB
- [ ] Configure RBAC policies
- [ ] Test disaster recovery procedures

## License

MIT

## Support

For issues and questions related to this project, please refer to the project documentation or contact the development team.
