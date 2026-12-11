let MouseStartX = null;
let lenght      = 0;
let moveLenght  = 0;
let step        = .1;

window.addEventListener('load', async function () {
    DivConv = document.querySelector("#conv");

    DivConv.addEventListener('pointerdown', (e) => {
        if (MouseStartX != null) return;
        MouseStartX = e.clientX;
        moveLenght  = 0;

        // if (parseInt(sheet.cssRules[0].style.width)<0) sheet.cssRules[0].style.width = 0;
        // if (parseInt(sheet.cssRules[0].style.marginLeft)<0) sheet.cssRules[0].style.marginLeft = 0;
    }, true);


    DivConv.addEventListener('pointermove', (e) => {
        if (MouseStartX == null) return;
        var _moveLenght = MouseStartX-e.clientX;

        // if (_moveLenght > 0) _moveLenght        = Math.max(0, _moveLenght-10);
        // else if (_moveLenght < 0) _moveLenght   = Math.min(0, _moveLenght+10);

        moveLenght = Math.min(Math.max(_moveLenght,-55),55);
        // sheet.cssRules[0].style.width = Math.max(Math.min(lenght+moveLenght-15, 40),0);
        // sheet.cssRules[0].style.marginLeft = Math.max(Math.min(lenght+moveLenght, 15),0);
    }, true);

    DivConv.addEventListener('pointerup', (e) => {
        MouseStartX = null;
        lenght      = Math.max(Math.min(lenght + moveLenght, 55),0);
        moveLenght  = 0;
    }, true);
    // DivConv.addEventListener('pointercancel', (e) => {
    //     MouseStartX = null;
    // });
    // DivConv.addEventListener('pointerleave', (e) => {
    //     MouseStartX = null;
    // });

    setInterval(function name(params) {


        if (MouseStartX == null) lenght = Math.max(lenght - step, 0);
        
        var _lenght = Math.max(lenght+moveLenght, 0)

        sheet.cssRules[0].style.width = Math.max(Math.min(_lenght-15, 40),0);
        sheet.cssRules[0].style.marginLeft = Math.max(Math.min(_lenght, 15),0);
    }, 0)
})