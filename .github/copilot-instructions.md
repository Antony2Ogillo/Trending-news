# Daily News App - Setup Instructions

## ✅ Project Setup Complete

This is a modern Node.js news application with Express backend and React frontend.

### 📦 Quick Start

#### 1. Add Your API Key
Edit `server/.env` and replace `YOUR_API_KEY_HERE` with your CurrentsAPI key:
```
CURRENTS_API_KEY=your_actual_api_key
```
Get a free key at: https://currentsapi.services

#### 2. Install Server Dependencies
```bash
cd server
npm install
npm run dev
```
Server runs on: http://localhost:5000

#### 3. Install Client Dependencies (new terminal)
```bash
cd client
npm install
npm start
```
Client runs on: http://localhost:3000

### 📁 Project Structure

- **server/** - Express.js backend with API routes
- **client/** - React frontend with modern UI
- **README.md** - Full documentation
- **.env** - Environment configuration (add your API key here)

### 🌐 Available Features

- ✅ Latest news feed from CurrentsAPI
- ✅ Filter by language, country, category
- ✅ Search functionality
- ✅ Pagination support
- ✅ Responsive modern UI
- ✅ Real-time updates

### 🔗 API Endpoints

All prefixed with `/api`:
- `GET /latest-news` - Fetch news articles
- `GET /search` - Search news
- `GET /available/languages` - Get languages
- `GET /available/regions` - Get countries
- `GET /health` - Health check

### 🚀 Development

The app uses:
- **Backend**: Express.js with Nodemon for hot reload
- **Frontend**: React with live reload
- **Styling**: Modern CSS with gradients and animations
- **API**: CurrentsAPI for news data

### 📚 Documentation

See [README.md](../README.md) for complete documentation, troubleshooting, and advanced usage.

---

**Ready to use! Start the servers and open http://localhost:3000** 📰
