# FreelanceX
SkillBridge is an online freelancing marketplace platform that connects freelancers with customers who are looking for professional services. Freelancers can create profiles, showcase their skills, list their services, and receive work opportunities. Created MERN Stack.


Freelancing Platform:
users can upload tasks / projects
Freelancers can complete them.


routes --> All the routes(e.g: authRoutes, userRoutes,projectRoutes, paymentRoutes)
controllers --> Function that will handle the request and send the response
models --> All database models and schema
config --> All connection related code (usually connecting to other services, db, ai)
utils --> All the utility function are there
.env --> Contains all the important values (like api keys, passwords etc)
.env-example --> contains same keys as .env but not the actual value (used by other users as refrence )


Backend Dependencies:
express --> Creating server
mongoose -->Interacting with mongodb
cors --> Allowing different frontend to access our backend 
nodemon (dev dev) --> Auto restarting server
dotenv --> For accessing varaibles defined in .env files
