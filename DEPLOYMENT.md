# Deployment Guide for Grammar & Plagiarism Checker

## Prerequisites
- Node.js 20.9.0 or later
- npm, pnpm, or yarn package manager
- Git (for version control)

## Quick Start

### Option 1: Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Navigate to project directory:
```bash
cd grammar-checker
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
- Set up and deploy? Yes
- Which scope? Select your account
- Link to existing project? No
- What's your project's name? grammar-checker
- In which directory is your code located? ./
- Want to override the settings? No

5. Your app will be deployed and you'll receive a URL!

### Option 2: Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm install
npm run build
```

3. Deploy:
```bash
netlify deploy --prod
```

4. Follow the prompts and your site will be live!

### Option 3: Deploy to Railway

1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your repository
5. Railway will automatically detect Next.js and deploy

### Option 4: Deploy with Docker

1. Build the Docker image:
```bash
docker build -t grammar-checker .
```

2. Run the container:
```bash
docker run -p 3000:3000 grammar-checker
```

3. Access at http://localhost:3000

### Option 5: Manual Server Deployment

1. On your server, clone the repository
2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Build the application:
```bash
npm run build
```

4. Start the production server:
```bash
npm start
```

Or use PM2 for process management:
```bash
npm install -g pm2
pm2 start npm --name "grammar-checker" -- start
pm2 save
pm2 startup
```

## Environment Variables

No environment variables are required for the basic functionality. All APIs use mock data.

## Build Troubleshooting

### Node Version Error
If you see "Node.js version >=20.9.0 is required":

**Solution 1**: Upgrade Node.js
```bash
# Using nvm
nvm install 20
nvm use 20
```

**Solution 2**: Downgrade Next.js
```bash
npm install next@14.2.18
```

### Build Fails
```bash
# Clear everything and start fresh
rm -rf node_modules .next package-lock.json
npm install --legacy-peer-deps
npm run build
```

### Module Not Found Errors
```bash
# Reinstall dependencies
npm install --force
```

## Production Checklist

- [ ] Build completes successfully
- [ ] All API routes respond correctly
- [ ] Text analysis works for all three tools
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Loading states display correctly
- [ ] Error messages appear when needed
- [ ] No console errors in browser
- [ ] Page loads in under 3 seconds

## Performance Optimization

### For Production

1. Enable compression in your server
2. Use a CDN for static assets
3. Enable caching headers
4. Consider using Next.js Image optimization

### Next.js Config (next.config.ts)
```typescript
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
```

## Monitoring

After deployment, monitor:
- Response times for API routes
- Error rates
- User engagement metrics
- Browser compatibility

## Support

For deployment issues:
1. Check the build logs
2. Verify Node.js version
3. Ensure all dependencies installed
4. Check for port conflicts
5. Review server logs

## Scaling

For high traffic:
- Use Vercel's Edge Network (automatic with Vercel deployment)
- Implement Redis caching for API responses
- Use a load balancer for multiple instances
- Consider serverless deployment (API Routes work great serverless)

## Security

- No sensitive data is stored (all mock data)
- API routes have basic validation
- Consider adding rate limiting for production
- Use HTTPS in production (automatic with Vercel/Netlify)

---

**Need help?** Check the main README.md for more information.
