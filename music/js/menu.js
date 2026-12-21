// import * as Style from "./style.js";

const DivMenu   = document.createElement("div");
// let style       = Style.AddStyle("#menu");

export function Init() {

    document.head.insertAdjacentHTML(
        "afterbegin",
        '<link rel="stylesheet" href="css/menu.css">'
    );

    CreateDiv();
    // Insert();
    Show(true);
}

function CreateDiv() {
    // if (DivMenu != null) return;

    // DivMenu   = document.createElement("div");
    DivMenu.id = "menu"

    {
        const div   = document.createElement("div");

        const img   = document.createElement("img");
        img.src     = "files/images/21grammes.png";
        div.append(img);

        DivMenu.append(div);
    }

    {
        const div   = document.createElement("div");

        const img   = document.createElement("img");
        img.src     = "icons/home.png";
        div.append(img);

        DivMenu.append(div);
    }

    {
        const div   = document.createElement("div");

        const img   = document.createElement("img");
        img.src     = "icons/serche.png";
        div.append(img);

        DivMenu.append(div);
    }

    {
        const div   = document.createElement("div");

        const img   = document.createElement("img");
        img.src     = "icons/library.png";
        div.append(img);

        DivMenu.append(div);
    }

    {
        const div   = document.createElement("div");

        const img   = document.createElement("img");
        img.src     = "icons/settings.png";
        div.append(img);

        DivMenu.append(div);
    }
}

// function Insert() {
//     document.querySelector("body").append(DivMenu);
// }

export function Show(show) {
    // style.display = show?"":"none";
    if (show) document.querySelector("body").append(DivMenu);
    else DivMenu.remove();
}

// window.addEventListener('load', Init)