import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMealDetails } from '../api/themealdb'

function RecipeDetails() {
  const { category, id } = useParams()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchMealDetails() {
      setLoading(true)
      setError('')
      setMeal(null)

      try {
        const result = await getMealDetails(id, controller.signal)
        setMeal(result)
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          setError('Unable to load this recipe. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchMealDetails()
    return () => controller.abort()
  }, [id])

  if (loading) {
    return <p className="loading-message" role="status">Loading recipe details...</p>
  }

  if (error || !meal) {
    return (
      <section className="empty-state">
        <p className={error ? 'error-message' : ''} role={error ? 'alert' : undefined}>
          {error || 'Recipe not found.'}
        </p>
        <Link to={`/recipes/${encodeURIComponent(category)}`} className="text-link">
          Back to recipes
        </Link>
      </section>
    )
  }

  const ingredients = []

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim()
    const measure = meal[`strMeasure${i}`]?.trim()

    if (ingredient) {
      ingredients.push({ ingredient, measure })
    }
  }

  const categoryPath = `/recipes/${encodeURIComponent(meal.strCategory || category)}`

  return (
    <section className="content-section recipe-section">
      <Link to={categoryPath} className="back-link">
        ← Back to {meal.strCategory || 'recipes'}
      </Link>

      <div className="recipe-heading">
        <p className="eyebrow">{meal.strArea || 'The Recipe Collection'}</p>
        <h1>{meal.strMeal}</h1>
        {meal.strCategory && <p>{meal.strCategory}</p>}
      </div>

      <div className="recipe-layout">
        <div className="recipe-photo">
          <img src={meal.strMealThumb} alt={meal.strMeal} />
        </div>

        <div className="ingredients-panel">
          <h2>Ingredients</h2>
          {ingredients.length === 0 ? (
            <p>Ingredient details are not available for this recipe.</p>
          ) : (
            <ul>
              {ingredients.map((item, index) => (
                <li key={`${item.ingredient}-${index}`} className="ingredient-row">
                  <span className="ingredient-name">{item.ingredient}</span>
                  <span className="ingredient-measure">{item.measure || 'As needed'}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="instructions-panel">
        <h2>Cooking instructions</h2>
        <p>{meal.strInstructions || 'Instructions are not available for this recipe.'}</p>
      </div>

      <div className="recipe-links">
        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-video"
          >
            Watch cooking video <span aria-hidden="true">↗</span>
          </a>
        )}
        {meal.strSource && (
          <a
            href={meal.strSource}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Original recipe source <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </section>
  )
}

export default RecipeDetails
