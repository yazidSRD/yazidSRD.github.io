import * as Musics from "/json/musics.js";
import * as Images from "/json/images.js";
import * as Artists from "/json/artists.js";

export function GetMusics() {
    return Musics.Data;
}

export function GetImage(id) {
    return `/files/images/${Images.Data[id].Src}`
}

export function GetArtist(id) {
    return Artists.Data[id];
}