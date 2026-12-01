import home from "../pages/home.js";
import codeCheatSheet from "../pages/codeCheatSheet.js";

export function loadPage(pageID)
{

    const main =document.querySelector("main");

    switch(pageID)
    {
        case "home":
            main.innerHTML = home;
        break;

        case "codeCheatSheet":
            main.innerHTML = codeCheatSheet;
        break;
    }
}