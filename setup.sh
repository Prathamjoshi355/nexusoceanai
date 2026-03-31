#!/bin/bash
# Quick Setup Script for Nexus Ocean AI Homepage

echo "🌊 Nexus Ocean AI - Setup Script"
echo "================================="
echo ""

# Check Node.js version
echo "Checking Node.js version..."
node_version=$(node -v)
echo "Node.js version: $node_version"
echo ""

# Check npm version
echo "Checking npm version..."
npm_version=$(npm -v)
echo "npm version: $npm_version"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install
echo "✅ Dependencies installed"
echo ""

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
  echo "📝 Creating .env.local..."
  cp .env.example .env.local
  echo "✅ .env.local created (edit with your configuration)"
else
  echo "ℹ️  .env.local already exists"
fi
echo ""

# Summary
echo "================================="
echo "✅ Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env.local with your configuration"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "- README.md - Project overview and features"
echo "- CUSTOMIZATION.md - How to customize colors, content, etc"
echo "- DEPLOYMENT.md - How to deploy to production"
echo ""
echo "Happy coding! 🚀"
