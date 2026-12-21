import * as Bdd from "/music/js/bdd.js";
import * as ContentMusic from "/music/js/contents/music.js";

const Div   = document.createElement("div");

export function Init() {
    document.head.insertAdjacentHTML(
        "afterbegin",
        '<link rel="stylesheet" href="css/library.css">'
    );

    CreateDiv();
}

function CreateDiv() {
    Div.id = "library";


}

export function Open() {
    document.querySelector("body").append(Div);

    let musics = Bdd.GetMusics();
    
    let music = musics[0];

    {
        const contentMusic = new ContentMusic.Music(music.Id, music.Name, music.ImageId, music.Src, music.ArtistsId);

        contentMusic.SetParent(Div);
    }

    {
        const contentMusic = new ContentMusic.Music(music.Id, music.Name, music.ImageId, music.Src, music.ArtistsId);

        contentMusic.SetParent(Div);
    }
}

export function Close() {
    Div.remove();
}