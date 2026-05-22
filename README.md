# Daily News App

A modern, real-time news application built with Node.js, Express, and React. Stay updated with the latest global news articles powered by the CurrentsAPI.

## 🌟 Features

- **Real-time News Feed**: Get the latest news articles from diverse global sources
- **Advanced Filtering**: Filter by language, country, category, and more
- **Search Functionality**: Search for specific news topics
- **Modern UI**: Beautiful, responsive design with Tailwind-inspired styling
- **Pagination**: Navigate through news articles with easy pagination
- **Category Support**: Browse news by 10+ different categories including:
  - General
  - Science & Technology
  - Politics & Government
  - Business & Finance
  - Arts & Entertainment
  - Sports
  - Health
  - Environment
  - And more!

## 📋 Project Structure

```
Daily news/
├── server/                 # Node.js Express backend
│   ├── server.js          # Main server file
│   ├── package.json       # Server dependencies
│   ├── .env               # Environment variables (API key)
│   └── .gitignore         # Git ignore rules
└── client/                # React frontend
    ├── src/
    │   ├── App.js         # Main app component
    │   ├── App.css        # Global styles
    │   ├── index.js       # React entry point
    │   └── components/
    │       ├── Header.js  # Header component
    │       ├── FilterBar.js # Filter controls
    │       └── NewsCard.js  # News article card
    ├── public/
    │   └── index.html     # HTML template
    └── package.json       # Client dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A CurrentsAPI key (get it free at https://currentsapi.services)

### Setup

#### 1. Clone/Open the Project

```bash
cd "Daily news"
```

#### 2. Configure Environment Variables

Edit the `.env` file in the `server` directory and add your API key:

```env
PORT=5000
CURRENTS_API_KEY=your_api_key_here
NODE_ENV=development
```

#### 3. Install Server Dependencies

```bash
cd server
npm install
```

#### 4. Start the Server

For development with hot reload:

```bash
npm run dev
```

Or for production:

```bash
npm start
```

The server will run on `http://localhost:5000`

#### 5. Install Client Dependencies (in a new terminal)

```bash
cd client
npm install
```

#### 6. Start the React Development Server

```bash
cd client
npm start
```

The app will open at `http://localhost:3000`

## 📡 API Endpoints

### Backend API Routes

All endpoints are prefixed with `/api`

- **GET `/latest-news`** - Fetch latest news articles
  - Query params: `language`, `country`, `category`, `page_number`, `page_size`, `domain`, `domain_not`, `author`

- **GET `/search`** - Search for news articles
  - Query params: `keywords`, `language`, `country`, `category`, `page_number`, `page_size`

- **GET `/available/languages`** - Get available languages

- **GET `/available/regions`** - Get available countries/regions

- **GET `/health`** - Health check endpoint

### Example Requests

```bash
# Fetch latest English news
curl "http://localhost:5000/api/latest-news?language=en&page_size=10"

# Search for technology news
curl "http://localhost:5000/api/search?keywords=technology&language=en"

# Get US news
curl "http://localhost:5000/api/latest-news?country=US&language=en"

# Filter by category
curl "http://localhost:5000/api/latest-news?category=science_technology"
```

## 🎨 Styling Features

- **Gradient Background**: Modern purple gradient
- **Cards**: Beautiful card-based layout with hover effects
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Transitions and animations throughout
- **Glass Morphism**: Frosted glass effects on header and filters

## 🔧 Technologies Used

### Backend

- **Express.js** - Web server framework
- **Axios** - HTTP client for API calls
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variable management
- **Nodemon** - Development server auto-reload

### Frontend

- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Modern styling with gradients and animations

## 🛠️ Available Scripts

### Server Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload

### Client Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run dev` - Start development server

## 📝 Environment Variables

Create a `.env` file in the `server` directory:

```env
# API Configuration
CURRENTS_API_KEY=your_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

## 🐛 Troubleshooting

### CORS Errors

- Make sure the server is running on port 5000
- Check that `http://localhost:3000` is allowed in CORS settings

### API Key Issues

- Verify your API key is correctly set in the `.env` file
- Check that your API plan includes the endpoints you're using
- Visit https://currentsapi.services to manage your account

### Port Already in Use

- Change the PORT in `.env` file or kill existing process
- For Windows: `netstat -ano | findstr :5000`
- For Mac/Linux: `lsof -i :5000`

## 📚 Additional Resources

- [CurrentsAPI Documentation](https://currentsapi.services/news-api)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

**Happy News Reading! 📰**
