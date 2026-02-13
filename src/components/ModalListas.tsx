import styles from "../css/ModalListas.module.css";

import { IoIosCloseCircleOutline } from "react-icons/io";
import type { Lista } from "../interfaces/listas-iterface";

interface Props {
  mostrar: () => void;
  listas: Lista[];
  onAgregarLista: (id: string) => void;
}

const ModalListas = ({ mostrar, listas, onAgregarLista }: Props) => {
  return (
    <div className={styles.contenedor}>
      <div onClick={mostrar} className={styles.contSalir}>
        <IoIosCloseCircleOutline />
      </div>
      {listas.length > 0 ? (
        <div className={styles.contListas}>
          {listas.map((lista) => (
            <div
              className={styles.contLista}
              onClick={() => onAgregarLista(lista.id)}
            >
              <span className={styles.listaTitulo}>{lista.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.contLista}>
          <span className={styles.listaTitulo}>No hay listas</span>
        </div>
      )}
    </div>
  );
};

export default ModalListas;
