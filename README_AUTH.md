# JWT Authentication Frontend

A complete, production-ready React frontend application that demonstrates JWT authentication with a modern SaaS-style dashboard.

## ✨ Features

- ✅ **JWT Authentication** - Secure login with token-based auth
- ✅ **Session Storage** - Persistent session using browser sessionStorage
- ✅ **Protected Routes** - Route protection component with redirect logic
- ✅ **Modern UI** - Responsive, gradient-based SaaS dashboard design
- ✅ **Axios Interceptors** - Auto-attach JWT to all requests
- ✅ **Toast Notifications** - User feedback with react-hot-toast
- ✅ **Loading States** - Spinners and proper UX during API calls
- ✅ **Error Handling** - Comprehensive error UI and messages
- ✅ **Logout Flow** - Clean session cleanup
- ✅ **Responsive Design** - Mobile, tablet, and desktop support

## 🛠 Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool (lightning-fast)
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful SVG icons
- **React Hot Toast** - Toast notifications
- **Context API** - Global state management

## 📁 Project Structure

```
src/
├── components/
│   ├── Login.jsx              # Login form (modern card layout)
│   ├── Navbar.jsx             # Dashboard top navbar
│   ├── Sidebar.jsx            # Dashboard sidebar navigation
│   └── ProtectedRoute.jsx      # Route protection wrapper
├── pages/
│   └── Dashboard.jsx          # Protected dashboard page
├── context/
│   └── AuthContext.jsx        # Auth state & hooks (Context API)
├── services/
│   └── api.js                 # Axios instance with interceptors
├── App.jsx                    # Router & layout setup
├── main.jsx                   # React entry point
├── index.css                  # Tailwind directives + base styles
└── App.css                    # App-specific styles
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)
- Backend running on `http://localhost:5000`

### Installation

1. **Clone and navigate:**
   ```bash
   cd exp8
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment (optional):**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if your backend is on a different URL.

4. **Start dev server:**
   ```bash
   npm run dev
   ```
   Frontend opens at `http://localhost:5173`

5. **Build for production:**
   ```bash
   npm run build
   ```
   Output: `dist/` folder

## 🔐 Authentication Flow

### Step 1: Login
1. User enters username & password on `/` (login page)
2. Frontend sends `POST /login` to backend
3. Backend validates and returns JWT token + user info

### Step 2: Token Storage
```javascript
// Stored in sessionStorage:
sessionStorage.setItem('token', token);
sessionStorage.setItem('user', JSON.stringify(user));
```

### Step 3: Protected Access
- AuthContext syncs sessionStorage on app load
- `useAuth()` hook provides global auth state
- ProtectedRoute redirects unauthenticated users to `/`

### Step 4: Request Interception
```javascript
// Axios interceptor auto-attaches token:
Authorization: Bearer <JWT_TOKEN>
```

### Step 5: Logout
- User clicks logout button
- Token & user info cleared from sessionStorage
- Redirected to login page

## 🔑 API Endpoints

Your backend should implement:

```bash
# Login endpoint
POST /login
{
  "username": "user",
  "password": "password"
}

Response:
{
  "token": "eyJhbGc...",
  "user": {
    "id": "123",
    "username": "user",
    "email": "user@example.com"
  }
}

# Protected endpoint (requires Authorization header)
GET /protected
Authorization: Bearer <token>

Response: Any data your app needs
```

## 🎨 Component Overview

### Login.jsx
- Centered card with gradient background
- Username & password inputs
- Loading spinner during submission
- Error toast on failure
- Demo credentials display

### Dashboard.jsx
- Sidebar + Navbar layout
- Stats cards (auth status, user info, token status)
- Protected data fetching section
- How it works educational cards
- Retry functionality on error

### ProtectedRoute.jsx
- Wrapper component for route protection
- Shows loading spinner while auth state initializes
- Redirects to `/` if no token exists

### Navbar.jsx
- Top navigation with logo
- User info display
- Logout button with hover effects
- Mobile menu toggle

### Sidebar.jsx
- Navigation menu
- Active route highlighting
- Responsive (collapsible on mobile)
- Logout button

### AuthContext.jsx
- Global auth state (isAuthenticated, user, token)
- `login()` - store token & user
- `logout()` - clear session
- `useAuth()` - custom hook to access auth state
- Auto-sync with sessionStorage on mount

### api.js (Axios)
- Base URL configured from env var
- Request interceptor: attach token to headers
- Response interceptor: handle 401 (redirect to login)

## 🌐 Environment Variables

Create `.env` file in the root:

```bash
# Backend API URL (default: http://localhost:5000)
VITE_API_URL=http://localhost:5000

# Production example:
# VITE_API_URL=https://api.yourdomain.com
```

Accessed in code via `import.meta.env.VITE_API_URL`

## 📱 Responsive Design

- **Mobile** (< 640px): Single column, collapsible sidebar
- **Tablet** (640px - 1024px): Two columns, adjusted padding
- **Desktop** (> 1024px): Full layout, fixed sidebar

## 🎯 UI Features

- **Gradient backgrounds** - Modern, professional look
- **Card-based layout** - Clean data presentation
- **Smooth animations** - Transitions and spinners
- **Hover effects** - Interactive feedback
- **Icons** - Lucide React for visual clarity
- **Toast notifications** - Centered at top-right
- **Error states** - User-friendly error UI
- **Loading states** - Spinners and disabled buttons

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/exp8
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repo
   - Set environment variable `VITE_API_URL=https://your-api.com`
   - Click Deploy

3. **vercel.json** (optional):
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "devCommand": "npm run dev"
   }
   ```

### Netlify

1. **Connect repo** at [netlify.com](https://netlify.com)
2. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Set env variable:** `VITE_API_URL`
4. **Deploy**

### Self-Hosted (Node/Nginx)

```bash
# Build
npm run build

# Serve with simple HTTP server
npx serve -s dist -p 3000

# Or use in Docker/Nginx
```

## 🧪 Testing the Flow

1. **Start backend** on `http://localhost:5000`
2. **Start frontend:**
   ```bash
   npm run dev
   ```
3. **Login:**
   - Username: `user`
   - Password: `password`
4. **Dashboard loads** with protected data
5. **Click logout** to clear session

## 🔒 Security Best Practices

✅ **Implemented:**
- JWT stored in sessionStorage (cleared on browser close)
- Token auto-attached to all requests
- 401 errors trigger logout
- Protected route component prevents direct access

⚠️ **Additional Recommendations:**
- Use HTTPS in production
- Add CSRF tokens for state-changing requests
- Implement refresh token rotation
- Add request timeout handling
- Use secure httpOnly cookies (backend-side)

## 📚 Code Examples

### Using the Auth Hook
```javascript
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { isAuthenticated, user, token, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }
  
  return <p>Welcome, {user.username}</p>;
}
```

### Making Protected API Calls
```javascript
import api from './services/api';

async function fetchData() {
  try {
    // Token automatically attached via interceptor
    const response = await api.get('/protected');
    console.log(response.data);
  } catch (error) {
    console.error(error);
  }
}
```

### Protecting a Route
```javascript
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';

<Routes>
  <Route 
    path="/dashboard" 
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    } 
  />
</Routes>
```

## 🐛 Troubleshooting

### **404 on /api endpoints**
- Ensure backend is running on `http://localhost:5000`
- Check `VITE_API_URL` environment variable
- Verify backend CORS is configured

### **Token not persisting**
- Check browser sessionStorage in DevTools
- Ensure backend returns token in response
- Verify login success before redirect

### **Can't access dashboard after login**
- Clear sessionStorage: `sessionStorage.clear()`
- Refresh browser
- Check browser console for errors

### **Styling looks broken**
- Run `npm run build` to verify
- Check Tailwind config in `tailwind.config.js`
- Ensure `index.css` has Tailwind directives

## 📝 Available Scripts

```bash
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Build for production (dist/)
npm run preview   # Preview production build
npm run lint      # Run ESLint (if configured)
```

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `react` | UI framework |
| `react-dom` | DOM rendering |
| `react-router-dom` | Routing |
| `axios` | HTTP client |
| `react-hot-toast` | Notifications |
| `tailwindcss` | Styling |
| `lucide-react` | Icons |

## 🤝 Contributing

Feel free to extend this project:
- Add remember-me functionality
- Implement password reset
- Add 2FA support
- Build admin dashboard
- Add role-based access control (RBAC)

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

## 🙏 Credits

Built with ❤️ using:
- React & Vite
- Tailwind CSS
- Lucide Icons

---

**Ready to deploy?** Follow the [Deployment](#-deployment) section above! 🚀
