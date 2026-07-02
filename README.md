```bash

# TaskFlow
A modern full-stack task management application built with React, Node.js, Express, and PostgreSQL.

Features:
✓ Create Tasks
✓ Edit Tasks
✓ Delete Tasks
✓ Mark Complete
✓ Responsive UI
✓ REST APIs
✓ Authentication (optional)
✓ Docker Support


# Backend Set Up
nest new backend
cd src; mkdir common, config, modules, types, utils
nest g resource modules/task # for creating a user module
# Database Set Up
bunx prisma migrate dev --name 1
bunx prisma migrate deploy 1
bunx prisma generate 

# Frontend Set Up
bun create vite@latest frontend -- --template react