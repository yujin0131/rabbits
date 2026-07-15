export function searchUrl(query) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}

export function recipeQueries(dish) {
  const d = dish.trim()
  return [
    { label: `${d} 황금레시피`, q: `${d} 황금레시피` },
    { label: `백종원 ${d}`, q: `백종원 ${d}` },
    { label: `${d} 간단하게 만들기`, q: `${d} 간단 만들기` },
  ]
}
