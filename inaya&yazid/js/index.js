const delay = ms => new Promise(res => setTimeout(res, ms));


async function AddMsg(writing, from, content, date) {
    const Conv = document.getElementById("conv");
    
    var div_msg = document.createElement("div");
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
    
    if (writing) {
        document.getElementById("scroll").scrollTo({
            top: document.getElementById("scroll").scrollHeight,
            behavior: "smooth"
        });
        await delay(550);
    }
}

var text = "";

function LoadMsgs(msgs) {
    for (const msg of msgs.reverse()) {
        
        // var From;
        
        // switch (msg.From) {
        //     case "yazid-2002":
        //     case "loupstyle54":
        //         From = "him";
        //         break;
        //     case "in_ya2222":
        //         From = "she";
        //         break;
        // }
        
        switch (msg["Media Type"]) {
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

window.addEventListener('load', function () {
    // addEventListener("click", clickLoandMsg)
    // LoadMsgs(inaya);
    // LoadMsgs(inaya2);
    // AddMsg(true, "she", "salut", "date");
    // AddMsg(true, "him", "Genre jpensais c'était un truc daGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genreGenre jpensais c'était un truc dans mon comportement que t'appressiais pas genrens mon comportement que t'appressiais pas genre", "date");
    // AddMsg(false, "him", "salut", "date");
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
        await AddMsg(true, msg.From, msg.Content, msg["Created(microseconds)"]);
        
        LastMsg++;
        
        msg = inaya[LastMsg+1];

    }

    writing = false;
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.addEventListener("click", clickLoandMsg)
});
