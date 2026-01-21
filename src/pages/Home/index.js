
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { Link } from "react-router-dom";
import './home.css';



function Home(){
    const [filmes, setFilmes] = useState([]);
    const [loading, setLoading] = useState([true]);

    useEffect(() => {
        async function loadFilmes() {
            const response = await api.get("movie/now_playing?", {
                params: {
                    api_key: "b2f041eb0494dac2fc2e2f445847bd9f",
                    language: "pt-BR",
                    page: 1,
                }
            })

            //console.log(response.data.result.slice(0,10));
            setFilmes(response.data.results.slice(0, 10));
            setLoading(false)
        }

        loadFilmes();

    }, [])


    if (loading) {
        return (
            <div className='carregando'>
                <h1>Carregando filmes...</h1>
            </div>
        )
    }

    return (
        <div className='container'>
            <div className='lista-filmes'>
                <h1>Jesus é o caminho</h1>
                {filmes.map((filme) => {
                    return (
                        <article key={filme.id}>
                            <strong>{filme.title}</strong>
                            <img src={`https://image.tmdb.org/t/p/original/${filme.poster_path}`} alt='filme.title' />
                            <Link to={`/filme/${filme.id}`}>Acessar</Link>
                            <p>{filme.overview}</p>
                        </article>
                    )
                })}

            </div>
        </div>
    )
}

export default Home;