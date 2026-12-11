const delay = ms => new Promise(res => setTimeout(res, ms));

function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    return [h, m, s]
        .map(v => String(v).padStart(2, "0"))
        .join(":");
}

var DivConv;

let MouseStartX = null;
var text = "";

const MaxContent        = 100;
var CurrentContentId    = 0;
var ProgressContentId   = -1;

const Modes = Object.freeze({
    Explorer    : "explorer",
    Read        : "Read",
});

var Mode = Modes.Read;

function GoToContent(contentId) {
    const min = contentId-(MaxContent/2);
    const max = Mode==Modes.Read?contentId:contentId+(MaxContent/2)

    for (let id = min; id <= max; id++) {
        LoadContent(id);
    }
    
    const content = Content.GetById(contentId);
    if (content) content.GoTo();

    CurrentContentId = contentId;
}

async function LoadContent(dataId, anim) {
    const data = inaya[dataId];
    if (!data) return;

    var content = null;

    switch (data.Type) {
        case "TEXT":
            content = new ContentText(dataId, data.From, data.microseconds, data.Content);
            
            if (anim) await content.playAnim();
            else content.show();

            break;
        case "DATE":
            content = new ContentDate(dataId, data.From, data.Day, data.Date);
            
            if (anim) content.playAnim();
            
            break;
        case "IMAGE":
            content = new ContentImage(dataId, data.From, data.microseconde, data.Image);
            
            break;
        case "MEDIA":
            content = new ContentImage(dataId, data.From, data.microseconde, "image.png");
            
            break;
        case "CALL":
            content = new ContentCall(dataId, data.From, data.microseconde, data.Length);
            
            break;
        default:
            console.log(dataId);
            console.log(data);
            break;
    }

    return content;
}

function LoadMsgs(msgs) {
    for (const msg of msgs.reverse()) {
        
        // var From;
        
        // switch (msg.From) {
        //     case "yazid-2002":
        //     case "him":
        //         From = "him";
        //         break;
        //     case "in_ya2222":
        //         From = "she";
        //         break;
        // }
        
        switch (msg["Type"]) {
            case "TEXT":
                
                AddMsg(false, msg.From, msg.Content, msg["Created(microseconds)"])
                break;
            // case "SHARE":
            //     console.log(msg);
            //     break;
            // case "STATUSCONVERSATIONCAPTURESCREENSHOT":
            //     console.log(msg);
            //     break;
            // case "MEDIA":
            //     console.log(msg);
            //     break;
            // default:
            //     console.log(msg);
            //     break;
        }
    }
}

const style = document.createElement('style');
document.head.appendChild(style);

const sheet = style.sheet;

sheet.insertRule('.contentHour {}', 0);
sheet.insertRule('#conv {}', 1);

window.addEventListener('load', async function () {
    DivConv = document.querySelector("#conv");

    
    DivConv.addEventListener('pointerdown', (e) => {
        if (MouseStartX != null) return;
        MouseStartX = e.clientX;

        if (parseInt(sheet.cssRules[0].style.width)<0) sheet.cssRules[0].style.width = 0;
        if (parseInt(sheet.cssRules[0].style.marginLeft)<0) sheet.cssRules[0].style.marginLeft = 0;
    }, true);


    DivConv.addEventListener('pointermove', (e) => {
        if (MouseStartX == null) return;
        var lenght = MouseStartX-e.clientX;
        
        lenght -= 50;

        sheet.cssRules[0].style.width = Math.min(lenght-15, 40);
        sheet.cssRules[0].style.marginLeft = Math.max(Math.min(lenght, 15),0);
    }, true);

    DivConv.addEventListener('pointerup', (e) => {
        MouseStartX = null;
    }, true);
    // DivConv.addEventListener('pointercancel', (e) => {
    //     MouseStartX = null;
    // });
    // DivConv.addEventListener('pointerleave', (e) => {
    //     MouseStartX = null;
    // });

    setInterval(function name(params) {
        if (MouseStartX != null) return;
        
        var step = 2;

        sheet.cssRules[0].style.width = Math.max(0,parseInt(sheet.cssRules[0].style.width)-step);
        
        if (parseInt(sheet.cssRules[0].style.width) != 0) return;

        sheet.cssRules[0].style.marginLeft = Math.max(0,parseInt(sheet.cssRules[0].style.marginLeft)-step);
    
    
    }, 0)


    // addEventListener("click", clickLoandMsg)
    // LoadMsgs(inaya);
    // LoadMsgs(inaya2);
    // AddMsg(true, "she", "salut", "date");
    // AddMsg(true, "him", "Genre jpensais c'était un truc daGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genrens mon comportement que t'appressiais pas genre", "date");
    // AddMsg(false, "him", "salut", "date");
    // await delay(200);
    // var d = new ContentText(1, "him", 1788866106449, "mais ça a l’air tellement nul");
    // console.log(d);
    // new ContentCarde(1, "narrator", "cliquez-sur.png", "cliquez pour recevoir les message suivant");
    // new ContentCarde(1, "narrator", "defilement-horizontal.png", "defilez vers la gauche pour afficher l'heure du message");
    // new ContentDate(1, "him", "4", "8 septembre 2026").playAnim();
    // new ContentText(1, "him", 1788866106449, "mais ça a l’air tellement nul").playAnim();
    // new ContentText(1, "she", 1788866106449, "t'es nul").playAnim();
    // new ContentImage(1, "she", 1788866106449, "she.png");
    // new ContentImage(1, "him", 1788866106449, "him.png");
    // new ContentCall(1, "she", 1788866106449, 3541);
    // new ContentCall(1, "him", 1788866106449, 0);

    ProgressContentId = parseInt(localStorage.getItem("ProgressContentId"));
    if (!ProgressContentId) ProgressContentId = 50;
    
    if (ProgressContentId == -1) {
        new ContentCarde(1, "narrator", "cliquez-sur.png", "cliquez pour recevoir les message suivant");
        new ContentCarde(1, "narrator", "defilement-horizontal.png", "defilez vers la gauche pour afficher l'heure du message");
    }

    GoToContent(ProgressContentId);
})

// var LastMsg = -1;
var writing = false;

async function clickLoandMsg() {
    if (writing) return;
    writing = true;
    
    sheet.cssRules[1].style.overflowY = "hidden";

    const user  = inaya[ProgressContentId+1].From;

    while (true) {
        if (inaya[ProgressContentId+1].From != user) break;

        ProgressContentId++;

        var content = await LoadContent(ProgressContentId, true);
    }

    localStorage.setItem("ProgressContentId", ProgressContentId);

    sheet.cssRules[1].style.overflowY = "scroll";

    writing = false;
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", clickLoandMsg)

    

});