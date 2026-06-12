import  { useState, useEffect } from 'react'
import styles from './search.module.css'

const URL = "https://api.spoonacular.com/recipes/complexSearch"
const API_KEY = "7baf9edb70ca457dad8fa09fe4ea117c"

export default function Search({ foodData, setFoodData }) {
   const [query, setQuery] = useState('pizza');

   useEffect(() => {
      async function fetchFood() {
        const res = await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`)
        const data = await res.json()
        //  console.log(data.results);
         setFoodData(data.results)
      }
      fetchFood()
   }, [query])
  return (
    <div className={styles.searchContainer}>
      <input className={styles.input}
        value={query}
        type="text"
        placeholder="Search..."
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  )
}