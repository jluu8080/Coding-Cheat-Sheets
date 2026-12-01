import {loadPage} from "./model.js";
import { cancelSnippetBtnHandler, copySnippetBtnHandler, deleteSnippetBtnHandler, editSnippetBtnHandler, exportDataHandler, newSnippetBtnHander, saveButtonHandler, tableOfContentsHandler } from "./codeCheatSheet/cs_Handler.js";
import { loadData, refresh, tableOfContentElement } from "./codeCheatSheet/cs_Manager.js";

function changeRoute()
{
    let hashTag = window.location.hash;
    let pageID = hashTag.replace("#","");

    console.log(pageID);
    loadPage(pageID);
}


function initApp()
{
    loadPage("home");
    window.addEventListener("hashchange", changeRoute);
}

// initApp();

/////Coding Cheat Sheets/////
const newSaveSnippetBtn = document.querySelector("#newSnippetBtn");
newSaveSnippetBtn.addEventListener("click", newSnippetBtnHander);

const copySnippetBtn = document.querySelector("#copySnippet");
copySnippetBtn.addEventListener("click", copySnippetBtnHandler);

const editSnippetBtn = document.querySelector("#editSnippet");
editSnippetBtn.addEventListener("click", editSnippetBtnHandler);

const deleteSnippetBtn = document.querySelector("#deleteSnippet");
deleteSnippetBtn.addEventListener("click", deleteSnippetBtnHandler);

const saveSnippetBtn = document.querySelector("#saveSnippetBtn");
saveSnippetBtn.addEventListener("click", saveButtonHandler);

const cancelSnippetBtn = document.querySelector("#cancelSnippetBtn");
cancelSnippetBtn.addEventListener("click", cancelSnippetBtnHandler);

const exportDataBtn = document.querySelector("#exportDataBtn");
exportDataBtn.addEventListener("click", exportDataHandler);


tableOfContentElement.addEventListener("click", tableOfContentsHandler);


loadData();
refresh();