const API_ROOT = 'https://www.themealdb.com/api/json/v1/1'

async function fetchCollection(endpoint, key, signal) {
  const response = await fetch(`${API_ROOT}/${endpoint}`, { signal })

  if (!response.ok) {
    throw new Error(`TheMealDB request failed (${response.status}).`)
  }

  const data = await response.json()
  const collection = data?.[key]

  if (collection !== null && !Array.isArray(collection)) {
    throw new Error(`TheMealDB returned an invalid ${key} response.`)
  }

  return collection || []
}

export function getCategories(signal) {
  return fetchCollection('categories.php', 'categories', signal)
}

export function getCategoryMeals(category, signal) {
  const query = new URLSearchParams({ c: category })
  return fetchCollection(`filter.php?${query}`, 'meals', signal)
}

export async function getMealDetails(id, signal) {
  const query = new URLSearchParams({ i: id })
  const meals = await fetchCollection(`lookup.php?${query}`, 'meals', signal)
  return meals[0] || null
}
