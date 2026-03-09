import StarshipCard from "../StarshipCard/StarshipCard"

const StarshipList = ({ displayedStarships }) => {

    return (
        <>
            <h2>Starship List</h2>
            <ul>              
                {displayedStarships.map((ship) => (              
                        <StarshipCard key={ship.name} starship={ship}/>                
                ))}
            </ul>
        </>
    )
}

export default StarshipList