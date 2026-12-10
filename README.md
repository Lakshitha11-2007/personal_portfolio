# Personal Portfolio Website (Full-Stack)

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Mongoose)

## Run locally

1. Install Node.js and MongoDB (or use a free MongoDB Atlas cluster).
2. Install packages:
   ```
   npm install
   ```
3. Create `.env` file (copy from `.env.example`):
   ```
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/portfolio
   ```
4. Add sample projects to the database (optional):
   ```
   npm run seed
   ```
5. Start server:
   ```
   npm start
   ```
6. Open http://localhost:3000

## API

| Method | Endpoint            | Description          |
|--------|---------------------|----------------------|
| GET    | /api/projects       | Get all projects     |
| POST   | /api/projects       | Add a project        |
| DELETE | /api/projects/:id   | Delete a project     |
| POST   | /api/contact        | Save contact message |

## Deploy (Render / Heroku)

1. Push the code to GitHub.
2. Create a free MongoDB Atlas cluster and copy the connection string.
3. On Render (or Heroku) create a new Web Service from your repo:
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variable: `MONGO_URI` = your Atlas connection string
4. Deploy and submit the live link.

## Customize

Replace "Your Name", about text, skills and project links in `public/index.html` and `seed.js`.
