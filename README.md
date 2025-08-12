# constructiontechapp

## Getting Started
Instructions for setting up and running the project locally.

### Installation

## Install Node.js Dependencies
To set up the project, you need to first create a package.json file to manage your project's dependencies and then install the required packages.

### npm init -y
This command initializes a new Node.js project and creates a default package.json file. The -y flag answers "yes" to all prompts, creating the file with default settings.

#### npm install express mysql2 dotenv
This command installs three essential packages:

express: A web framework for Node.js, used to build the API.

mysql2: A fast and reliable MySQL client for Node.js, used to connect to and interact with the database.

dotenv: A module that loads environment variables from a .env file into process.env.

#### npm install node-modules
This command is incorrect and not needed. The node_modules folder is automatically created and populated when you run npm install.

### Running the Application
Start the Server
This command starts the Node.js server, which will run the API.

#### node server.js
This command executes the server.js file, which contains the main logic for your Express application and starts the server on the specified port.

The app will run in development mode. You can view the application by accessing http://localhost:5000 in your browser.