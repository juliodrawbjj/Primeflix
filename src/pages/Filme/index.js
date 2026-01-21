import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Api from '../../services/api';
import './filme.css';
import { toast } from 'react-toastify';

function Filme() {
    const { id } = useParams();
    const navigate = useNavigate(0);

    const [filme, setFilme] = useState ({});
    const [loading, setLoading] = useState (true);

    useEffect(() => {
        async function loadFilme(){
            await Api.get(`/movie/${id}`, {
                params:{
                    api_key: "b2f041eb0494dac2fc2e2f445847bd9f",
                    language: "pt-BR",
                }
            })
            .then((response)=>{
                setFilme(response.data);
                setLoading(false);
            })
            .catch(()=>{
                console.log("Filme não encontrado")
                navigate("/", {replace: true});
                return;
            })
        }

        loadFilme();

        return () => {
            console.log('COMPONENTE FOI DESMONTADO')
        }

    }, [navigate, id])

    function salvarFilme(){
        const minhaLista = localStorage.getItem("@primeflix");

        let filmesSalvos = JSON.parse(minhaLista) || [];

        const hasFilme = filmesSalvos.some( (filmesSalvo) => filmesSalvo.id === filme.id);

        if(hasFilme){
            toast.warn('Você já possui esse filme salvo na lista!');
            return;
        }
        filmesSalvos.push(filme);
        localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
        toast.success('Filme adicionado à lista de favoritos');



    }

    if(loading){
        return(
            <div className='filme-info'>
                <h1>Carregando Filmes...</h1>
            </div>
        
        )
    }

    return (
        <div className='filme-info'>
            <h1>{filme.title}</h1>
            <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title}/>
            <h3>Sinopse</h3>
            <span>{filme.overview}</span>

            <strong>Avaliação: {filme.vote_average} / 10</strong>

            <div className='area-buttons'>
                <button onClick={salvarFilme}>Salvar</button>
                <button>
                    <a href={`https://youtube.com/results?search_query=${filme.title} trailer`} target='blank' rel='external'>
                        Trailer
                    </a>
                </button>
            </div>
        </div>
    )
}

export default Filme;