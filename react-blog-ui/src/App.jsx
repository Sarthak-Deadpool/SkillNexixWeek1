import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import BlogGrid from './components/BlogGrid.jsx'
import postsData from './data/posts.json'

export default function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = useMemo(
    () => [...new Set(postsData.map((post) => post.category))],
    [],
  )

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return postsData.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory

      const matchesSearch =
        query === '' ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [searchTerm, selectedCategory])

  function handleClearFilters() {
    setSearchTerm('')
    setSelectedCategory('All')
  }

  return (
    <>
      <Header />

      <main>
        <Hero
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={filteredPosts.length}
        />

        <section className="content" aria-label="Blog posts">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          <BlogGrid posts={filteredPosts} onClearFilters={handleClearFilters} />
        </section>
      </main>

      <footer className="site-footer">
        <p>
          <span className="logo__bracket">&lt;</span>
          DevBlog
          <span className="logo__bracket">/&gt;</span>
          — built with React &amp; Vite.
        </p>
      </footer>
    </>
  )
}
