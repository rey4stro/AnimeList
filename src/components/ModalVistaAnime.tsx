import styles from "../css/ModalVistaAnime.module.css";
import type { Anime, CharacterData } from "../interfaces/anime-interface";
import { MdCancel } from "react-icons/md";
import { GoDotFill } from "react-icons/go";
import { FaStar } from "react-icons/fa";
import { CiTextAlignLeft } from "react-icons/ci";
import { useEffect, useState } from "react";
import { MdPerson3 } from "react-icons/md";

interface Props {
  mostrar: () => void;
  anime: Anime | undefined;
}

const ModalVistaAnime = ({ mostrar, anime }: Props) => {
  const [personajes, setPersonajes] = useState<CharacterData[]>();

  const obtenerPersonajes = async () => {
    try {
      const response = await fetch(
        `https://api.jikan.moe/v4/anime/${anime?.mal_id}/characters`,
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(data.data);

      if (data) {
        setPersonajes(data.data);
      }
    } catch (e) {
      console.error("Error fetching data: ", e);
    }
  };
  useEffect(() => {
    obtenerPersonajes();
  }, []);

  return (
    <div className={styles.contenedor}>
      <div className={styles.contAnime}>
        <div className={styles.btnSalir} onClick={mostrar}>
          <MdCancel />
        </div>
        {anime && (
          <div className={styles.contHeader}>
            <img
              className={styles.cover}
              src={anime.images.jpg.large_image_url}
            />
            <img
              className={styles.imagen}
              src={anime.images.jpg.large_image_url}
            />
            <div className={styles.contHeaderInfo}>
              <div className={styles.contCategorias}>
                {anime.genres &&
                  anime.genres.map((genre) => (
                    <span className={styles.categoria}>{genre.name}</span>
                  ))}
                <div className={styles.puntuacion}>
                  <FaStar />
                  <span>{anime.score}</span>
                </div>
              </div>
              <span className={styles.titulo}>{anime.title}</span>
              <div className={styles.contInfo}>
                <span className={styles.subTitle}>{anime.status}</span>
                <GoDotFill />
                <span className={styles.subTitle}>
                  {anime.episodes} Episodios
                </span>
                <GoDotFill />
                <span className={styles.subTitle}>{anime.type}</span>
                <GoDotFill />
                <span className={styles.subTitle}>{anime.year}</span>
              </div>
            </div>
          </div>
        )}

        <div className={styles.contInformacion}>
          {anime && (
            <div className={styles.contSynopsis}>
              <span className={styles.synopsisTitulo}>
                <CiTextAlignLeft /> synopsis
              </span>
              <span className={styles.synopsis}>{anime.synopsis}</span>
            </div>
          )}

          {anime && (
            <div className={styles.contDetalles}>
              <span className={styles.detallesTitulo}>Detalles</span>
              {anime.status && (
                <div className={styles.contDescripcion}>
                  <span className={styles.detallesItem}>Estado</span>
                  <span className={styles.detallesDescripcion}>
                    {anime.status}
                  </span>
                </div>
              )}
              {anime.season && (
                <div className={styles.contDescripcion}>
                  <span className={styles.detallesItem}>Temporada</span>
                  <span className={styles.detallesDescripcion}>
                    {anime.season}
                  </span>
                </div>
              )}
              {anime.rating && (
                <div className={styles.contDescripcion}>
                  <span className={styles.detallesItem}>Clasificacion</span>
                  <span className={styles.detallesDescripcion}>
                    {anime.rating}
                  </span>
                </div>
              )}
              {anime.type && (
                <div className={styles.contDescripcion}>
                  <span className={styles.detallesItem}>Tipo</span>
                  <span className={styles.detallesDescripcion}>
                    {anime.type}
                  </span>
                </div>
              )}
              {anime.duration && (
                <div className={styles.contDescripcion}>
                  <span className={styles.detallesItem}>Duracion</span>
                  <span className={styles.detallesDescripcion}>
                    {anime.duration}
                  </span>
                </div>
              )}
            </div>
          )}

          {anime && (
            <div className={styles.contCaracterDetalles}>
              <span className={styles.synopsisTitulo}>
                <MdPerson3 /> Personajes Principales
              </span>
              <div className={styles.contCaracters}>
                {personajes && personajes.length > 0 && (
                  <div className={styles.contPersonajes}>
                    {personajes.map((personaje: CharacterData, index) => (
                      <div>
                        {index < 14 && (
                          <div className={styles.contPersonaje}>
                            <img
                              className={styles.personaje}
                              key={index}
                              src={personaje.character.images.jpg.image_url}
                            ></img>
                            <span className={styles.name}>
                              {personaje.character.name}
                            </span>
                            <span className={styles.role}>
                              {personaje.role}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                <div className={styles.gridCaracters}></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalVistaAnime;
