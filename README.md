# ISS & News AI Dashboard

A production-ready React + Vite dashboard application featuring live ISS tracking, real-time news aggregation, and an AI-powered chatbot assistant.

## 🌟 Features

### ISS Live Tracker
- **Real-time Position Tracking**: Updates ISS position every 15 seconds
- **Interactive Map**: Leaflet-based map with ISS path visualization
- **Speed Analytics**: Line chart showing ISS speed history (last 30 data points)
- **Current Location**: Reverse geocoding to display current location name
- **Astronaut Information**: Display all astronauts currently in space with their spacecraft

### News Dashboard
- **Latest News**: Displays 10 latest news articles
- **Search Functionality**: Search articles by keyword
- **Sorting Options**: Sort by date (newest/oldest) or by source
- **Distribution Chart**: Pie chart showing article distribution by source
- **Filtering**: Click on pie chart slices to filter articles by source
- **Caching**: 15-minute cache for news articles with automatic refresh

### AI Chatbot
- **Context-Aware**: Answers questions using dashboard data only
- **Floating Widget**: Bottom-right floating chat button
- **Chat History**: Stores last 30 messages in localStorage
- **Real-time Responses**: Powered by Hugging Face Mistral-7B model
- **Clean UI**: Modern chat interface with typing indicators

### UI/UX
- **Dark/Light Theme**: Toggle theme with localStorage persistence
- **Responsive Design**: Mobile, tablet, and desktop optimized
- **Modern Cards**: Glassmorphism design with smooth transitions
- **Toast Notifications**: Real-time user feedback
- **Loading States**: Skeleton loaders and spinners

## 📋 Tech Stack

### Frontend
- **React 19.2.5**: Component framework
- **Vite 8.0.10**: Build tool and dev server
- **JavaScript**: No TypeScript complexity

### Libraries
- **axios**: HTTP client for API calls
- **react-leaflet 4.2.1**: Map components
- **leaflet 1.9.4**: Mapping library
- **recharts 2.10.3**: Charts and graphs
- **react-hot-toast 2.4.1**: Toast notifications
- **lucide-react 0.293.0**: Icon library

### Styling
- **Tailwind CSS 3.3.6**: Utility-first CSS
- **PostCSS 8.4.31**: CSS processing
- **Autoprefixer 10.4.16**: Browser prefixing

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone or navigate to the project:**
```bash
cd /Users/nainasharma/Desktop/iss-dashboard
```

2. **Install dependencies:**
```bash
npm install --legacy-peer-deps
```

> Note: The `--legacy-peer-deps` flag is needed due to react-leaflet version compatibility with React 19.

3. **Create environment file:**
```bash
cp .env.example .env.local
```

4. **Add your API keys to `.env.local`:**
```
VITE_NEWS_API_KEY=your_newsdata_io_api_key
VITE_AI_TOKEN=your_hugging_face_api_token
```

5. **Start development server:**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
# News API - Get from https://newsdata.io
VITE_NEWS_API_KEY=your_api_key_here

# Hugging Face API - Get from https://huggingface.co/settings/tokens
VITE_AI_TOKEN=your_token_here
```

### Getting API Keys

**NewsData.io API Key:**
1. Visit https://newsdata.io
2. Sign up for a free account
3. Go to Dashboard → API Keys
4. Copy your API key

**Hugging Face API Token:**
1. Visit https://huggingface.co/settings/tokens
2. Create a new token with "read" permissions
3. Copy the token value

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   └── Footer.jsx          # Footer section
│   │
│   ├── iss/
│   │   ├── ISSTracker.jsx      # Main ISS tracker component
│   │   ├── ISSMap.jsx          # Leaflet map with ISS position
│   │   ├── ISSStats.jsx        # Position and speed stats
│   │   ├── PeopleInSpace.jsx   # Astronauts in space display
│   │   └── ISSSpeedChart.jsx   # Speed history chart
│   │
│   ├── news/
│   │   ├── NewsDashboard.jsx   # Main news section
│   │   ├── NewsCard.jsx        # Individual news article card
│   │   ├── NewsSearch.jsx      # Search and sort controls
│   │   └── NewsDistributionChart.jsx  # Source distribution pie chart
│   │
│   ├── chatbot/
│   │   ├── ChatBot.jsx         # Main chatbot component
│   │   ├── ChatMessage.jsx     # Individual chat message
│   │   └── ChatInput.jsx       # Chat input form
│   │
│   └── common/
│       ├── Loader.jsx          # Loading spinner
│       ├── ErrorMessage.jsx    # Error display component
│       ├── ThemeToggle.jsx     # Dark/light mode toggle
│       └── RefreshButton.jsx   # Refresh button component
│
├── services/
│   ├── issApi.js               # ISS API integration
│   ├── newsApi.js              # News API integration
│   └── aiApi.js                # Hugging Face AI integration
│
├── hooks/
│   ├── useISSData.js           # ISS data management
│   ├── useNewsData.js          # News data management
│   └── useTheme.js             # Theme management
│
├── utils/
│   ├── haversine.js            # Distance and speed calculations
│   ├── localStorage.js         # LocalStorage utilities
│   └── constants.js            # App constants
│
├── pages/
│   └── Dashboard.jsx           # Main dashboard page
│
├── App.jsx                     # Root component
├── main.jsx                    # Vite entry point
└── index.css                   # Global styles with Tailwind
```

## 🛠️ Available Scripts

### Development
```bash
npm run dev
```
Start Vite development server with hot module replacement.

### Build
```bash
npm run build
```
Build for production to the `dist` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally.

### Lint
```bash
npm run lint
```
Run ESLint to check code quality.

## 🎨 Features in Detail

### ISS Tracking
- **Automatic Updates**: Position updates every 15 seconds from Open Notify API
- **Path Visualization**: Shows last 15 positions as a path on the map
- **Haversine Calculation**: Accurate speed calculation using geographical distance
- **Reverse Geocoding**: OpenStreetMap Nominatim integration for location names

### News System
- **Local Caching**: Articles cached for 15 minutes to reduce API calls
- **Responsive Grid**: Adaptive 1-3 column layout
- **Image Fallback**: Handles missing article images gracefully
- **Sorting & Filtering**: Multiple sorting and filtering options
- **External Links**: Direct links to read full articles

### AI Chatbot
- **Dashboard Context**: AI only answers using ISS, astronaut, and news data
- **Safety Mechanism**: Responds "I only answer using dashboard data" for unknown questions
- **Persistent History**: Stores chat history in localStorage
- **Typing Indicator**: Shows when AI is processing
- **Auto-scroll**: Automatically scrolls to latest message

### Theme System
- **Dark/Light Mode**: Seamless switching between themes
- **Persistent Storage**: Theme preference saved in localStorage
- **System Integration**: Uses `dark` class on html element
- **All Components**: Full Tailwind dark mode support

## 📊 API Integrations

### Open Notify API (Free)
- **ISS Position**: `http://api.open-notify.org/iss-now.json`
- **Astronauts**: `http://api.open-notify.org/astros.json`
- No authentication required

### OpenStreetMap Nominatim (Free)
- **Reverse Geocoding**: `https://nominatim.openstreetmap.org/reverse`
- No authentication required (rate limited)

### NewsData.io API (Free Tier Available)
- **Latest News**: `https://newsdata.io/api/1/news`
- Requires API key from https://newsdata.io
- Free tier: 100 requests/month

### Hugging Face API (Paid)
- **Model**: mistralai/Mistral-7B-Instruct-v0.2
- **Endpoint**: `https://api-inference.huggingface.co/models`
- Requires token from https://huggingface.co

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/iss-dashboard.git
git push -u origin main
```

2. **Connect to Vercel:**
   - Visit https://vercel.com/new
   - Import your GitHub repository
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Add Environment Variables:**
   - In Vercel dashboard → Settings → Environment Variables
   - Add:
     - `VITE_NEWS_API_KEY`
     - `VITE_AI_TOKEN`

4. **Deploy:**
   - Click "Deploy"
   - Your app will be live at `https://your-app.vercel.app`

### Deploy to Netlify

1. **Build the project:**
```bash
npm run build
```

2. **Create `netlify.toml`:**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

3. **Push to GitHub and connect to Netlify:**
   - Visit https://app.netlify.com
   - Click "New site from Git"
   - Select your repository
   - Add environment variables in Site Settings
   - Deploy

### Deploy to GitHub Pages

1. **Update `vite.config.js`:**
```javascript
export default defineConfig({
  base: '/iss-dashboard/', // Change to your repo name
  plugins: [react()],
})
```

2. **Build and deploy:**
```bash
npm run build
git add dist/
git commit -m "Deploy to GitHub Pages"
git push
```

## 🔧 Configuration

### Tailwind CSS
Configured in `tailwind.config.js` with:
- Dark mode support (class-based)
- Extended color palette
- Smooth transitions
- Responsive breakpoints

### Vite Configuration
Configured in `vite.config.js` with:
- React plugin
- Optimized build settings
- Dev server config

### ESLint
Configured with React and React Hooks rules for code quality.

## 🚨 Error Handling

### Common Issues

**1. "API key not found" error:**
- Ensure `.env.local` file exists
- Check that `VITE_NEWS_API_KEY` and `VITE_AI_TOKEN` are set
- Restart the dev server after adding env variables

**2. "React 19 compatibility" warning:**
- This is expected with react-leaflet
- Use `npm install --legacy-peer-deps` to suppress

**3. Map not displaying:**
- Check browser console for errors
- Ensure Leaflet CSS is loaded
- Check if coordinates are valid

**4. Chat responses saying "I only answer using dashboard data":**
- The question cannot be answered with current dashboard data
- Try asking about ISS position, astronauts, or news

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column layout)
- **Tablet**: 768px - 1024px (2 column layout)
- **Desktop**: > 1024px (3+ column layout)

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels for icons
- Keyboard navigation support
- High contrast mode compatible
- Screen reader friendly

## 🔒 Security

- No sensitive data in frontend code
- Environment variables for API keys
- CSP headers configured
- XSS protection via React's built-in features

## 📄 License

MIT License - Feel free to use this project for personal or commercial use.

## 🤝 Contributing

This is a completed project. For improvements or bug reports, please create an issue or pull request.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the project structure
3. Check browser console for errors
4. Ensure all environment variables are set

## 🎯 Future Enhancements

Potential improvements:
- Export ISS tracking data to CSV
- Historical tracking data visualization
- Astronaut bios and social media links
- News article sentiment analysis
- Multi-language support
- Mobile native app
- Real-time notifications

---

**Built with ❤️ using React, Vite, and Tailwind CSS**

Happy tracking! 🛰️🌍
