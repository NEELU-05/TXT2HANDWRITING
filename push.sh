#!/bin/bash
cd "/c/Users/neelo/OneDrive/Desktop/CODE 2/website/AI TXT TO WRITING"

# Initialize git
git init

# Configure git
git config user.email "neelo@example.com"
git config user.name "Neelo"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Phase 1 MVP - AI Text to Handwriting Generator

- Complete handwriting generation engine with text parsing and layout
- 3 handwriting styles: Clean Print, Casual Script, Student Messy
- Real-time preview with 5 paper types and custom colors
- PNG export functionality
- Full React UI with Zustand state management
- Working on localhost:5173"

# Add remote
git remote add origin https://github.com/NEELU-05/TXT2HANDWRITING.git

# Push to main
git branch -M main
git push -u origin main
