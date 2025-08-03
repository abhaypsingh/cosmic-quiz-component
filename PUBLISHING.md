# 📦 Publishing Cosmic Quiz Component to NPM

## Prerequisites

1. Create an npm account at https://www.npmjs.com/signup
2. Verify your email address
3. Install Node.js 16+ and npm 7+

## Publishing Steps

### 1. Login to NPM

```bash
npm login
```

Enter your username, password, and email when prompted.

### 2. Update Package Version

Update the version in `package.json` following semantic versioning:
- Patch release (bug fixes): `1.0.0` → `1.0.1`
- Minor release (new features): `1.0.0` → `1.1.0`
- Major release (breaking changes): `1.0.0` → `2.0.0`

### 3. Install Dependencies & Build

```bash
# Install dependencies
npm install

# Run tests (when available)
npm test

# Build the package
npm run build
```

### 4. Test Locally

Test your package locally before publishing:

```bash
# Create a tarball
npm pack

# In another project, install from the tarball
npm install /path/to/cosmic-quiz-component-1.0.0.tgz
```

### 5. Publish to NPM

For first-time publishing:
```bash
npm publish --access public
```

For updates:
```bash
npm publish
```

### 6. Verify Publication

1. Check your package at: https://www.npmjs.com/package/cosmic-quiz-component
2. Test installation in a new project:
   ```bash
   npm install cosmic-quiz-component
   ```

## 🏷️ Tagging Releases

Create a Git tag for each release:

```bash
git tag -a v1.0.0 -m "Initial release of Cosmic Quiz Component"
git push origin v1.0.0
```

## 📊 Post-Publishing

### Update Documentation
- Update the demo site
- Create a CodePen/CodeSandbox example
- Add to awesome-quiz-components list

### Marketing
- Tweet about the release
- Write a blog post
- Share on Reddit (r/javascript, r/webdev)
- Post on Dev.to or Medium

### Monitor
- Watch npm download statistics
- Respond to issues on GitHub
- Monitor for security vulnerabilities

## 🔄 Updating the Package

1. Make your changes
2. Update version: `npm version patch|minor|major`
3. Build: `npm run build`
4. Publish: `npm publish`
5. Push tags: `git push --tags`

## 🚨 Troubleshooting

### "Package name too similar to existing package"
- Choose a more unique name in package.json

### "You do not have permission to publish"
- Make sure you're logged in: `npm whoami`
- Check package name isn't taken
- For scoped packages: `npm publish --access public`

### "ERR! 403 Forbidden"
- Verify your email on npm
- Check if package name is reserved
- Ensure you have 2FA enabled if required

## 📈 Best Practices

1. **Always test before publishing**
2. **Include comprehensive documentation**
3. **Follow semantic versioning strictly**
4. **Keep bundle size small**
5. **Include TypeScript definitions**
6. **Add interactive examples**
7. **Respond to issues promptly**

## 🎉 Congratulations!

Once published, your revolutionary cosmic quiz component will be available to developers worldwide! They can install it with:

```bash
npm install cosmic-quiz-component
```

And start creating amazing circular quiz experiences! 🌌