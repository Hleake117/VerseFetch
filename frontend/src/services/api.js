const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'

async function fetchAPI(endpoint) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`)
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch data')
    }
    
    return await response.json()
  } catch (error) {
    if (error.message) {
      throw error
    }
    throw new Error('Network error. Make sure the API server is running on port 3000.')
  }
}

export async function fetchRandomVerse() {
  return fetchAPI('/random')
}

export async function fetchRandomBible() {
  return fetchAPI('/random?type=bible')
}

export async function fetchRandomQuote() {
  return fetchAPI('/random?type=quote')
}

export async function fetchVerseOfTheDay() {
  return fetchAPI('/verse-of-the-day')
}

