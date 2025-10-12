# Marketmeet Platform-Backend_Team

## Overview

Marketmeet is a market place where skills meet visibility. It connects freelancers, creators, and service providers with people who need their services, helping both sides grow. It's simple, impactful, and built from the ground up by us



### Core modules

| Module | Description | 
|-----------|-----------|
| Auth & Users | Handle registration, login, and profile management for creators and hires|
| Talent Post and Portfolio| Creators upload works, images, bios, etc|
| Search & Discovery | Users serach and filter creators by categories or location|
| Hire & Contact system| Allows clients to hire ir chat crrators |
|Reviews & Ratings | Enables feedback and ratings after a hire |
| Notification & Activities| Tracks amd alerts  users of updates |
| Admin Dashboard | Manages users, reports, and analytics |

### Team Roles

#### Team Lead 
- Set up project structure, server and prisma connection
- Define API  standards and folder structure
- Handle Authentication
- Review teammates pull request and manages deployment
- Integrate Cloudinary for media uploads

  #### Member 1 - Talent Post Module
  - Build CRUD endpoints for talents
  - Integrate Cloudinary for image uploads
  - Add filtering by category, or location
 
#### Member 2 - Search and Discovery
- Build search amd filter endpoints
- Implementation of pagination amd sorting
- Optimize query performance and caching

#### Member 3 - Hire and Messaging 
- Create endpoints for hiring and user messaging
- Store hire history amd chats history within the built in chat system
- Implement Web socket for real time chat

#### Member 4 - Reviews & Admin
- Build review and rating endpoints
- Develop admin routes for verifying posts and managing reports
-  Add analytics for top users and active categories

#### Member 5 - Notifications & Analysis 
- Create a notification system for hires, messages, and updates
- Develop analytics endpoints for the admin dashboard
- Handle user activity,. logging and monitoring

### Stacks 
- Server : express.js
- Database: Postgre + Prisma orm
- Authentication: Auth.js
- File storage: Cloudinary
- Serach: meilisearch
- Data caching: Redis
- Web worker: BullMQ

### Repo Structure 
- main -- production ready code only
- dev -- integration/ staging
- Feature -- individual features
    - feature/admin
    - feature/hire_and_messaging
    - feature/talent_route
 - Fix -- for bug fixes
