# Services Booking System

Simple application to book services by customers, admins can assign the providers and providers can accept or reject the assigned jobs and changes the status of the job after completing the work. Admin can intervention the life cycle of bookings they can assigns providers, change the status of bookings.

### Tech stack:

**Frontend**: React.js, Tailwindcss
**Backend**: Node.js, Express.js, Postgresql, node-pg-migrate

### Assumptions:

- Though this is an assignment but have took some time to think about real world scenarios and covered most of edge cases in in the workflow of booking system from all perspectives.

- customers can book and cancel the services, Admins can assign the available providers to full fill them and can update the life cycle of booking and also providers can accept or reject the job, then we can reassign the next available person from backend, but to keep the stuff simple as of now assuming that admin can re assign the provider but, the database schema design can support lot of automated workflows
- Assuming that system having real users and providers with auth but as of now haven't implemented auth due to time constraints. but, for testing there is seed data of customers, providers and bookings and view the bookings of particular customer and jobs of a particular provider from the defaults.

### Project Setup:

- clone the repo from the github
- to setup the backend run below commands make sure you are at root directory
- copy the contents of .env.example to .env file at backend
- create the database in the local postgres or neon etc.. and update the DATABASE_URL with your database name.

```
cd backend
npm i
npm run migrate:up
npm run dev
```

- backend will be running on port:3000
- to setup the frontend run below commands at root directory

```
cd frontend
npm i
npm run dev
```

open the frontend running url on browser to see the running application

## Thank you - Panindra Kumar
