import { useEffect, useState } from "react";
import styles from "../css/ListaInfo.module.css";
import type { Lista } from "../interfaces/listas-iterface";

interface Props {
  lista: Lista;
  onDelete: (id: string) => {};
  onEdit: (id: string, name: string, imageUrl: string) => {};
}

const ListaInfo = ({ lista, onEdit, onDelete }: Props) => {
  const [editando, setEditando] = useState(false);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    setName(lista.name);
  }, []);

  const onEditar = () => {
    setEditando(false);
    setImageUrl("");
    onEdit(
      lista.id,
      name == "" ? lista.name : name,
      imageUrl == "" ? lista.image_url! : imageUrl,
    );
  };

  const onBorrar = () => {
    onDelete(lista.id);
  };

  return (
    <div className={styles.contenedor}>
      <img src={lista.image_url} alt={lista.image_url} />
      {editando ? (
        <div className={styles.contInput}>
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            name="imagUrl"
            id="imagUrl"
            placeholder="Imagen Url (opcional)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          <button onClick={() => onEditar()}>Aceptar</button>
        </div>
      ) : (
        <div className={styles.contInfo}>
          <span className={styles.titulo}>{lista.name}</span>
          <div className={styles.contBotones}>
            <button onClick={() => onBorrar()}>Borrar</button>
            <button onClick={() => setEditando(true)}>Editar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaInfo;
