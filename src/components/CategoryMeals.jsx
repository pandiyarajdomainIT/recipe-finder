import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryMeals } from '../api/themealdb'

function CategoryMeals() {
  const { category } = useParams()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchMeals() {
      setLoading(true)
      setError('')
      setMeals([])

      try {
        const result = await getCategoryMeals(category, controller.signal)
        setMeals(result)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError('Unable to load meals. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchMeals()
    return () => controller.abort()
  }, [category])

  if (loading) {
    return <p className="loading-message" role="status">Loading meals...</p>
  }

  if (error) {
    return <p className="error-message" role="alert">{error}</p>
  }

  return (
    <section className="content-section">
      <Link to="/recipes" className="back-link">← All categories</Link>
      <div className="section-heading">
        <p className="eyebrow">Browse the collection</p>
        <h1>{category} recipes</h1>
      </div>

      {meals.length === 0 ? (
        <p className="empty-state">No meals found in this category.</p>
      ) : (
        <div className="meal-grid">
          {meals.map((meal) => (
            <Link
              to={`/recipes/${encodeURIComponent(category)}/${meal.idMeal}`}
              key={meal.idMeal}
              className="meal-card"
            >
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="meal-image"
                loading="lazy"
              />
              <div className="meal-copy">
                <h2>{meal.strMeal}</h2>
                <span className="text-link">
                  View recipe <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default CategoryMeals
