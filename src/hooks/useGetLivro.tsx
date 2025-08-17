import axios from "axios"
import { useEffect, useState } from "react"

interface livro {
    id: number,
    titulo: string,
    autor: string,
    genero: string,
    preco: number,
    sinopse: string,
    capa: string
}

export default function useGetLivroInd(id: number) {
    const [livros, setLivros] = useState<livro[] | null>(null);
    
    useEffect(() => {
        const fetchLivro = async () => {
            try {
                const response = await axios.get<livro[]>(`http://localhost:3000/livros?id=${id}`);
                
                
                setLivros(response.data);

            } catch (error) {
                console.error('Algo deu errado ao carregar o livro: ', error);
               
                setLivros([]);
            }
        };

        
        if (id) {
            fetchLivro();
        } else {
            setLivros([]);
        }

    }, [id]);
    
    return { livros };
}
