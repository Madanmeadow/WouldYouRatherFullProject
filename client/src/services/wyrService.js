export async function getWyrQuestion() {
  const response = await fetch('http://localhost:3000/wyr')
  return await response.json()
}

