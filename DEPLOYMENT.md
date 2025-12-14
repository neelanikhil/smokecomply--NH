# Firebase Deployment Guide

## Prerequisites
1. Install Firebase CLI globally:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

## Initial Setup

1. **Create Firebase Project** (if you haven't already):
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Enter project name (e.g., "smokecomply-nh")
   - Follow the setup wizard

2. **Initialize Firebase in your project** (if needed):
```bash
firebase init hosting
```
   - Select your Firebase project
   - Use "out" as your public directory
   - Configure as single-page app: Yes
   - Don't overwrite existing files

## Build and Deploy

### Option 1: Manual Deploy
```bash
# Build the static export
npm run build

# Deploy to Firebase
firebase deploy
```

### Option 2: Single Command
```bash
npm run deploy
```

## Deployment Steps

1. **Build the app**:
```bash
npm run build
```
This creates an optimized static export in the `out` folder.

2. **Deploy to Firebase**:
```bash
firebase deploy
```

3. **Access your site**:
Your app will be available at: `https://smokecomply-nh.web.app`
(or your custom domain if configured)

## Firebase Hosting Features

- **SSL Certificate**: Automatically provisioned
- **CDN**: Global content delivery network
- **Custom Domain**: Can be configured in Firebase Console
- **Rollback**: Previous deployments can be restored
- **Preview Channels**: Test before production

## Troubleshooting

If you encounter issues:

1. **Check Firebase project ID**:
```bash
firebase projects:list
```

2. **Update .firebaserc** if needed:
```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

3. **Clear build cache**:
```bash
Remove-Item -Recurse -Force .next, out
npm run build
```

## Important Notes

- The app is configured for static export (`output: 'export'`)
- Images are unoptimized (no Next.js Image Optimization)
- No server-side rendering (SSR) or API routes
- All routes are pre-rendered at build time
- The `out` folder contains your deployable site

## Viewing Deployment

After deployment:
```bash
firebase hosting:channel:list
```

View deployment history:
```bash
firebase hosting:releases:list
```

## Custom Domain Setup

1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow the DNS configuration steps
4. Wait for SSL certificate provisioning (usually 5-15 minutes)
