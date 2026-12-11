
class Content {

    static contents = [];

    constructor(id, from, type, time) {
        this.id   = id;
        this.type = type;
        this.from = from;
        this.time = time;
        this.div  = document.createElement("div");

        this.div.classList.add("content");

        if (this.time != null) {
            const date = new Date(time);

            const span = document.createElement("span");
            span.classList.add("contentHour");
            span.innerText = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

            this.div.append(span);
        }

        this.spawn();
    }

    spawn() {
        Content.contents.push(this);
        DivConv.append(this.div);
    }

    Destroy() {
        this.div.remove();

        for (const key in Content.contents) {
            if (Content.contents[key] != this) continue;
            Content.contents.splice(key, 1);
            break;
        }
        
        // Content.contents = Content.contents.filter(x => x !== this);
    }

    GoTo() {
        const conv = document.getElementById("conv");

        var top = this.div.offsetTop+this.div.offsetHeight-conv.offsetHeight+9;
        top     += parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-bottom"));
        top     += 50;

        conv.scrollTo({
            top         : top,
            behavior    : "smooth"
        });
    }

    static DestroyAll() {
        var content = Content.contents[0];

        while (content) {
            content.Destroy();

            
            content = Content.contents[0];
        }

        // Content.contents = Content.contents.filter(x => x !== null);
    }

    static GetById(id) {
        for (const content of Content.contents) {
            if (id == content.id) return content;
        }
    }
}

class ContentText extends Content {

    constructor(id, from, time, text) {
        super(id, from, "text", time);

        this.text = text;

        this.divBull = document.createElement("div");
        this.divBull.classList.add("contentText", from);
        this.div.append(this.divBull);
    }

    async playAnim() {
        this.divBull.innerText = "";

        this.divBull.classList.remove("writing", "writing_end");
        this.divBull.classList.add("writing");

        this.GoTo();

        const div_dot = document.createElement("div");

        this.divBull.append(div_dot.cloneNode());
        this.divBull.append(div_dot.cloneNode());
        this.divBull.append(div_dot.cloneNode());

        await delay(Math.min(500 + this.text.length * 10, 5000));

        this.divBull.classList.add("writing_end");

        await delay(400);

        this.divBull.classList.remove("writing");
        this.divBull.innerText = "";

        this.show();

        this.GoTo();

        await delay(600);

        this.divBull.classList.remove("writing", "writing_end");
    }

    show() {
        this.divBull.innerText = "";

        const span_content = document.createElement("span");
        span_content.innerText = this.text;

        this.divBull.append(span_content);
    }
}

class ContentDate extends Content {

    constructor(id, from, day, date) {
        super(id, from, "date");

        this.divDate = document.createElement("div");
        this.divDate.classList.add("contentDate");
        this.div.append(this.divDate);

        const spanDay = document.createElement("span");
        spanDay.innerText = `jour ${day}`;
        this.divDate.append(spanDay);

        const spanDate = document.createElement("span");
        spanDate.innerText = date;
        this.divDate.append(spanDate);
    }

    async playAnim() {
        this.divDate.classList.add("blur");

        this.GoTo();

        await delay(1000);

        this.divDate.classList.remove("blur");
    }
}

class ContentCarde extends Content {

    constructor(id, from, icon, text) {
        super(id, from, "carde");

        this.divCarde = document.createElement("div");
        this.divCarde.classList.add("contentCarde");
        this.div.append(this.divCarde);

        const div = document.createElement("div");
        this.divCarde.append(div);

        const image = document.createElement("img");
        image.src = `icons/${icon}`;
        div.append(image);

        const span = document.createElement("span");
        span.innerText = text;
        this.divCarde.append(span);
    }
}

class ContentImage extends Content {

    constructor(id, from, time, image) {
        super(id, from, "image", time);

        this.divImage = document.createElement("div");
        this.divImage.classList.add("contentImage", from);
        this.div.append(this.divImage);

        const img = document.createElement("img");
        img.src = `Images/${image}`;

        this.divImage.append(img);
    }
}

class ContentCall extends Content {

    constructor(id, from, time, length) {
        super(id, from, "call", time);

        this.divCall = document.createElement("div");
        this.divCall.classList.add("contentCall", from);
        this.div.append(this.divCall);

        const div = document.createElement("div");
        this.divCall.append(div);

        const image = document.createElement("img");
        image.src = `icons/call.png`;
        div.append(image);

        const span = document.createElement("span");
        if (length==0) span.innerText = "appel manqué";
        else span.innerText = formatTime(length);
        this.divCall.append(span);


    }
}