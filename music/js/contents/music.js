import * as Bdd from "/music/js/bdd.js";

document.head.insertAdjacentHTML(
    "afterbegin",
    '<link rel="stylesheet" href="css/contents/music.css">'
);

export class Music {
    constructor(id, name, imageId, src, artistsId) {
        this.id         = id;
        this.name       = name;
        this.imageId    = imageId;
        this.src        = src;
        this.artistsId  = artistsId;

        this.Div    = document.createElement("div");
        this.Div.classList.add("contentMusic");

        {
            let div = document.createElement("div");
            div.classList.add("cover");
            this.Div.append(div);

            let img = document.createElement("img");
            img.src = Bdd.GetImage(this.imageId);
            div.append(img);
        }

        {
            let div = document.createElement("div");
            div.classList.add("title");
            this.Div.append(div);

            {
                let span        = document.createElement("span");
                span.innerHTML  = this.name;
                div.append(span);
            }

            {
                let span        = document.createElement("span");
                span.innerHTML  = Bdd.GetArtist(this.artistsId[0]).Name;
                div.append(span);
            }
        }

        {
            let div = document.createElement("div");
            div.classList.add("play");
            this.Div.append(div);

            let img = document.createElement("img");
            img.src = "/icons/play.png";
            div.append(img);
        }
    }

    SetParent(parent) {
        parent.append(this.Div);
    }
}