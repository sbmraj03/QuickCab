## Setting Up a Basic Server
- initialize a project using `npm init -y` and install express, dotenv, cors  
- create `app.js` → this file will use express to create routes, middlewares etc.  
- create `server.js` → this file will start the server and import `app.js`  
- install dotenv to load sensitive info from `.env`  
- use cors to define which domains backend will accept requests from  
- in `package.json`, `"main"` tells the entry point of the project, if you want to run from `server.js` then set `"main": "server.js"`

## What does `require('dotenv').config()` mean?

- `require('dotenv')` → loads the dotenv package  
  - dotenv is a library that reads environment variables from a file named `.env`  

- `.config()` → runs the config method of dotenv  
  - looks for a `.env` file in the project root  
  - loads all key–value pairs from `.env` into `process.env`

## Using Nodemon in Your Project
- install nodemon as a dev dependency: `npm install --save-dev nodemon`  
- in `package.json` add a script: `"dev": "nodemon server.js"`  
- run the server in development mode: `npm run dev`  
- the server will automatically restart whenever you make changes

## Middleware
- `app.use(express.json())` → built-in middleware that **parses incoming JSON data**  
  - When a client sends a POST/PUT request with JSON, this middleware converts it into a JavaScript object  
  - You can access the data using `req.body` in your route handlers


