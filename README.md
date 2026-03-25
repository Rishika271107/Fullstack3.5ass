# BlogHub - Frontend Foundation

A modern, responsive blog platform built with **React**, **Vite**, and **React Router v6**. This project implements client-side routing and a professional component architecture for a creator platform.

## 🎯 Features

- ✅ **Client-side Routing** with React Router v6
- ✅ **Reusable Layout Components** (Header, Footer)
- ✅ **Multiple Page Components** (Home, Login, Register, Dashboard)
- ✅ **404 Not Found Route** for invalid URLs
- ✅ **Responsive Design** - Mobile, Tablet, and Desktop
- ✅ **Clean Component Architecture** - Organized folder structure
- ✅ **Smooth Navigation** - No full page reloads using `<Link>` components
- ✅ **Professional Styling** - CSS organized by component

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header with logo
│   ├── Header.css      # Header styling
│   ├── Footer.jsx      # Footer with links
│   └── Footer.css      # Footer styling
├── layouts/            # Layout components
│   ├── MainLayout.jsx  # Main layout wrapper with Header/Footer
│   └── MainLayout.css
├── pages/              # Page components
│   ├── Home.jsx        # Landing page with featured blogs
│   ├── Login.jsx       # User login form
│   ├── Register.jsx    # User registration form
│   ├── Dashboard.jsx   # User dashboard (protected in future)
│   ├── NotFound.jsx    # 404 error page
│   └── pages.css       # All page styling
├── App.jsx             # Main app with routing setup
├── App.css             # App styling
├── main.jsx            # React entry point
└── index.css           # Global CSS variables and base styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/blog-platform.git
   cd blog-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   Opens at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Available Routes

| Route        | Component | Description                           |
| ------------ | --------- | ------------------------------------- |
| `/`          | Home      | Landing page with featured blog posts |
| `/login`     | Login     | User login form (placeholder)         |
| `/register`  | Register  | User registration form (placeholder)  |
| `/dashboard` | Dashboard | Creator dashboard (placeholder)       |
| `*`          | NotFound  | 404 page for invalid routes           |

## 🧩 Component Overview

### Header Component

- Logo that links back to home
- Navigation menu with links to all pages
- Sticky positioning for always-visible navigation
- Responsive mobile menu support

### Footer Component

- Company information
- Quick links section
- Copyright notice
- Always positioned at bottom via flexbox layout

### MainLayout Component

- Wraps all pages with Header and Footer
- Uses React Router's `<Outlet>` for nested routing
- Ensures consistent layout across all pages

### Page Components

**Home.jsx**

- Hero section with call-to-action buttons
- Featured blog posts grid
- Responsive layout

**Login.jsx**

- Email and password input fields
- Form validation
- Link to registration page

**Register.jsx**

- User registration form
- Password confirmation
- Form state management

**Dashboard.jsx**

- User statistics overview
- Recent posts section
- User settings
- Placeholder for authenticated features

**NotFound.jsx**

- 404 error page
- Link back to home

## 📚 Technologies Used

- **React 19.2** - UI Framework
- **Vite 8.0** - Build tool and dev server
- **React Router v6** - Client-side routing
- **CSS3** - Styling with CSS variables for theming
- **JavaScript ES6+** - Modern JavaScript

## 🎨 Styling Features

- **CSS Variables** - Easy theme customization
- **Responsive Design** - Mobile-first approach
- **Gradient Colors** - Modern gradient backgrounds
- **Flexbox & Grid** - Modern layout techniques
- **Dark Mode Support** - Prefers-color-scheme media query

## 📝 Notes

- **No Backend Integration** - Forms are placeholders
- **No Authentication** - Routing available to all pages
- **No API Calls** - Static content only
- **Styling Optional** - Focus is on architecture, not perfection
- **Console Error-Free** - All components tested in dev environment

## 🔄 Routing Implementation

The app uses React Router v6 with a nested layout route:

```jsx
<Router>
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
</Router>
```

## 🛣️ Next Steps

This foundation is ready for:

1. **Backend Integration** - Connect forms to API endpoints
2. **Authentication** - Implement user auth and protected routes
3. **Database** - Add blog post storage and retrieval
4. **User Profiles** - Expand dashboard with real user data
5. **Advanced Styling** - Enhance UI/UX further

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as part of frontend foundation learning.

---

**Happy Coding!** 🎉

For questions or improvements, feel free to open an issue or pull request.
