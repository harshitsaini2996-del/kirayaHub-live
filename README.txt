KIRAYAHUB DEPLOYMENT PATCH

1. Extract this ZIP into the KirayaHub project root, the folder that contains both "backend" and "src".
2. Open VS Code terminal in that same folder.
3. Run:
   powershell -ExecutionPolicy Bypass -File .\apply-deploy-fix.ps1

The script updates backend/package.json and backend/server.js, creates src/api.js, and changes the frontend API calls from localhost to the VITE_API_URL setting. If VITE_API_URL is not set, local development continues to use http://localhost:5000.

It does NOT change .env, backend/.env, package-lock.json, or any MongoDB password.

After it runs, check the files changed with:
   git status --short

Then test backend locally from the backend folder:
   npm start

For Render, use:
   Root Directory: backend
   Build Command: npm install
   Start Command: npm start
   Environment Variables: MONGO_URI, JWT_SECRET

For Vercel, use:
   Root Directory: .
   Framework: Vite
   Build Command: npm run build
   Output Directory: dist
   Environment Variable: VITE_API_URL = your deployed Render backend URL (no trailing slash)

Do not upload .env files or share database passwords. MongoDB Atlas must allow connections from Render; configure its Network Access accordingly and use a database user limited to the kirayahub database.
