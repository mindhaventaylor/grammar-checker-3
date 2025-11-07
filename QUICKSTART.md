# Quick Start Guide

## Get Your Grammar Checker Running in 5 Minutes

### Step 1: Navigate to the Project
```bash
cd /workspace/grammar-checker
```

### Step 2: Install Dependencies
```bash
npm install --legacy-peer-deps
```
*This installs all required packages (Next.js, React, Tailwind CSS, TypeScript)*

### Step 3: Start Development Server
```bash
npm run dev
```
*The app will start at http://localhost:3000*

### Step 4: Test the Application
1. Open http://localhost:3000 in your browser
2. You'll see the Grammar & Plagiarism Checker interface
3. Type or paste text into the large textarea
4. Watch the three tools analyze your text in real-time:
   - **AI Detection** (left card) - Shows AI probability
   - **Grammar Checker** (middle card) - Highlights errors
   - **Plagiarism Detector** (right card) - Finds matches

### Step 5: Deploy to Production

#### Option A: Vercel (Easiest - 2 minutes)
```bash
npm install -g vercel
vercel
```
Follow the prompts and get a live URL instantly!

#### Option B: Manual Build
```bash
npm run build
npm start
```
Your app runs on http://localhost:3000

## What to Test

### Test 1: AI Detection
**Paste this text:**
```
Furthermore, it is important to note that artificial intelligence has evolved significantly. Moreover, the technology facilitates numerous applications across various industries. Consequently, organizations are implementing AI-powered solutions to optimize their operations.
```
**Expected Result:** High AI probability (70-85%)

### Test 2: Grammar Checker
**Type this text:**
```
Your the best friend  I have. I recieve your help all the time. Their coming over their.
```
**Expected Result:** Multiple grammar issues detected:
- "Your" should be "You're"
- Double space after "friend"
- "recieve" should be "receive"
- "Their" should be "They're"
- "their" should be "there"

### Test 3: Plagiarism Detector
**Paste this text:**
```
Climate change poses significant challenges to agricultural productivity worldwide. Rising temperatures, altered precipitation patterns, and increased frequency of extreme weather events directly impact crop yields and food security.
```
**Expected Result:** Match detected (this text is in our mock database)

## Troubleshooting

### Problem: `npm install` fails
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Problem: Port 3000 already in use
**Solution:**
```bash
# Kill existing process
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Problem: Node version error
**Solution:**
```bash
# Check Node version
node --version

# Need Node 20+? Install:
nvm install 20
nvm use 20

# Or downgrade Next.js:
npm install next@14.2.18
```

## File Locations

- **Source Code**: `/workspace/grammar-checker/`
- **Main Page**: `app/page.tsx`
- **API Routes**: `app/api/*/route.ts`
- **Components**: `components/`
- **Mock Data**: `lib/mock-data/`
- **Documentation**: `README.md`, `DEPLOYMENT.md`, `PROJECT_SUMMARY.md`

## Customization Quick Tips

### Change Colors
Edit `app/globals.css` - look for Tailwind color classes like `bg-purple-600`, `text-blue-400`, etc.

### Add More Grammar Rules
Edit `lib/mock-data/grammar-rules.json` - add new rule objects with pattern, message, and suggestion.

### Adjust Analysis Speed
In each API route (`app/api/*/route.ts`), find:
```typescript
await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 300));
```
Change the numbers to adjust delay (currently 300-800ms).

### Modify Minimum Text Length
In each tool component (`components/tools/*.tsx`), find the useEffect condition:
```typescript
if (text.trim().length < 50) // Change this number
```

## Production Deployment Checklist

- [ ] `npm run build` completes without errors
- [ ] All three tools work correctly
- [ ] Responsive design tested on mobile
- [ ] No console errors in browser
- [ ] API routes return correct JSON
- [ ] Loading states display properly
- [ ] Error handling works

## Support

- **Full Documentation**: See `README.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **Project Overview**: See `PROJECT_SUMMARY.md`

---

**Ready to deploy?** Run `vercel` and you'll have a live URL in 2 minutes!
