import './VerseCard.css'

function VerseCard({ verse }) {
  if (!verse) return null

  const isBible = verse.type === 'bible'
  const isVerseOfDay = verse.date

  return (
    <div className={`verse-card ${isBible ? 'bible' : 'quote'} ${isVerseOfDay ? 'verse-of-day' : ''}`}>
      {isVerseOfDay && (
        <div className="verse-date">
          📅 Verse of the Day - {verse.date}
        </div>
      )}
      
      <div className="verse-type-badge">
        {isBible ? '📖 Bible Verse' : '💬 Quote'}
      </div>

      <div className="verse-text">
        "{verse.text}"
      </div>

      <div className="verse-meta">
        {isBible ? (
          <>
            <div className="verse-reference">
              {verse.reference}
            </div>
            {verse.translation && (
              <div className="verse-translation">
                {verse.translation}
              </div>
            )}
          </>
        ) : (
          <div className="verse-author">
            — {verse.author}
          </div>
        )}
      </div>
    </div>
  )
}

export default VerseCard

