

# An excalidraw like draw-application
    - lets to us to draw figures, diagrams, text and illutions in a collaborative environment.
    
## Stack : 
    - Nextjs frontend
    - express for http server
    - websocket for real time communication


## Setup: 
    - make sure pnpm is installed globally, will be using it as the package manager
    - initialize a monorepo via turborepo
        >> pnpm dlx create-turbo@latest
    
    
    - delete the docs app in the app folder
    - add two backend folder in the apps directory - http and ws backend
    - initialize two empty node projects in both.

    - add "@repo/typescript-config" as dependencies in both the server
        >> "@repo/typescript-config" : "workspace:*"    (for pnpm, only * for npm)
        - npm install
        - now add a file ts-config.json and extend it to follow the ts config from the base package, it derives all the default configurations from already existing one, instead for defining it separately
            - add : 
                {
                "extends" : "@repo/typescript-config/base.json"
                } 
    - add build, start and dev scripts to both http and ws server
    
    - initialize the express server
        >> 1st pnpm add express @types/express
        - write the boilerplate and initialize an express instance and listen to port 8000


    - initialize the ws server
        >> 1st pnpm add ws @types/ws
        - write the boilerplate and initialize an wss instance and listen to port 8001



    

