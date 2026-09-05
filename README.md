### Setup project
``npm install``

paste your database url into a .env file like in .env.example

``npx prisma migrate dev``
``npx prisma generate``

### Start server

``npx tsx ./src/adapters/express.ts``

### Run test suit

`npm test`