const delay = ms => new Promise(res => setTimeout(res, ms));

var DivConv;

let MouseStartX = null;

function Content(id, from, type, time) {
    this.type   = type;
    this.from   = from;
    this.time   = time;
    this.div    = document.createElement("div");

    this.div.classList.add("content");

    if (this.time != null) {
        // const div = document.createElement("div");
        // div.classList.add("hour");
        // this.div.append(div);
        const date = new Date(time)
        
        {
            const span = document.createElement("span");
            span.classList.add("contentHour");
            span.innerText = `${date.getHours()}:${date.getMinutes()}`;
            this.div.append(span);
        }
    }

    this.spawn();
}
Content.prototype.constructor   = Content;
Content.prototype.spawn         = function () {
    DivConv.append(this.div);
};
Content.prototype.destroy  = function () {
    this.div.remove();
};
Content.prototype.goTo  = function () {
    document.getElementById("conv").scrollTo({
        top: document.getElementById("conv").scrollHeight,
        behavior: "smooth"
    });
};

function ContentText(id, from, time, text) {
    Content.call(this, id, from, "text", time);

    this.text = text;

    this.divBull = document.createElement("div");
    this.divBull.classList.add("contentText", from);
    this.div.append(this.divBull);
}
ContentText.prototype = Object.create(Content.prototype);
ContentText.prototype.constructor   = ContentText;
ContentText.prototype.playAnim  = async function () {
    this.divBull.innerText  = "";
    
    this.divBull.classList.remove("writing", "writing_end");

    this.divBull.classList.add("writing");

    this.goTo();
    
    var div_dot = document.createElement("div");

    this.divBull.append(div_dot.cloneNode());
    this.divBull.append(div_dot.cloneNode());
    this.divBull.append(div_dot.cloneNode());

    await delay(Math.min(500 + this.text.length * 10, 5000));

    this.divBull.classList.add("writing_end");

    await delay(400);

    this.divBull.classList.remove("writing");

    this.divBull.innerText  = "";
    
    this.show();

    this.goTo();

    await delay(600);
    
    this.divBull.classList.remove("writing", "writing_end");
};
ContentText.prototype.show  = function () {
    this.divBull.innerText  = "";

    var span_content        = document.createElement("span");
    span_content.innerText  = this.text;
    this.divBull.append(span_content);
};

function ContentDate(id, from, day, date) {
    Content.call(this, id, from, "date");

    this.divDate = document.createElement("div");
    this.divDate.classList.add("contentDate");
    this.div.append(this.divDate);
    // this.day    = day;
    // this.date   = date;

    {
        const span = document.createElement("span");
        span.innerText = `jour ${day}`;
        this.divDate.append(span);
    }

    {
        const span = document.createElement("span");
        span.innerText = date;
        this.divDate.append(span);
    }
}
ContentDate.prototype = Object.create(Content.prototype);
ContentDate.prototype.constructor   = ContentDate;
ContentDate.prototype.playAnim  = async function () {
    this.divDate.classList.add("blur");

    this.goTo();

    await delay(1000);
    
    this.divDate.classList.remove("blur");
};

function ContentCarde(id, from, icon, text) {
    Content.call(this, id, from, "date");

    this.divCarde = document.createElement("div");
    this.divCarde.classList.add("contentCarde");
    this.div.append(this.divCarde);

    {
        const div = document.createElement("div");
        this.divCarde.append(div);

        {
            const image = document.createElement("img");
            image.src = `icons/${icon}`;
            div.append(image);
        }
    }
    
    {
        const span = document.createElement("span");
        span.innerText = text;
        this.divCarde.append(span);
    }
}
ContentCarde.prototype  = Object.create(Content.prototype);
ContentCarde.prototype.constructor  = ContentCarde;

async function AddMsg(writing, from, content, date) {
    const Conv = document.getElementById("conv");
    
    var div_msg = document.createElement("div");
    div_msg.tabIndex = -1;
    div_msg.classList.add("msg", from);
    Conv.append(div_msg);
    
    var div_bull = document.createElement("div");
    div_msg.append(div_bull);
    
    if (writing) {
        document.getElementById("scroll").scrollTo({
            top: document.getElementById("scroll").scrollHeight,
            behavior: "smooth"
        });

        div_msg.classList.add("writing");

        var div_dot = document.createElement("div");

        div_bull.append(div_dot.cloneNode());
        div_bull.append(div_dot.cloneNode());
        div_bull.append(div_dot.cloneNode());
        
        // await delay(Math.min(500 + content.length * 10, 5000));

        div_msg.classList.add("writing_end");
        setTimeout(() => {
            div_msg.classList.remove("writing_end");
        }, 1000);

        await delay(400);

        div_msg.classList.remove("writing");
        
        div_bull.innerHTML = "";
    }

    var span_content        = document.createElement("span");
    span_content.innerText = content;
    div_bull.append(span_content);

    text += `${from} : ${content}\n`;

    div_bull.addEventListener("click", (e) => {
        e.stopPropagation();
        div_msg.focus();
                console.log(4516+1);
    });
    
    div_msg.addEventListener("focus", () => {
        console.log("La div a le focus !");
    });

    div_msg.addEventListener("blur", () => {
        console.log("La div a perdu le focus !");
    });

    if (writing) {
        document.getElementById("scroll").scrollTo({
            top: document.getElementById("scroll").scrollHeight,
            behavior: "smooth"
        });
        await delay(550);
    }
}

async function AddDate(date, day) {
    const Conv = document.getElementById("conv");
    
    var div_date = document.createElement("div");
    div_date.classList.add("msg", "blur");

    var span_day = document.createElement("span");
    span_day.innerText = `jour ${day}`;
    div_date.append(span_day);

    var span_date = document.createElement("span");
    span_date.innerText = date;
    div_date.append(span_date);

    Conv.append(div_date);
}
var text = "";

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

sheet.insertRule('.contentHour {}');

window.addEventListener('load', async function () {
    DivConv = document.querySelector("#conv");

    
    DivConv.addEventListener('pointerdown', (e) => {
        if (MouseStartX != null) return;
        MouseStartX = e.clientX;

        sheet.cssRules[0].style.width = 0;
        sheet.cssRules[0].style.marginLeft = 0;
    }, true);


    DivConv.addEventListener('pointermove', (e) => {
        if (MouseStartX == null) return;
        var lenght = MouseStartX-e.clientX;
        
        lenght -= 50;

        sheet.cssRules[0].style.width = Math.min(lenght-25, 60);
        sheet.cssRules[0].style.marginLeft = Math.max(Math.min(lenght, 25),0);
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
        
        var step = 1;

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
    await delay(200);
    // var d = new ContentText(1, "him", 1788866106449, "mais ça a l’air tellement nul");
    // console.log(d);
    new ContentCarde(1, "narrator", "cliquez-sur.png", "cliquez pour recevoir les message suivant");
    new ContentCarde(1, "narrator", "defilement-horizontal.png", "defilez vers la gauche pour afficher l'heure du message");
    // new ContentDate(1, "him", "4", "8 septembre 2026").playAnim();
    // new ContentText(1, "him", 1788866106449, "mais ça a l’air tellement nul").playAnim();
    // new ContentText(1, "she", 1788866106449, "t'es nul").playAnim();
})

var LastMsg = -1;
var writing = false;

async function clickLoandMsg() {
    if (writing) return;
    writing = true;

    var msg     = inaya[LastMsg+1];
    const user  = msg.From;

    while (msg.From == user) {
    // while (true) {
        switch (msg.Type) {
            case "TEXT":
                await new ContentText(LastMsg+1, msg.From, msg.microseconds, msg.Content).playAnim();
                break;
            case "DATE":
                await new ContentDate(LastMsg+1, msg.From, msg.Day, msg.Date).playAnim();
                break;
            default:
                console.log(LastMsg+1);
                console.log(msg);
                break;
        }
        
        
        LastMsg++;
        
        msg = inaya[LastMsg+1];

    }

    writing = false;
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", clickLoandMsg)

    

});