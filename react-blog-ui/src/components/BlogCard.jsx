import { getCategoryStyle } from '../data/categoryStyles.js'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function BlogCard({ post }) {
  const style = getCategoryStyle(post.category)

  return (
    <article className="blog-card" style={{ '--accent': style.color }}>
      <div className="blog-card__image-wrap">
        <img
          className="blog-card__image"
          src={post.image}
          alt={post.title}
          loading="lazy"
        />
        <span
          className="blog-card__badge"
          style={{ color: style.color, backgroundColor: style.tint }}
        >
          {post.category}
        </span>
      </div>

      <div className="blog-card__body">
        <h3 className="blog-card__title">{post.title}</h3>
        <p className="blog-card__excerpt">{post.excerpt}</p>

        <div className="blog-card__meta">
          <span className="blog-card__author">{post.author}</span>
          <span className="blog-card__dot" aria-hidden="true">
            •
          </span>
          <span>{formatDate(post.date)}</span>
          <span className="blog-card__dot" aria-hidden="true">
            •
          </span>
          <span>{post.readTime}</span>
        </div>

        <button type="button" className="blog-card__cta">
          Read more
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
