<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

Backend system for an oil servicing provider built with [NestJS](https://github.com/nestjs/nest). This application manages jobs, inventory, tools, clients, locations, and user authentication with features like QR code generation for job manifests, email notifications, and comprehensive logging.

### Tech Stack

- **Framework**: NestJS (Node.js/TypeScript)
- **Database**: PostgreSQL with TypeORM
- **Cache/Queue**: Redis with BullMQ
- **Authentication**: JWT with Passport
- **Email**: Nodemailer
- **Logging**: Winston + Morgan
- **API Documentation**: Swagger/OpenAPI
- **QR Codes**: qrcode library

### Key Features

- 🔐 JWT Authentication & Authorization
- 👥 User Management with Role-Based Access Control
- 📋 Job Management with Status Tracking
- 📦 Inventory & Tool Management
- 🏢 Client & Location Management
- 📱 QR Code Generation for Job Manifests
- 📧 Email Notifications via Queue System
- 📊 Comprehensive Logging & Monitoring
- 🔄 Pagination for All List Endpoints
- 📚 Auto-generated API Documentation (Swagger)

## Project Structure

This project is organized into separate backend and frontend folders:

```
oil-service-rental/
├── backend/          # NestJS backend application
│   ├── src/         # Source code
│   ├── test/        # Tests
│   ├── docs/        # Documentation
│   └── ...          # Config files
└── frontend/        # Frontend application (to be added)
```

## Project setup

```bash
# Navigate to backend directory
$ cd backend

# Install dependencies
$ npm install
```

## Environment Configuration

1. Copy the example environment file:
```bash
$ cd backend
$ cp .env.example .env
```

2. Update the `.env` file with your configuration:
   - Database credentials (PostgreSQL)
   - Redis connection details
   - JWT secret
   - SMTP settings for email
   - **APP_URL** for QR code generation (see below)

### Setting up ngrok for QR Code Testing

To test QR codes on mobile devices during development, use ngrok:

```bash
# Install ngrok (already done if you followed setup)
$ brew install ngrok

# Navigate to backend and start your backend
$ cd backend
$ npm run start:dev

# In a new terminal, start ngrok
$ ngrok http 3000

# Copy the ngrok URL (e.g., https://abc123.ngrok.io)
# Update your backend/.env file:
APP_URL=https://abc123.ngrok.io

# Restart your backend to apply changes
```

📖 **For detailed ngrok setup instructions**, see [docs/NGROK_QUICKSTART.md](./backend/docs/NGROK_QUICKSTART.md)



## Compile and run the project

```bash
# Navigate to backend directory
$ cd backend

# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# Navigate to backend directory
$ cd backend

# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## API Documentation

Once the application is running, visit the Swagger UI for interactive API documentation:

```
http://localhost:3000/api
```

Or with ngrok:
```
https://your-ngrok-url.ngrok.io/api
```


## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
