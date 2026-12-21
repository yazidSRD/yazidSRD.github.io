import * as Menu from "./menu.js";
import * as Tools from "./tools.js";
import * as Library from "./pages/library.js";

async function Init() {
    // await Tools.Delay(1000);
    
    // Menu.Init();

    // await Tools.Delay(1000);

    // Menu.Show(false);

    // await Tools.Delay(1000);

    // Menu.Show(true);
    Menu.Init();
    Library.Init();
    Library.Open();
}

window.addEventListener('load', Init)