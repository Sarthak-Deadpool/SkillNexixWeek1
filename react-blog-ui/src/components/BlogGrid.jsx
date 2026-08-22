import BlogCard from './BlogCard.jsx'
import EmptyState from './EmptyState.jsx'

export default function BlogGrid({ posts, onClearFilters }) {
  if (posts.length === 0) {
    return <EmptyState onClear={onClearFilters} />
  }

  return (
    <div className="blog-grid">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  )
}
