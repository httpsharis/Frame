<div align="center">
  <br />
  <h1>🎬 Frame</h1>
  <p>
    <strong>A premium, cinematic media tracker built for serious cinephiles.</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind" />
    <img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase" alt="Supabase" />
    <img src="https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat-square&logo=redux" alt="Redux" />
  </p>
</div>

---

## 🌟 Overview

**Frame** is a beautifully designed, dark-themed web application designed to help users search, discover, and track their favorite movies and television series. Moving away from cluttered, spreadsheet-like interfaces, Frame relies on a glassmorphic "Premiere Night" aesthetic to provide a highly visual and premium user experience.

*(Note: Replace this line with a screenshot of your Dashboard later!)*
`![Dashboard Preview](/placeholder-dashboard.png)`

## ✨ Core Features

- **Cinematic Dashboard:** A high-level overview of your watch habits, featuring a tailored "Continue Watching" rail with one-click episode increments.
- **Global OMDB Search:** Instantly search for any movie or TV show globally and add it directly to your Watchlist with custom statuses.
- **Dynamic Watchlist:** Organize your media into detailed categories (`Watching`, `Plan to Watch`, `Completed`, `Dropped`).
- **Real-time Synchronization:** Powered by Redux Toolkit Query, updates to your watchlist are instantly reflected across your Profile and Dashboard statistics.
- **Robust Security:** Built on Supabase Authentication with strict Row Level Security (RLS) policies.

## 🚀 Local Development Setup

Follow these steps to get Frame running on your local machine:

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) (preferred package manager)

### 2. Clone the Repository
```bash
git clone https://github.com/ItsHarisDev1/Frame.git
cd Frame/frontend
```

### 3. Install Dependencies
```bash
pnpm install
```

### 4. Environment Variables
Create a `.env.local` file in the `/frontend` directory and add your keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_OMDB_API_KEY=your_omdb_key
```

### 5. Run the Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📖 Documentation

For a deep dive into the architecture, state management patterns, and database schema, please refer to the internal [Documentation.md](./Documentation.md).

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
