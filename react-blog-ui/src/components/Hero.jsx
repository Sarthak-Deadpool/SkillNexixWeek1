import SearchBar from './SearchBar.jsx'

export default function Hero({ searchTerm, onSearchChange, resultCount }) {
  return (
    <section className="hero" id="top">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__content">
        <p className="hero__eyebrow">DevBlog — Vol. 12</p>
        <h1 className="hero__heading">
          Explore the Latest Ideas
          <span className="hero__cursor" aria-hidden="true" />
        </h1>
        <p className="hero__description">
          Notes on code, design and the craft of building software that lasts — written by
          people who ship it every day.
        </p>

        <SearchBar value={searchTerm} onChange={onSearchChange} />
        <p className="hero__result-count">
          {resultCount} {resultCount === 1 ? 'post' : 'posts'} available
        </p>
      </div>
    </section>
  )
}
