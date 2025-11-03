import './Card.css';

function Card({pokemon}) {

    const moves = pokemon.moves?.length ?? 0;
    const abilities = pokemon.abilities?.map(a => a.ability.name) || [];

    return (
        <article className="card">
            <h2>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
            <img className="image-pokemon" src={pokemon.sprites?.other?.["official-artwork"]?.front_default}
                 alt={pokemon.name}/>
            <p><span className="bold">Moves:</span> {moves}</p>
            <p><span className="bold">Weight:</span> {pokemon.weight}</p>
            <div className="list-wrapper">
                <p className="bold">Abilities:</p>
                <ul className="abilities-list">
                    {abilities.map((ability, index) => (
                        <li className="abilities-list-item" key={index}>{ability}</li>
                    ))}
                </ul>
            </div>
        </article>
    )
}

export default Card;