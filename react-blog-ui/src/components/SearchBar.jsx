export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-bar__prompt" aria-hidden="true">
        &gt;
      </span>
      <input
        type="text"
        className="search-bar__input"
        placeholder="search-posts --query &quot;hooks, design systems, deep work...&quot;"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search blog posts"
      />
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  )
}
