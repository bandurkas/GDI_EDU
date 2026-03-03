#!/bin/bash
set -e

echo "Starting deployment process for GDI FutureWorks..."

echo "1. Running TypeScript Typecheck..."
npx tsc --noEmit

echo "2. Running Linter..."
npm run lint

echo "3. Building Production Bundle..."
npm run build

echo "✅ Build and checks successful!"
echo "If this was connected to a hosting provider (like Vercel or AWS Amplify), we would run the deploy command now."
# npx vercel --prod
