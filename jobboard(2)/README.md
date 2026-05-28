# JobNest — Job Board Platform

A modern, professional job board platform built with React + Vite + Tailwind CSS.

## Features

- **Home Page** — Hero section with search, category browsing, featured jobs, top companies, and stats
- **Job Listings** — Filterable & sortable job list with sidebar filters (category, type, remote, salary)
- **Job Detail** — Full job description, responsibilities, requirements, benefits, apply button, similar jobs
- **Companies** — Browse and filter companies by industry
- **Post a Job** — Multi-step form for employers to post new listings
- **Saved Jobs** — Bookmark jobs and view them later (persisted in localStorage)

## Tech Stack

- **React 18** — UI library
- **React Router v6** — Client-side routing
- **Tailwind CSS v3** — Utility-first styling
- **Lucide React** — Icon library
- **Vite** — Fast dev server and bundler

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
jobboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky navigation with mobile menu
│   │   ├── Footer.jsx        # Site footer with links
│   │   ├── JobCard.jsx       # Reusable job listing card
│   │   └── SearchBar.jsx     # Keyword + location search
│   ├── data/
│   │   └── jobs.js           # Mock data (12 jobs, 12 companies, categories, stats)
│   ├── pages/
│   │   ├── Home.jsx          # Landing page
│   │   ├── Jobs.jsx          # Job listings with filters
│   │   ├── JobDetail.jsx     # Single job view
│   │   ├── Companies.jsx     # Company directory
│   │   ├── PostJob.jsx       # Multi-step job posting form
│   │   └── SavedJobs.jsx     # Bookmarked jobs
│   ├── App.jsx               # Root component + routes
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Pages & Routes

| Route          | Page        | Description                              |
|----------------|-------------|------------------------------------------|
| `/`            | Home        | Landing page with hero and job previews  |
| `/jobs`        | Jobs        | All jobs with search + filter sidebar    |
| `/jobs/:id`    | Job Detail  | Full details, apply, similar jobs        |
| `/companies`   | Companies   | Company grid with industry filter        |
| `/post-job`    | Post a Job  | 3-step employer form                     |
| `/saved`       | Saved Jobs  | Bookmarked jobs (localStorage)           |
