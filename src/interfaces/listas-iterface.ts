import type { Anime } from "./anime-interface";




export interface Lista {
    id: string,
    name: string,
    image_url?: string,
    animes?: Anime[]
}

export interface Listas {
    listas?: Lista[]
}