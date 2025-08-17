import banner from "../../assets/fotoBanner.png"
import FileiraLivros from "../../components/FileiraLivros/FileiraLivros"
import styles from "./styles.module.css"

const generos = [
    "Best-sellers",
    "Clássicos",
    "Infantil",
    "Fantasia",
    "Suspense",
    "Distopia",
    "Ficção Científica",
  ];

export default function Home(){
    return(
        <div className={styles.mainHome}>
            <img src={banner} id={styles.banner}/>

            {generos.map((genero) => (
                <FileiraLivros 
                   genero={genero} 
                />
            ))}
            
        </div>
    )
}