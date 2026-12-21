# GreenSort deployment settings

## Netlify (frontend)
- Base directory: `frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_URL=https://greensort.onrender.com`
- Deploy branch: `main`

The `frontend/_redirects` file keeps React Router routes working after refresh.

## Render (backend)
- Root directory: `backend` (if the service is configured to run from the backend folder)
- Build command: `npm install`
- Start command: `npm start`
- Required environment variables:
  - `MONGO_URI`: complete MongoDB Atlas URI
  - `JWT_SECRET`: long random secret
  - `GEMINI_API_KEY`: Gemini API key
  - `NODE_ENV=production`
  - `FRONTEND_URL=https://greensort10.netlify.app`

The backend waits for MongoDB before listening for requests.

## Important notes
- Never commit real `.env` files or API keys.
- Existing user accounts remain in MongoDB. Do not delete or recreate the database.
- New public registrations are always standard users; admin access must be granted securely in MongoDB by an authorized operator.
- The current upload middleware stores files on the Render filesystem. Render's filesystem is ephemeral unless a persistent disk is configured. For durable user uploads, configure object storage (for example Cloudinary or S3) before relying on uploaded images long-term.
- Admin pickup routes require an existing MongoDB user with `isAdmin: true`.
