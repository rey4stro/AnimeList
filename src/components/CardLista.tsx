import type { Lista } from "../interfaces/listas-iterface";
import styles from "../css/CardLista.module.css";
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";

interface Props {
  lista: Lista;
  onBorrar: (id: string) => void;
  onEdit: (id: string, name: string, imgUrl: string) => void;
  listaSelect: (lista: Lista) => void;
}

const CardLista = ({ lista, onBorrar, onEdit, listaSelect }: Props) => {
  return (
    <div onClick={() => listaSelect(lista)} className={styles.contenedor}>
      <div className={styles.contBotones}>
        <div
          onClick={() => onEdit(lista.id, lista.name, lista.image_url!)}
          className={styles.edit}
        >
          <MdModeEdit />
        </div>
        <div onClick={() => onBorrar(lista.id)} className={styles.delete}>
          <MdDelete />
        </div>
      </div>
      <img className={styles.imagen} src={lista.image_url} alt="No imagen" />
      <div className={styles.contInfo}>
        <span className={styles.name}>{lista.name}</span>
      </div>
    </div>
  );
};

export default CardLista;
