import { useState, useEffect } from "react"
import StarshipCard from "./components/StarshipCard/StarshipCard"
import StarshipList from "./components/StarshipList/StarshipList"
import StarshipSearch from "./components/StarshipSearch/StarshipSearch"
import { getData } from "./services/starshipService"

const App = () => {

  const [starshipsData, setStarshipsData] = useState([])
  const [displayedStarships, setDisplayedStarships] = useState([])

  useEffect(() => {
      async function fetchStarships() {
      const result = await getData()
      setStarshipsData(result)
      setDisplayedStarships(result)
    }

    fetchStarships()
  }, [])

  const handleSearch = (searchTerm) => {

    const filteredShips = starshipsData.filter((ship) => {
      return ship.name.toLowerCase().includes(searchTerm.toLowerCase())
    })

    setDisplayedStarships(filteredShips)
  }

  const handleReset = () => (
    handleSearch("")
  )

  return (
    <>
      <h2>Hello World</h2>
      <StarshipSearch onSearch={handleSearch} onReset={handleReset} resultsCount={displayedStarships}/>
      <StarshipList displayedStarships={displayedStarships}/>
    </>
    
  )
}

export default App