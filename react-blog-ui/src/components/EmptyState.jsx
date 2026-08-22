export default function EmptyState({ onClear }) {
  return (
    <div className="empty-state">
      <p className="empty-state__glyph" aria-hidden="true">
        404
      </p>
      <h3 className="empty-state__title">No posts found.</h3>
      <p className="empty-state__body">
        Nothing matches that search and filter combination. Try a different term or reset
        everything below.
      </p>
      <button type="button" className="empty-state__button" onClick={onClear}>
        Clear filters
      </button>
    </div>
  )
}
