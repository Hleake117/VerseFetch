# VerseFetch

A tiny, production-ready REST API microservice that returns random Bible verses and motivational quotes. Perfect for portfolio projects and easy deployment to platforms like Render or Fly.io.

## Features

- 🎲 **Random Verses/Quotes**: Get a random Bible verse or motivational quote
- 📅 **Verse of the Day**: Deterministic daily verse/quote based on the current date
- 🏥 **Health Check**: Simple endpoint to verify service status
- 🚀 **Production Ready**: Includes security headers, CORS, error handling, and logging
- ⚛️ **React Frontend**: Beautiful, modern web interface to interact with the API

## Quick Start

### Prerequisites

- Node.js (LTS version, 18+ recommended)
- npm (comes with Node.js)

### Backend API Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
cd VerseFetch
```

2. Install backend dependencies:
```bash
npm install
```

3. Start the API server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API server will start on `http://localhost:3000` (or the port specified in `PORT` environment variable).

### Frontend React App Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm run dev
```

The frontend will start on `http://localhost:5173` and automatically proxy API requests to the backend.

**Note:** Make sure the backend API server is running on port 3000 before starting the frontend.

### Running Both Together

In separate terminal windows:
- Terminal 1: `npm start` (backend on port 3000)
- Terminal 2: `cd frontend && npm run dev` (frontend on port 5173)

Then open `http://localhost:5173` in your browser to use the React app!

## API Endpoints

All API endpoints are prefixed with `/api/v1`.

### Health Check

Check if the service is running.

**Endpoint:** `GET /health`

**Example:**
```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "ok",
  "service": "versefetch",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Get Random Item

Returns a random Bible verse or motivational quote.

**Endpoint:** `GET /api/v1/random`

**Query Parameters:**
- `type` (optional): Filter by type - `"bible"` or `"quote"`. If omitted, returns from both types.

**Examples:**

Get a random item (verse or quote):
```bash
curl http://localhost:3000/api/v1/random
```

Get a random Bible verse only:
```bash
curl http://localhost:3000/api/v1/random?type=bible
```

Get a random quote only:
```bash
curl http://localhost:3000/api/v1/random?type=quote
```

**Response (Bible verse):**
```json
{
  "type": "bible",
  "text": "The Lord is my shepherd; I shall not want.",
  "reference": "Psalm 23:1",
  "translation": "ESV",
  "author": null
}
```

**Response (Quote):**
```json
{
  "type": "quote",
  "text": "It always seems impossible until it's done.",
  "author": "Nelson Mandela",
  "reference": null
}
```

**Error Response (Invalid type):**
```json
{
  "error": "Invalid type parameter. Must be 'bible' or 'quote', received: 'invalid'"
}
```

### Verse of the Day

Returns a deterministic verse/quote for the current calendar day. The same item is returned for all requests on the same date.

**Endpoint:** `GET /api/v1/verse-of-the-day`

**Example:**
```bash
curl http://localhost:3000/api/v1/verse-of-the-day
```

**Response:**
```json
{
  "date": "2024-01-15",
  "type": "bible",
  "text": "For God so loved the world, that he gave his only Son...",
  "reference": "John 3:16",
  "translation": "ESV",
  "author": null
}
```

## Project Structure

```
VerseFetch/
├── src/                          # Backend API source
│   ├── data/
│   │   ├── bible-verses.json    # Bible verse data
│   │   └── quotes.json          # Motivational quote data
│   ├── middleware/
│   │   └── logger.js            # Request logging middleware
│   ├── routes/
│   │   └── api.js               # API route handlers
│   ├── services/
│   │   └── verseService.js      # Business logic for verse/quote selection
│   ├── utils/
│   │   └── dateHash.js          # Date hashing utilities
│   └── index.js                 # Main server file
├── frontend/                     # React frontend application
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── services/            # API service functions
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # React entry point
│   ├── package.json
│   └── vite.config.js           # Vite configuration
├── .gitignore
├── package.json                  # Backend dependencies
└── README.md
```

## Deployment

### Render

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Render will automatically use the `PORT` environment variable

### Fly.io

1. Install Fly CLI: `flyctl install`
2. Initialize: `flyctl launch`
3. Deploy: `flyctl deploy`

The app listens on `process.env.PORT` (defaults to 3000), which both platforms handle automatically.

**Note:** No database is required for the MVP. All data is stored in local JSON files.

## Environment Variables

- `PORT` (optional): Port number for the server to listen on. Defaults to `3000`.

## Error Handling

All errors are returned as JSON:

- **400 Bad Request**: Invalid query parameters
- **404 Not Found**: Unknown route
- **500 Internal Server Error**: Server-side errors

Example error response:
```json
{
  "error": "Error message here"
}
```

## Future Enhancements

The following features are planned for future versions but not implemented in the MVP:

- 📌 **Topic Tags**: Add tags to verses/quotes (e.g., `["hope", "courage", "faith"]`)
- 🔍 **Topic Filtering**: Filter by topic or mood: `/api/v1/random?topic=hope`
- 📊 **Logging Levels**: Environment-based logging configuration
- ✅ **Test Suite**: Add comprehensive test coverage
- 📈 **Analytics**: Track popular verses/quotes
- 🌐 **Multiple Translations**: Support for different Bible translations

## License

MIT

## Contributing

This is a portfolio project. Feel free to fork and modify for your own use!

