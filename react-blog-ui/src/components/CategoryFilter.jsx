import { getCategoryStyle } from '../data/categoryStyles.js'

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter posts by category">
      <button
        type="button"
        className={`filter-chip ${selected === 'All' ? 'filter-chip--active' : ''}`}
        style={{ '--chip-color': '#111827' }}
        onClick={() => onSelect('All')}
      >
        All
      </button>

      {categories.map((category) => {
        const style = getCategoryStyle(category)
        const isActive = selected === category
        return (
          <button
            key={category}
            type="button"
            className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`}
            style={{ '--chip-color': style.color }}
            onClick={() => onSelect(category)}
          >
            <span className="filter-chip__dot" />
            {category}
          </button>
        )
      })}
    </div>
  )
}
