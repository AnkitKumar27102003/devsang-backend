
S02 EP03

- Created a repo
- initialize the repository
- node_modules, package.json, package-lock.json
- install express
- Creates a Server
- Listen to port 7777
- Write request handlers for /test , /hello
- install nodemon and update scripts inside    package.josn
- What are dependencies
- what is the use -g while npm install -g nodemon
- Diff between ^ and ~

- Initialize git
- .gitignore
- Create a remote repo on github
- Push all code to remote origin
- play with routes and route extensions 
- order and sequence
- Install Postman app and make a workspace/Collection > test api call
- Write logic to handle GET, POST, PATCH, DELETE API Calls and test them on postman
- Explore routing and use of ?, +, (), *, in the routes
- use of regex in routes /a/, /.*fly$/
- Reading the query params in the routes
- Reading the dynamic routes

- Multiple Route Handlers - Play with the code
- next()
- next function and errors along with the code
- app.use("/route", rh, [rh2 , rh3], rh4, rh5);
- what is middlewares and why do we need middlewares
- how expressjs basically handles the reqeusts behind the scene
- diff bw app.use vs app.all;
- write dummy middlewares for routes
- Error handling in middlewares or using try catch

- Create a database/cluster on mongodb official website (Mongodb Atlas)
- Install Mongoose library
- Connect your application to the database
- Call the connectDB function and connect to database before starting application on listen 7777
- Create a User Schema & User model
- Create a POST /signup API to add data to database 
- Push some documents using API calls from postman
- Error Handling

- Diff btw JSON vs Javascript object
- Add the express.json middleware in our app
- Make you API dynamic to receive data from the end user
- User.FindOne which data will return if mutiple present
- Get API user by email
- Get All the user from db
- Create an API Get user By id
- Create and API to delete user
- Create an API to Update 
- Explore mongoose doc
- What are options 
- Update with email id

- Explore schemaType options from the documentation
- add required, unique, lowercase, min, minLength, trim, 
- Add default
- create a custom validate function for gender 
- improve the DB Schema - PUT all appropriate and validations on each field
- add timestamps to the user schema 
- API level validation on patch request & signup post api
- install validator and explore validator

- validate data in signup API
- install bcrypt
- Create a passwordHash using bcrypt and save user password
- create login api 
- validate login and compare password

- Install cookie-parser
- just send a dummy cookie to user
- Create GET/profile API and check if you get the cookie back
- install jsonwebtoken
- In login API, after email and password validation, create a JWT token and send it to user id
- read the cookies inside your profile API and find the logged in USER
- UserAuth middleware 
- Add the userAuth middleware in profile API and a new sendConnectionRequest API
- Set the expiry of JWT token and cookies to 7 days
- Create userSchema method to getJWT()
- Create Userschema methods to comparepassword

- Explore tinder APIs
- Create a list all API you can think of in Dev Tinder
- Group multiple routes under repective routers
- Read documentation for express.Router
- Create routes folder for managing auth,profile, request routers
- create authRouter, profileRouter, requestRouter
- Import these routers in app.js

- Create POST /logout API
- Create PATCH /profile/edit
- Create PATCH /profile/password API => forgot password API
- Make you validate all data in every POST, PATCH apis

- Create Connnection Request Schema
- Send Connection Request API
- Proper validation of Data
- Think about ALL corner cases
- $or query $and query in mongoose - https://www.mongodb.com/docs/manual/reference/operator/query-logical/
- schema.pre("save") function
- Read more about indexes in MongoDB
- Why do we need index in DB?
- What is the advantages and disadvantage of creating?
- Read this arcticle about compond indexes - https://www.mongodb.com/docs/manual/core/indexes/index-types/index-compound/
- ALWAYS THINK ABOUT CORNER CASE

- Write code with proper validations for POST /request/review/:status/:requestId
- Thought process - POST vs GET
- Read about ref and populate https://mongoosejs.com/docs/populate.html
- Create GET /user/requests/received with all the checks
- GET /user/connections

- Logic for GET /feed API
- Explore the $nin , $and, $ne and other query operatorators
- Pagination
