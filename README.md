# JobSphere AI - Intelligent CV Analyzer & Job Matcher

JobSphere AI is an AI-powered application that parses and extracts structured data from candidate CVs (PDF/Text), computes job compatibility match scores, generates tailored search queries, and searches live job openings across major platforms (LinkedIn, Upwork, Google Jobs, Indeed) using Groq AI and Firecrawl.

---

## ✨ Features

- 📄 **Smart CV Extraction**: Upload PDF or paste raw text to extract candidate profiles, seniority, domains, and skills taxonomy.
- ⚡ **Ultra-fast AI Parsing**: Powered by Groq AI (`llama-3.3-70b-versatile`) with automatic fallback support.
- 🎯 **Top 20 Compatible Jobs Dashboard**: Real-time compatibility matching algorithm scoring match rate, missing skills, and hiring platforms.
- 🔍 **Live Search Integration**: Automatic Firecrawl API integration + 1-click targeted search links for LinkedIn, Upwork, Google, and Indeed.
- 📄 **Interactive Real-Time Preview**: Live CV sheet preview updating dynamically with custom skill tags and role modifications.

---

## 🚀 Quick Start

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)
- npm or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/job-finder-app.git
cd job-finder-app
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory (see `.env.example`):

```bash
cp .env.example .env
```

Add your API keys:

```env
# Groq AI API Key (Get at: https://console.groq.com/keys)
VITE_GROQ_API_KEY=your_groq_api_key_here

# Firecrawl API Key (Optional, get at: https://www.firecrawl.dev)
VITE_FIRECRAWL_API_KEY=your_firecrawl_api_key_here
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Production Build

To build the production-ready bundle:

```bash
npm run build
```

The optimized static files will be generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## 🚢 Deployment

### Deploy to GitHub Pages (Automated)
1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Add your secrets in **Settings > Secrets and variables > Actions**:
   - `VITE_GROQ_API_KEY`
   - `VITE_FIRECRAWL_API_KEY`
5. The included workflow (`.github/workflows/deploy.yml`) will automatically build and deploy the app.

### Deploy to Vercel / Netlify
1. Connect your GitHub repository to Vercel or Netlify.
2. Set Build Command to `npm run build` and Output Directory to `dist`.
3. Add `VITE_GROQ_API_KEY` and other environment variables in project settings.

---

## 🔒 Security

- **Never commit `.env` files**: All secrets and private API keys are ignored by `.gitignore`.
- Always configure production API keys as environment variables / GitHub repository secrets.

---

## 📄 License

MIT License.
