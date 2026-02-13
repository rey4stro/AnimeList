import styles from "../css/NavBar.module.css";

interface Props {
  listaSelect: boolean;
  onPress: () => void;
}

const NavBar = ({ listaSelect, onPress }: Props) => {
  return (
    <div className={styles.contenedor}>
      <span className={styles.titulo}>AnimeList</span>
      <div className={styles.contBotones}>
        <button
          onClick={onPress}
          className={styles[listaSelect ? "botonAct" : "botonDes"]}
        >
          Mi listas
        </button>
        <button
          onClick={onPress}
          className={styles[listaSelect ? "botonDes" : "botonAct"]}
        >
          buscar Anime
        </button>
      </div>
    </div>
  );
};

export default NavBar;
