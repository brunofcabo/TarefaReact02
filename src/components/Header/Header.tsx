import { Link } from "react-router-dom"
import styles from "./styles.module.css"
import logo from "../../assets/iconeLogo.png"
import profile from "../../assets/iconeUsuario.png"
import shop from "../../assets/iconeCarrinho.png"

export default function Header(){
    return(
        <header className={styles.header}>
            <nav className={styles.links}>
                <Link to="/livraria/home"> <img src={logo} id={styles.logo}/></Link>
                
                <div className={styles.icones}>
                    <Link to="/" className={styles.img}> <img src={profile}/> </Link>
                    <Link to="/" className={styles.img}> <img src={shop}/> </Link>
                </div>
            </nav>
        </header>
    )
}