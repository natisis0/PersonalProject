# 🏨 The Wild Oasis

An internal hotel management application built for employees of **The Wild Oasis** boutique hotel. Staff can manage cabins, bookings, and guests — all from a single, modern dashboard.

## ✨ Features

- **Authentication** — Secure login/logout with Supabase Auth. Only hotel employees can sign up (from within the app).
- **Cabins** — View, create, edit, duplicate, and delete cabin listings with images, prices, and discounts.
- **Bookings** — Browse all bookings with filtering (all, checked-in, checked-out, unconfirmed), sorting, and pagination with prefetching.
- **Check-in / Check-out** — Confirm payments, add optional breakfast, and manage guest arrivals and departures.
- **Dashboard** — Overview of recent activity, stats, and today's check-ins/check-outs.
- **Settings** — Configure hotel-wide settings like breakfast price, min/max nights, and max guests.
- **User Management** — Create new employee accounts and update user profile data (name, avatar, password).
- **Dark Mode** — Toggle between light and dark themes.
- **Protected Routes** — All app routes are behind authentication; unauthenticated users are redirected to login.

## 🛠️ Tech Stack

| Technology                                                | Purpose                                    |
| --------------------------------------------------------- | ------------------------------------------ |
| [React](https://react.dev/)                               | UI library                                 |
| [Vite](https://vitejs.dev/)                               | Build tool & dev server                    |
| [React Router](https://reactrouter.com/)                  | Client-side routing                        |
| [React Query](https://tanstack.com/query)                 | Remote state management & caching          |
| [React Hook Form](https://react-hook-form.com/)           | Form handling & validation                 |
| [Styled Components](https://styled-components.com/)       | CSS-in-JS styling                          |
| [Supabase](https://supabase.com/)                         | Backend — database, auth, and file storage |
| [React Icons](https://react-icons.github.io/react-icons/) | Icon library                               |
| [React Hot Toast](https://react-hot-toast.com/)           | Toast notifications                        |
| [date-fns](https://date-fns.org/)                         | Date utilities                             |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/the-wild-oasis.git
   cd the-wild-oasis
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory with your Supabase credentials:

   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_KEY=your_supabase_anon_key
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── features/           # Feature-based modules
│   ├── authentication/  # Login, signup, logout, user hooks
│   ├── bookings/        # Booking table, detail, row components & hooks
│   ├── cabins/          # Cabin CRUD components & hooks
│   ├── check-in-out/    # Check-in/check-out flows & hooks
│   ├── dashboard/       # Dashboard stats, charts, layout
│   └── settings/        # Hotel settings form & hooks
├── hooks/              # Shared custom hooks
├── pages/              # Route-level page components
├── services/           # Supabase API functions
├── styles/             # Global styles
├── ui/                 # Reusable UI components
└── utils/              # Helper functions & constants
```

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |
