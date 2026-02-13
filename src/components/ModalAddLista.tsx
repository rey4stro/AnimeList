import { useEffect, useState } from "react";
import styles from "../css/ModalAddLista.module.css";

interface Props {
  onAddLista: (nombre: string, imgUrl: string) => void;
  onEditLista: (id: string, nombre: string, imgUrl: string) => void;
  onCancelar: () => void;
  isEdit?: boolean;
  idEdit?: string;
  nameEdit?: string;
  imgUrlEdit?: string;
}

const ModalAddLista = ({
  onAddLista,
  onCancelar,
  onEditLista,
  isEdit = false,
  idEdit = "",
  nameEdit = "",
  imgUrlEdit = "",
}: Props) => {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [id, setId] = useState("");

  useEffect(() => {
    if (isEdit) {
      setId(idEdit);
      setName(nameEdit);
      setUrl(imgUrlEdit);
    }
  }, []);

  const nuevaLista = () => {
    if (name == "") {
      alert("Debe Asignar un nombre a la lista");
      return;
    }
    onAddLista(name, url);
    setName("");
    setUrl("");
  };

  const ActualizarLista = () => {
    if (name == "") {
      alert("Debe Asignar un nombre a la lista");
      return;
    }
    onEditLista(id, name, url);
    setId("");
    setName("");
    setUrl("");
  };

  return (
    <div className={styles.contenedor}>
      <div className={styles.formulario}>
        <label htmlFor="">Nombre</label>
        <input
          type="text"
          name=""
          id="nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nueva lista"
        />
        <label htmlFor="">Imagen Url</label>
        <input
          type="text"
          name=""
          id="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="htttp://imagenurl.png"
        />
        <div className={styles.contBotones}>
          {isEdit ? (
            <button
              className={styles.botonAct}
              onClick={() => ActualizarLista()}
            >
              Actualizar
            </button>
          ) : (
            <button className={styles.botonAct} onClick={() => nuevaLista()}>
              Agregar
            </button>
          )}
          <button className={styles.botonCan} onClick={() => onCancelar()}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalAddLista;
