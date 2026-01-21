import { useEffect, useState } from 'react';
import { Link} from 'react-router-dom';
import Api from '../../services/api';
import './favoritos.css'
import {toast} from 'react-toastify'


function Favoritos(){
    const [filmes, setFilmes] = useState ([]);

    useEffect (() =>{
        const minhaLista = localStorage.getItem("@primeflix");
        setFilmes(JSON.parse(minhaLista) || [])
    

    }, [])

    function excluirFilme(id){
    let filtroFilmes = filmes.filter((item) => {
        return(
            item.id !== id
        )
    })

    setFilmes(filtroFilmes);
    localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes) )
    toast.success("filme removido com sucesso")
    
    } 

  

   

    return(
        <div className='meus-filmes'>
            <h1>Minha Lista</h1>

            {filmes.length === 0 && <span>Você não possui nenhum filme salvo :(</span>}


            <ul>
                {filmes.map ((item) =>{
                    return(
                        <li key={item.id}>
                            <span>{item.title}</span>
                            <div>
                                <Link to={`/filme/${item.id}`}>Ver detalhes</Link>
                                <button className='excluir' onClick={() => excluirFilme(item.id) }>Excluir</button>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}
export default Favoritos;