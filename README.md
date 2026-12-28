

# An excalidraw like draw-application
    - lets to us to draw figures, diagrams, text and illutions in a collaborative environment.
    
## Stack : 
    - Nextjs frontend
    - express for http server
    - websocket for real time communication


## Setup: 
    - make sure pnpm is installed globally, will be using it as the package manager <done>
    - initialize a monorepo via turborepo <done>
        >> pnpm dlx create-turbo@latest <done>
    
    
    - delete the docs app in the app folder <done>
    - add two backend folder in the apps directory - http and ws backend <done>
    - initialize two empty node projects in both. <done>

    - add "@repo/typescript-config" as dependencies in both the server <done>
        >> "@repo/typescript-config" : "workspace:*"    (for pnpm, only * for npm) <done>
        - npm install
        - now add a file ts-config.json and extend it to follow the ts config from the base package, it derives all the default configurations from already existing one, instead for defining it separately <done>
            - add : 
                {
                "extends" : "@repo/typescript-config/base.json"
                } 
    - add build, start and dev scripts to both http and ws server <done>
    
    - initialize the express server <done>
        >> 1st pnpm add express @types/express
        - write the boilerplate and initialize an express instance and listen to port 8000


    - initialize the ws server <done>
        >> 1st pnpm add ws @types/ws
        - write the boilerplate and initialize an wss instance and listen to port 8001



- next steps: 
    - install dotenv to the root
    - configure path for dotenv in each of the project, to inject env from project's root, and not the local root
    - add a .env file the root directory

    - setup postgres, on aiven (neon failed connecting several times), get the connection string <done>
    - add a common db package  
    # prisma setup (latest version - 8) 
    - initialize prisma in the common db folder
        - prisma 8 have various major changes
        - setup commands and folder structure completely changed
            >> npx prisma@latest orm init --yes --target postgres --authoring psl --write-env 
                - adds prisma folder with:
                    - contract.prisma - for defining db models (earlier schema.prisma)
                    - db.ts - already initialized db client to talk to the database, (earliar db client needed to be initialized manually, by importing client from @prisma/client)
                    - contract.json - holds the model in generated form. When you run contract emit, your contract.prisma gets translated and the result is written here. db init and the migration commands read this file, not contract.prisma
                    - contract.d.ts  - holds the generated TypeScript types, provide autocomplete
            - add database url from aiven project, add it to .env in the backend-common folder by prisma
            - define models in the contract.prisma
            >> npx prisma contract emit 
                - to be run everytime contract.prisma changes
            >> npx prisma db init
                - to create the table to the database, the very 1st time
            
            - for further changes, these three to be run in order : 
                >> npx prisma contract emit
                >> npx prisma migration plan --name your_change_name
                >> npx prisma db migrate
    
        -  in the package.json of packages/backend-common
            - add: "exports": {
                        "./dbClient" : "./src/prisma/db.ts"
                    },
            - and make sure the package - name : "@repo/backend-common"
            - then add:
                >> "@repo/backend-common" : "workspace:*" as dependencies
        - finally a global pnpm install

    - also add the db connection string to the root .env
    - connect to db, before db operations.  
    - db.connect(url : process.env.DATABASE_URL);

    - At this point <done>
        >> we have:
            - common db package, to be shared across apps
            - have prisma setup
            - have remote db ready and connection string to the .env of the common package
            - have db models defined
            - tables created and changes migrated to the remote db
            - db client created by prisma, to let us talk to the db
            - export alias dbClient defined
            - added common package as the dependency to both the backends
            - db client ready to be used across app.

    - also:
    - add zod and define schemas for all register, login, and create room and chat endpoints <done>


- Now, 
    - complete basic routes in the http server
        - signup
        - signin
        - create-room
    - a middleware to authenticate each request, verify jwt token, and add userId to the request object

    - verify token in the ws server as well, before initiating connection, else close()


    

