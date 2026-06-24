# Deployment Guide - Render

This guide will help you deploy the BFHL Backend and Frontend to Render.

## Prerequisites
- GitHub repository with your code (✅ Already done: https://github.com/067Karan/Bajaj-Test.git)
- Render account (free: https://render.com)

## Deployment Steps

### Option 1: Using Render Dashboard (Recommended for Beginners)

#### 1. Deploy Backend Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository: `067Karan/Bajaj-Test`
4. Fill in the following details:
   - **Name**: `bfhl-backend`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && node index.js`
   - **Plan**: Free

5. **Add Environment Variables** (Settings → Environment):
   ```
   PORT=5000
   FULL_NAME=john_doe
   DOB=17091999
   EMAIL_ID=john.doe@college.edu
   COLLEGE_ROLL_NUMBER=21CS1001
   ```

6. Click **Create Web Service**
7. Wait for deployment to complete (3-5 minutes)
8. Note the backend URL (e.g., `https://bfhl-backend.onrender.com`)

#### 2. Deploy Frontend Static Site

1. Click **New +** → **Static Site**
2. Connect the same GitHub repository
3. Fill in the following details:
   - **Name**: `bfhl-frontend`
   - **Build Command**: (leave empty or `npm install`)
   - **Publish directory**: `frontend`
4. Click **Create Static Site**
5. Wait for deployment to complete

#### 3. Update Frontend API URL

1. Go to the **Frontend Static Site** settings
2. Find your frontend URL (e.g., `https://bfhl-frontend.onrender.com`)
3. In your `frontend/index.html`, update the default API URL:
   - Find: `<input type="url" id="apiUrl" value="http://localhost:5000"`
   - Replace with: `<input type="url" id="apiUrl" value="https://bfhl-backend.onrender.com"`
4. Commit and push this change to GitHub
5. Render will auto-deploy the updated frontend

### Option 2: Using Infrastructure as Code (render.yaml)

**Note**: This approach requires Render's advanced plan or manual configuration.

1. The `render.yaml` file is already configured in your project
2. Push to GitHub and Render will auto-detect it
3. Deploy both services automatically

## Verification Steps

1. **Check Backend**:
   - Open: `https://bfhl-backend.onrender.com/`
   - Should show Express server running

2. **Check Frontend**:
   - Open: `https://bfhl-frontend.onrender.com`
   - Should load the BFHL interface

3. **Test API Connection**:
   - In the frontend, update API URL to: `https://bfhl-backend.onrender.com`
   - Enter test data: `["A->B", "A->C", "B->D"]`
   - Click "Process Relationships"
   - Should see results

## Troubleshooting

### Backend Not Starting
```
Check logs in Render Dashboard:
- Settings → Logs
- Look for error messages
- Ensure environment variables are set
```

### Frontend Not Loading
```
1. Clear browser cache
2. Check browser console for CORS errors
3. Verify backend URL in API input field
4. Check backend is running
```

### CORS Issues
```
The backend already has CORS enabled (cors package).
If issues persist:
1. Update backend/index.js to allow specific origins
2. Redeploy
```

### Cold Start Delays
```
Render's free tier sleeps inactive services.
- First request may take 50-100 seconds
- Service wakes up after 15 minutes of inactivity
- Consider upgrading to paid plan for always-on service
```

## Environment Variables Reference

- `PORT`: Server port (default: 5000)
- `FULL_NAME`: User full name (for user_id generation)
- `DOB`: Date of birth in DDMMYYYY format
- `EMAIL_ID`: Email address to return in API response
- `COLLEGE_ROLL_NUMBER`: College roll number

## Local Testing Before Deployment

```bash
# Install backend dependencies
cd backend
npm install

# Run backend
node index.js
# Backend runs on http://localhost:5000

# In another terminal, open frontend/index.html in browser
# Update API URL to: http://localhost:5000
```

## Next Steps

- Monitor logs in Render Dashboard
- Set up custom domain (if needed)
- Add SSL certificate (automatically provided by Render)
- Configure CI/CD auto-deployments (triggered on git push)

---

**Questions?** Check Render's documentation: https://render.com/docs
