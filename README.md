Welcome to your project
Project info
URL: https://lovable.dev/projects/b3179519-10a6-466c-84b4-26ee2bf845bf

Note: if you’d like, I can replace this link with your real project URL or leave it generic.

How can I edit this code?
You can edit the application in several ways.

Editing on the project management platform (placeholder)

Visit the project page and start editing.

Changes will be committed automatically to the corresponding repository.

Use your preferred IDE

If you prefer to work locally with your own IDE, you can clone this repository and push changes. Pushed changes will also be reflected on the platform.

The only requirement is having Node.js and npm installed — install with nvm

Follow these steps:

sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the dependencies.
npm i

# Step 4: Start the development server with hot-reload and instant preview.
npm run dev
Edit a file directly on GitHub

Navigate to the desired file.
Click the "Edit" button (pencil icon) at the top right of the file view.
Make your changes and commit.
Using GitHub Codespaces

Go to the repository's main page.
Click the "Code" button (green button) in the top-right corner.
Select the "Codespaces" tab.
Click "New codespace" to open a new Codespace environment.
Edit files directly in Codespace and commit and push when you’re done.
What technologies are used in this project?
This project is built with:

Vite
TypeScript
React
shadcn-ui
Tailwind CSS
How to deploy this project?
Follow the usual deployment workflow for your platform or hosting service. If you’d like, I can tailor the deployment instructions to your environment.

Can I connect a custom domain to my project?
Yes, you can.

To connect a domain, go to Project Settings and click Connect Domain (or the equivalent option in your platform).

Read more here: Custom Domain Guide

Dark theme (cinematic) enabled by default
This project ships with a cinematic dark theme enabled by default. The index.html adds the dark class to the <html> element so the app opens in dark mode. If you’d like to toggle the theme in the browser, you can run:

js
// set light mode
localStorage.setItem('theme','light'); document.documentElement.classList.remove('dark');

// set dark mode
localStorage.setItem('theme','dark'); document.documentElement.classList.add('dark');
