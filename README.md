# Enterprise Cloud Service Catalog

**Name:** Suhas  
**Roll Number:** 2648061

## Project Description

A Node.js web application built using the Express framework that provides a cloud service catalog interface and two REST API endpoints.

## Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- JavaScript
- GitHub
- Vercel

## API Endpoints

| Endpoint | Description |
|---|---|
| / | Cloud Service Catalog landing page |
| /api/services | Returns cloud services in JSON format |
| /api/status | Returns system health metadata |

## Local Execution

1. Run `npm install`.
2. Run `npm start`.
3. Open http://localhost:8080 in a web browser.

## Port Configuration: Local vs Vercel

During local development, the Express application uses port 8080 when no environment port is defined. This allows developers to access the application through localhost and test its frontend and API endpoints. The expression process.env.PORT || 8080 prioritizes an environment variable whenever one is available. In conventional cloud hosting, the platform may dynamically assign a port for incoming requests. Vercel uses managed serverless infrastructure, where request routing and networking are handled automatically by the platform. Developers access the deployed application through a public HTTPS URL rather than specifying port 8080. This configuration improves portability between local development and managed cloud deployment environments.