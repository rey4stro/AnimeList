import type { Anime } from "../interfaces/anime-interface";
import styles from "../css/CardMalAnime.module.css";
import ModalListas from "./ModalListas";
import { useState } from "react";
import type { Lista } from "../interfaces/listas-iterface";

import { FaExchangeAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

interface Props {
  anime: Anime;
  tipo: "malAnimes" | "Animes";
  listas: Lista[];
  onAgregar?: (id: string, anime: Anime) => void;
  onCambiar?: (id_new_list: string, anime: Anime) => void;
  onBorrar?: (anime: Anime) => void;
  mostrarDetalles: (anime: Anime) => void;
}

const CardMalAnime = ({
  anime,
  tipo,
  onAgregar,
  onBorrar,
  onCambiar,
  mostrarDetalles,
  listas,
}: Props) => {
  const [mostrarModal, setMostrarModal] = useState(false);
  const [isCambio, setIsCambio] = useState(false);

  const onDelete = () => {
    if (onBorrar) {
      onBorrar(anime);
    }
  };

  const onAdd = (id: string) => {
    setMostrarModal(false);
    if (isCambio) {
      if (anime && onCambiar) {
        onCambiar(id, anime);
      }
    } else {
      if (anime && onAgregar) {
        onAgregar(id, anime);
      }
    }

    setIsCambio(false);
  };

  const cambio = () => {
    setMostrarModal(true);
    setIsCambio(true);
  };

  return (
    <div className={styles.contenedor}>
      {mostrarModal && (
        <ModalListas
          mostrar={() => setMostrarModal(false)}
          listas={listas}
          onAgregarLista={onAdd}
        />
      )}

      {tipo == "malAnimes" ? (
        <div className={styles.contBotones}>
          <button
            onClick={() => mostrarDetalles(anime)}
            className={styles.btnDetalles}
          >
            Ver Detalles
          </button>
          <button
            onClick={() => setMostrarModal(true)}
            className={styles.btnAgregar}
          >
            Agregar a lista
          </button>
        </div>
      ) : (
        <div className={styles.contBotones}>
          <button
            onClick={() => mostrarDetalles(anime)}
            className={styles.btnDetalles}
          >
            Ver Detalles
          </button>
          <div className={styles.contBotonesCambiar}>
            <div onClick={() => cambio()} className={styles.btnCambiar}>
              <FaExchangeAlt />
            </div>
            <div onClick={() => onDelete()} className={styles.btnBorrar}>
              <MdDelete />
            </div>
          </div>
        </div>
      )}
      <div>
        <img className={styles.imagen} src={anime.images.jpg.image_url} />
        <span className={styles.titulo}>{anime.title}</span>
      </div>
    </div>
  );
};

export default CardMalAnime;
