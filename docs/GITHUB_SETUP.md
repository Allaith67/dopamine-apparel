# GitHub Setup Instructions

## Quick Start - Push to GitHub

Your project is ready to push to GitHub. Follow these steps:

### Option 1: Using GitHub CLI (Recommended)

```bash
# Navigate to project directory
cd dopamine-apparel-web

# Create a new private repository
gh repo create dopamine-apparel-web --private --source=. --remote=origin --push

# Or if repository already exists, update it
git remote set-url origin https://github.com/YOUR_USERNAME/dopamine-apparel-web.git
git push -u origin main
```

### Option 2: Manual Setup

1. **Create repository on GitHub**
   - Go to https://github.com/new
   - Repository name: `dopamine-apparel-web`
   - Description: "Professional e-commerce platform with minimalist design"
   - Choose "Private" for privacy
   - Click "Create repository"

2. **Push your code**
   ```bash
   cd dopamine-apparel-web
   git remote set-url origin https://github.com/YOUR_USERNAME/dopamine-apparel-web.git
   git push -u origin main
   ```

3. **Verify**
   - Visit https://github.com/YOUR_USERNAME/dopamine-apparel-web
   - Confirm all files are uploaded
   - Check that README.md is displayed

## Repository Structure on GitHub

```
dopamine-apparel-web/
├── client/              # React frontend
├── server/              # Express backend
├── drizzle/             # Database schema
├── shared/              # Shared types
├── storage/             # S3 helpers
├── package.json         # Dependencies
├── vite.config.ts       # Build config
├── tsconfig.json        # TypeScript config
├── README.md            # Project documentation
└── .gitignore           # Git ignore rules
```

## Important Files

- **README.md** - Complete project documentation
- **package.json** - All dependencies and scripts
- **drizzle/schema.ts** - Database schema
- **server/routers.ts** - API procedures
- **client/src/App.tsx** - Frontend routing

## Environment Variables

⚠️ **Never commit `.env` files to GitHub!**

The following variables are required for deployment:
- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Session signing key
- `OAUTH_SERVER_URL` - OAuth provider URL
- `VITE_OAUTH_PORTAL_URL` - OAuth portal URL

Add these in your deployment platform's environment settings.

## GitHub Actions (Optional)

You can add CI/CD workflows. Create `.github/workflows/test.yml`:

```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 22
      - run: npm install -g pnpm
      - run: pnpm install
      - run: pnpm test
      - run: pnpm check
```

## Cloning for Development

To clone and set up locally:

```bash
git clone https://github.com/YOUR_USERNAME/dopamine-apparel-web.git
cd dopamine-apparel-web
pnpm install
pnpm db:push
pnpm dev
```

## Deployment

### From GitHub to Production

1. **Clone repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/dopamine-apparel-web.git
   ```

2. **Install and build**
   ```bash
   pnpm install
   pnpm build
   ```

3. **Set environment variables** on your hosting platform

4. **Start server**
   ```bash
   NODE_ENV=production node dist/index.js
   ```

## Security Notes

✅ **Good Practices**
- Keep `.env` files local only
- Use GitHub Secrets for sensitive data
- Review code before merging
- Use private repository for proprietary code

❌ **Avoid**
- Committing API keys or tokens
- Pushing database credentials
- Including `node_modules/` in git
- Storing large files (use Git LFS if needed)

## Troubleshooting

### "fatal: invalid credentials"
- Ensure GitHub CLI is authenticated: `gh auth login`
- Or use HTTPS with personal access token

### "push declined due to repository rule violations"
- GitHub detected secrets in your code
- Remove sensitive data from commits
- Use `git filter-branch` or `BFG Repo-Cleaner` if needed

### Repository already exists
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/dopamine-apparel-web.git
git push -u origin main --force
```

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Set up environment variables
3. ✅ Deploy to production
4. ✅ Set up monitoring and logging
5. ✅ Configure CI/CD pipeline

---

**Happy coding! 🚀**
