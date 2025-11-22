import { useState } from 'react'
import './App.css'
import VerseCard from './components/VerseCard'
import { fetchRandomVerse, fetchRandomBible, fetchRandomQuote, fetchVerseOfTheDay } from './services/api'

function App() {
  const [verse, setVerse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleFetch = async (fetchFunction) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchFunction()
      setVerse(data)
    } catch (err) {
      setError(err.message || 'Failed to fetch verse')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>✨ VerseFetch</h1>
        <p className="subtitle">Daily inspiration at your fingertips</p>
      </header>

      <main className="app-main">
        <div className="button-group">
          <button
            onClick={() => handleFetch(fetchRandomVerse)}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Loading...' : '🎲 Random Verse/Quote'}
          </button>
          
          <button
            onClick={() => handleFetch(fetchRandomBible)}
            disabled={loading}
            className="btn btn-secondary"
          >
            {loading ? 'Loading...' : '📖 Random Bible Verse'}
          </button>
          
          <button
            onClick={() => handleFetch(fetchRandomQuote)}
            disabled={loading}
            className="btn btn-secondary"
          >
            {loading ? 'Loading...' : '💬 Random Quote'}
          </button>
          
          <button
            onClick={() => handleFetch(fetchVerseOfTheDay)}
            disabled={loading}
            className="btn btn-accent"
          >
            {loading ? 'Loading...' : '📅 Verse of the Day'}
          </button>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {verse && <VerseCard verse={verse} />}
      </main>

      <footer className="app-footer">
        <p>Powered by VerseFetch API</p>
      </footer>
    </div>
  )
}

export default App

