import { useEffect, useState } from "react";
import type { Lista } from "../interfaces/listas-iterface";
import {
  borrarAnimeLista,
  guardarAnimeLista,
  guardarIDactual,
  guardarLista,
  guardarListas,
  leerAnimesLista,
  leerIDActual,
  leerListas,
} from "../storage/local-storage";

import styles from "../css/Home.module.css";
import NavBar from "../components/NavBar";
import CardMalAnime from "../components/CardMalAnime";
import type { Anime } from "../interfaces/anime-interface";
import ModalAddLista from "../components/ModalAddLista";
import CardLista from "../components/CardLista";

import { FaSearch } from "react-icons/fa";
import { RiAddLargeLine } from "react-icons/ri";
import { PiEmptyDuotone } from "react-icons/pi";
import ModalVistaAnime from "../components/ModalVistaAnime";

const Home = () => {
  const [listas, setListas] = useState<Lista[]>([]);
  const [isList, setItLIst] = useState(true);
  const [buscarMal, setBuscarMal] = useState("");
  const [malAnimes, setMalAnimes] = useState<Anime[]>();
  const [animesLista, setAnimesListas] = useState<Anime[]>();
  const [listaSelect, setListaSelect] = useState<Lista>();
  const [newLista, setNewLista] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [idEdit, setIdEdit] = useState("");
  const [nameEdit, setNameEdit] = useState("");
  const [ulrEdit, setUrlEdit] = useState("");
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [anime, setAnime] = useState<Anime>();
  const [isLoading, setIsLoading] = useState(false);

  const obtenerListas = async () => {
    const response = await leerListas();

    if (response) {
      setListas(response);
    }
  };

  useEffect(() => {
    obtenerListas();
  }, []);

  const obtenerAnimes = async () => {
    setIsLoading(true);
    if (listaSelect) {
      const response = await leerAnimesLista(listaSelect.id);
      if (response) {
        setAnimesListas(response);
      } else {
        const newAnimes: Anime[] = [];
        setAnimesListas(newAnimes);
      }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    obtenerAnimes();
  }, [isList, listaSelect]);

  const guardarListaLocal = async (name: string, imagenUrl: string) => {
    if (!name) {
      alert("Debe agregar un nombre");
      return;
    }

    const id = await leerIDActual();

    const newlista: Lista = {
      name: name,
      id: id ? id.toString() : "1",
      image_url:
        imagenUrl === ""
          ? `https://picsum.photos/seed/${Math.random()}/800/450`
          : imagenUrl,
    };
    await guardarIDactual();
    await guardarLista(newlista);
    await obtenerListas();
    setNewLista(false);
  };

  const cambiarVista = () => {
    console.log("presiono");
    setItLIst(!isList);
  };

  const buscarAnimeMal = async () => {
    setIsLoading(true);

    if (buscarMal == "") {
      alert("Ingrese un nombre");
      return;
    }

    try {
      const response = await fetch(
        `https://api.jikan.moe/v4/anime?q=${buscarMal}&limit=25`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = (await response.json()) as { data: Anime[] };

      if (data) {
        setMalAnimes(data.data);
      }
    } catch (e) {
      console.error("Error fetching data: ", e);
    }
    setIsLoading(false);
  };

  const onDelete = async (id: string) => {
    console.log("Borrando el elemento");
    const response = await leerListas();
    if (response) {
      const newlista = response.filter((lista) => lista.id !== id.toString());
      await guardarListas(newlista);
      alert("Se acaba de borrar la lista");
      obtenerListas();
    } else {
      return;
    }
  };

  const onDeleteAnime = async (anime: Anime) => {
    if (anime && listaSelect) {
      await borrarAnimeLista(listaSelect.id, anime.mal_id);

      alert(`Se borro ${anime.title} de ${listaSelect.name}`);
    } else {
      return;
    }
    obtenerAnimes();
  };

  const onEdit = async (id: string, editName: string, editImageUrl: string) => {
    const response = await leerListas();
    if (response) {
      const index = response.findIndex((lista) => lista.id == id);
      response[index].name = editName !== "" ? editName : response[index].name;
      response[index].image_url =
        editImageUrl !== "" ? editImageUrl : response[index].image_url;
      await guardarListas(response);
      setListaSelect(response[index]);
      obtenerListas();
    }

    setNewLista(false);
    setIsEdit(false);
  };

  const editarModal = (lista: Lista) => {
    setIdEdit(lista.id);
    setNameEdit(lista.name);
    setUrlEdit(lista.image_url!);
    setNewLista(true);
    setIsEdit(true);
  };

  const agregarAnimeLista = async (idList: string, anime: Anime) => {
    if (idList) {
      await guardarAnimeLista(idList, anime);
      alert(`Anime ${anime.title} Agregado`);
      obtenerAnimes();
    }
  };

  const cambiarAnime = async (id_new_list: string, anime: Anime) => {
    if (id_new_list && anime && listaSelect) {
      await agregarAnimeLista(id_new_list, anime);
      await onDeleteAnime(anime);
    }
  };

  const buscarAnime = async (anime: Anime) => {
    setMostrarDetalles(true);
    setAnime(anime);
  };

  return (
    <div className={styles.contenedor}>
      {mostrarDetalles && (
        <ModalVistaAnime
          anime={anime}
          mostrar={() => setMostrarDetalles(false)}
        />
      )}

      <NavBar listaSelect={isList} onPress={() => cambiarVista()} />

      {/* ----------------Modal Agregar Lista ------------------------------------------------ */}

      {newLista && (
        <ModalAddLista
          onEditLista={onEdit}
          isEdit={isEdit}
          onAddLista={guardarListaLocal}
          onCancelar={() => setNewLista(false)}
          idEdit={idEdit}
          nameEdit={nameEdit}
          imgUrlEdit={ulrEdit}
        />
      )}

      {isList ? (
        <div className={styles.contMiListas}>
          {/* ------------------ Contenedor mis listas -------------- */}
          <div className={styles.contListas2}>
            <div onClick={() => setNewLista(true)} className={styles.addLista}>
              <RiAddLargeLine />
            </div>
            {/* ------------------ Listas -------------- */}
            {listas.length > 0 && (
              <div className={styles.contListas}>
                {listas.map((lista, index) => (
                  <CardLista
                    key={index}
                    lista={lista}
                    onBorrar={onDelete}
                    onEdit={() => editarModal(lista)}
                    listaSelect={() => setListaSelect(lista)}
                  />
                ))}
              </div>
            )}
          </div>
          {/*------------------ Contenedor animes listas ------------------ */}
          <div className={styles.contAnimesLista}>
            {listaSelect && (
              <span className={styles.tituloLista}>{listaSelect.name}</span>
            )}
            {animesLista ? (
              <div>
                {animesLista.length > 0 ? (
                  <div className={styles.gridAnimes}>
                    {animesLista.map((anime) => (
                      <div>
                        <CardMalAnime
                          tipo="Animes"
                          anime={anime}
                          listas={listas}
                          onBorrar={() => onDeleteAnime(anime)}
                          onCambiar={cambiarAnime}
                          mostrarDetalles={buscarAnime}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={styles.contListaVacia}>
                    <div className={styles.listaVacia}>
                      <span>Lista vacia</span>
                      <PiEmptyDuotone />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className={styles.contListaVacia}>
                <div className={styles.listaVacia}>
                  <span>Lista Vacia</span>
                  <PiEmptyDuotone />
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.contBuscarAnimes}>
          {/* ------------ Buscador de animes ---------------------- */}
          <div className={styles.formBuscarAnimes}>
            <input
              type="text"
              name="buscaMal"
              id="buscarMal"
              value={buscarMal}
              placeholder="Ingrese el nombre de un anime"
              onChange={(e) => setBuscarMal(e.target.value)}
            />
            <div
              className={styles.botonBuscar}
              onClick={() => buscarAnimeMal()}
            >
              <FaSearch />
            </div>
          </div>
          {/* ---------------- Animes jikan ------------- */}
          {!isLoading ? (
            <div>
              {malAnimes && (
                <div className={styles.gridAnimes}>
                  {malAnimes.length > 0 && (
                    <div className={styles.gridAnimes}>
                      {malAnimes.map((animes) => (
                        <CardMalAnime
                          tipo="malAnimes"
                          anime={animes}
                          listas={listas}
                          onAgregar={agregarAnimeLista}
                          mostrarDetalles={buscarAnime}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className={styles.spinnerContainer}>
              <span
                className={styles.loader}
                style={{ width: 48, height: 48 }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
