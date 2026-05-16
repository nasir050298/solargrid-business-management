# SolarGrid CRM — Solar Energy Business Management System

SolarGrid CRM is a full-stack solar energy business management dashboard for solar product sales, dealer management, customer orders, installation tracking, warranty claims, technician scheduling, inventory, billing, and analytics.

## Features

- Role-based demo login
- Executive dashboard with KPIs
- Product and inventory management
- Customer and dealer management
- Orders and installation requests
- Warranty and service ticket tracking
- Technician schedule overview
- Solar quotation calculator
- Sales and revenue analytics
- Real-time demo notifications using Socket.IO

## Tech Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Realtime: Socket.IO
- Charts: Recharts
- Icons: Lucide React

## Demo Login

Admin:

```txt
Email: admin@solargrid.ai
Password: password123
```

Sales Manager:

```txt
Email: sales@solargrid.ai
Password: password123
```

Technician:

```txt
Email: tech@solargrid.ai
Password: password123
```

## Run Locally

```bash
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Future Implementations

The current version of SolarGrid CRM is a portfolio/demo system. In future versions, the following features can be added to make it more complete and production-ready:

- Database integration using MongoDB or PostgreSQL for persistent business data
- Secure authentication with password hashing, JWT refresh tokens, and role-based access control
- Separate dashboards for Admin, Sales Manager, Technician, Dealer, and Customer
- Product stock management with low-stock alerts and supplier tracking
- Dealer commission management and dealer performance reports
- Customer quotation approval workflow
- PDF invoice and quotation generation
- Online payment integration for customer orders
- Warranty registration with product serial number tracking
- Technician task assignment, progress updates, and service history
- Installation scheduling with calendar view
- Solar system sizing calculator based on customer load requirements
- Customer CRM with lead status, follow-up reminders, and sales pipeline tracking
- Cloud image upload for products, invoices, installation photos, and warranty documents
- Real-time order updates and notification system
- Advanced analytics for revenue, sales growth, top products, dealer performance, and service trends
- Export reports to PDF, Excel, or CSV
- Admin activity logs and audit trail
- Email and SMS notifications for orders, payments, service tickets, and warranty status
- Deployment support using Docker, Nginx, and cloud hosting platforms

## Security Notice

This is a portfolio/demo project. It uses in-memory demo data and simple authentication for demonstration only. For production, add a real database, password hashing, input validation, secure JWT authentication, role permissions, logging, and deployment security.
