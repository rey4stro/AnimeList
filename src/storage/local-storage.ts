import type { Anime } from "../interfaces/anime-interface";
import type { Lista } from "../interfaces/listas-iterface";



export const leerIDActual = async (): Promise<number | undefined> => {
    try {
        const response = await localStorage.getItem("id");
        if (response) {
            return parseInt(response) + 1
        } else {
            return 1;
        }
    } catch (error) {
        console.log("Error leer ID actual ", error)
    }
}


export const guardarIDactual = async () => {
    try {
        const response = await leerIDActual();
        let id = 1;
        if (response) {
            id = response;
        }
        localStorage.setItem("id", id.toString())
    } catch (error) {
        console.log("Error guardar ID actual ", error)
    }
}


export const leerListas = async (): Promise<Lista[] | null | undefined> => {
    try {
        const response = await localStorage.getItem('listas');

        return response != null ? (JSON.parse(response) as Lista[]) : null;
    } catch (e) {
        console.log('Error leer listas ', { e })
    }
}
export const leerLista = async (id: string): Promise<Lista | null | undefined> => {
    try {
        const response = await leerListas();
        if (response) {
            const listafil = response.find((lista) => lista.id == id);
            if (listafil) {
                return listafil;
            }
        }
    } catch (error) {
        console.log("Error leer lista : ", error)
    }
}

export const guardarListas = async (listas: Lista[]) => {
    try {
        if (listas) {
            localStorage.setItem("listas", JSON.stringify(listas))
        }
    } catch (error) {
        console.log("Error en guardar listas: ", error);
    }

}

export const guardarLista = async (lista: Lista) => {
    try {

        let listasGuardadas: Lista[] = [];

        let reponse = await leerListas();

        if (reponse) {
            listasGuardadas = reponse
        }
        listasGuardadas.push(lista)

        localStorage.setItem("listas", JSON.stringify(listasGuardadas))
    } catch (error) {
        console.log("Error en guardar Lista", error)
    }
}


export const leerAnimesLista = async (id: string): Promise<Anime[] | undefined> => {

    try {

        const response = await localStorage.getItem(id);
        if (response) {
            return JSON.parse(response);
        }


    } catch (error) {
        console.log("Error leer animes lista : ", error)
    }
}

export const guardarAnimeLista = async (id: string, animes: Anime) => {
    try {
        if (id !== "" && animes) {
            console.log("guardar anime lista")
            let animesGuardados: Anime[] = [];
            const response = await leerAnimesLista(id);
            if (response) {
                animesGuardados = response;
            }

            if (!animesGuardados.find((anime) => anime.mal_id == animes.mal_id)) {
                animesGuardados.push(animes)
            }

            localStorage.setItem(id, JSON.stringify(animesGuardados))
        }

    } catch (error) {
        console.log("Error guardar animes en lista : ", error)
    }
}

export const borrarAnimeLista = async (lista_id: string, mal_id: number) => {

    try {
        const response = await leerAnimesLista(lista_id);
        let newList: Anime[] = []
        if (response) {
            const list: Anime[] = response.filter((anime) => anime.mal_id !== mal_id);
            if (list) {
                await localStorage.setItem(lista_id, JSON.stringify(list))
            }
            else {
                await localStorage.setItem(lista_id, JSON.stringify(newList))
            }
        }
    } catch (error) {
        console.log("Error borrar anime lista : ", error)
    }

}