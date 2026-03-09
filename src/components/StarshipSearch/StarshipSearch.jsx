import { useState } from 'react'

const StarshipSearch = ({ onSearch, onReset, resultsCount }) => {

    const [searchTerm, setSearchTerm] = useState("")
    const [prevSearchTerm, setPrevSearchTerm] = useState("")

    const handleChange = (event) => (
        setSearchTerm(event.target.value)
    )

    const handleSubmit = (event) => {
        event.preventDefault()
        onSearch(searchTerm)
        setPrevSearchTerm(searchTerm)
        setSearchTerm("")
    }

    return (
        <>
            <p>Results : {resultsCount.length}</p>
            <p>
                {prevSearchTerm ? `Last Search: ${prevSearchTerm}`
                : "Search for a starship"}
            </p>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Search Ships">Search Ships</label>

                <input
                    type="text"
                    value={searchTerm}
                    onChange={handleChange}                   
                />
                <button type="submit">Search</button>
                <button onClick={onReset}>Reset</button>
            </form>
        </>
    )
}

export default StarshipSearch