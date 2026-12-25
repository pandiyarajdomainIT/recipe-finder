import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCategories } from '../api/themealdb'

function Recipes() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCategories() {
      try {
        const result = await getCategories(controller.signal)
        setCategories(result)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError('Unable to load recipe categories. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchCategories()
    return () => controller.abort()
  }, [])

  if (loading) {
    return <p className="loading-message" role="status">Loading categories...</p>
  }

  if (error) {
    return <p className="error-message" role="alert">{error}</p>
  }

  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">Find something delicious</p>
        <h1>Explore recipe categories</h1>
        <p>Choose a category and find your next favourite meal.</p>
      </div>

      {categories.length === 0 ? (
        <p className="empty-state">No recipe categories are available right now.</p>
      ) : (
        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/recipes/${encodeURIComponent(category.strCategory)}`}
              key={category.idCategory}
              className="category-card"
            >
              <img
                src={category.strCategoryThumb}
                alt={category.strCategory}
                className="category-image"
                loading="lazy"
              />
              <div className="category-copy">
                <h2>{category.strCategory}</h2>
                <p className="category-description">
                  {category.strCategoryDescription}
                </p>
                <span className="text-link">
                  Explore category <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default Recipes
