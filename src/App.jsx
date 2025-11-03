import './App.css'
import logo from './assets/pokemon-emblem.jpg';
import Button from "./components/button/Button.jsx";
import {useEffect, useState} from "react";
import axios from "axios";
import Card from "./components/card/Card.jsx";
import {toast} from "react-toastify";
import Spinner from "./components/spinner/Spinner.jsx";

function App() {

    const [pokemonList, setPokemonList] = useState([]);
    const [offset, setOffset] = useState(0);
    const [totalCount, setTotalCount] = useState(0);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const limit = 20;

    useEffect(() => {

        const controller = new AbortController();
        const signal = controller.signal;

        async function fetchPokemons() {
            setLoading(true);
            try {
                const response = await axios.get(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`, {signal});
                const data = response.data;

                setTotalCount(data.count);

                const details = await Promise.all(
                    data.results.map(async (pokemon) => {
                        try {
                            const {data: detail} = await axios.get(pokemon.url, {signal});
                            return detail
                        } catch (error) {
                            if (axios.isCancel(error)) return null;
                            toast("Kon niet alle pokemons ophalen!", {autoClose: 3000, position: "top-center"});
                            return null;
                        }
                    }));

                setPokemonList(details);
            } catch (error) {
                if (!axios.isCancel(error)) {
                    setError("Kon lijst van Pokemons niet ophalen!");
                }
            } finally {
                setLoading(false);
            }
        }

        fetchPokemons();

        return function cleanup() {
            controller.abort();
        }
    }, [offset]);

    const nextPage = () => setOffset(offset + limit);
    const prevPage = () => setOffset(Math.max(offset - limit, 0));

    return (
        <div className="container">
            <nav>
                <img className="image-logo" src={logo} alt="pokemon"/>
            </nav>
            <main>
                <section className="buttons-wrapper">
                    <Button type="button"
                            label="Vorige"
                            onClick={prevPage}
                            disabled={offset === 0}
                            className={offset === 0 ? "button-disabled" : "button-default"}
                    />
                    <Button type="button"
                            label="Volgende"
                            onClick={nextPage}
                            disabled={offset + limit >= totalCount}
                            className={offset + limit >= totalCount ? "button-disabled" : "button-default"}
                    />
                </section>

                {error ? (
                    <p className="error-message">{error}</p>
                ) : loading ? (
                    <Spinner/>
                ) : (
                    <section className="cards-wrapper">
                        {pokemonList.filter(Boolean).map((pokemon) => (
                            <Card key={pokemon.id} pokemon={pokemon}/>
                        ))}
                    </section>
                )}
            </main>
        </div>
    )
}

export default App
