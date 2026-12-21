import * as Musics from "/music/json/musics.js";
import * as Images from "/music/json/images.js";
import * as Artists from "/music/json/artists.js";

export function GetMusics() {
    return Musics.Data;
}

export function GetImage(id) {
    return `/music/files/images/${Images.Data[id].Src}`
}

export function GetArtist(id) {
    return Artists.Data[id];
}
