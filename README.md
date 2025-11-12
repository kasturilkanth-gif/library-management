# library-management
# 1. Create a Vite + React + TypeScript app
npm create vite@latest library-management -- --template react-ts
cd library-management

# 2. Install dependencies
npm install react-router-dom uuid
npm install -D tailwindcss postcss autoprefixer

# 3. Setup Tailwind
npx tailwindcss init -p
