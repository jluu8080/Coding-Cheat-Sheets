
// let codeSnippetForm = document.querySelector(".newCodeSnippetForm");

import { clickedId, CodeSnippet, codeSnippetList, deleteSnippet, refresh, pushCodeSnippet, setClickedId } from "./cs_Manager.js";

//Done and should be functional
//Was in-fact not done, but it should be now since it's only showing the div and nothing else. I left some code in-case I do need to clear some stuff up.
export const newSnippetBtnHander = (e) =>
{
    //Hide the code View
    document.querySelector(".newCodeSnippetForm").style.display = "block";
    document.querySelector(".codeSnippetView").style.display = "none";

    setClickedId(null);
    document.querySelector("#snippetTitleInput").value = "";
    document.querySelector("#langInput").value = "";
    document.querySelector("#codeTitleInput").value = "";
    document.querySelector("#codeDesc").value = "";
    document.querySelector("#code").value = "";
    document.querySelector("#output").value = "";

}

export const deleteSnippetBtnHandler = (e) =>
{
    deleteSnippet();
}

//Done//
export const copySnippetBtnHandler = (e) =>
{
    let code = document.querySelector(".codeSnippet").textContent;
    //console.log(code);

    navigator.clipboard.writeText(code);
    alert("Code Copied");
}

//Done//
export const editSnippetBtnHandler = (e) =>
{
    e.preventDefault();

    //Hide the code View
    document.querySelector(".newCodeSnippetForm").style.display = "block";
    document.querySelector(".codeSnippetView").style.display = "none";

    let sectIndex = clickedId;

    //Code Snippet Section View///
    // const section = e.target.closest(".codeSection");
    // console.log(section.dataset.id);

    document.querySelector("#snippetTitleInput").value = codeSnippetList[sectIndex].getSnippetTitle();

    document.querySelector("#langInput").value = codeSnippetList[sectIndex].getCodeLangauge();

    document.querySelector("#codeTitleInput").value = codeSnippetList[sectIndex].getCodeTitle();

    document.querySelector("#codeDesc").value = codeSnippetList[sectIndex].getCodeDesc();

    document.querySelector("#code").value = codeSnippetList[sectIndex].getCodeSnipp();
    
    document.querySelector("#output").value = codeSnippetList[sectIndex].getCodeOutput();
}

//codeSnippetForm//
export const saveButtonHandler = (e) => 
{
    let entryIndex;

    let cs_snippetTitle = document.querySelector("#snippetTitleInput").value;
    let cs_codeTitle = document.querySelector("#codeTitleInput").value;
    let cs_language = document.querySelector("#langInput").value;
    let cs_desc = document.querySelector("#codeDesc").value;
    let cs_code = document.querySelector("#code").value;
    let cs_output = document.querySelector("#output").value;

    //If this is a newSnippet
    if (clickedId == null)
    {
        const c = new CodeSnippet(cs_snippetTitle, cs_codeTitle, cs_language, cs_desc, cs_code, cs_output);

        const tableOfContentElement = document.querySelector(".tableOfContents");

        tableOfContentElement.insertAdjacentHTML("afterbegin", c.getCodeEntry());
        pushCodeSnippet(c);

        entryIndex = codeSnippetList.length-1;
        console.log(entryIndex);
        console.log(codeSnippetList[entryIndex]);
    }
    //If this is an existing snippet
    else
    {
        entryIndex = clickedId;    
        
        // console.log(entryIndex);

        // console.log(codeSnippetList[entryIndex]);

        codeSnippetList[entryIndex].setSnippetTitle(cs_snippetTitle);
        codeSnippetList[entryIndex].setCodeTitle(cs_codeTitle);
        codeSnippetList[entryIndex].setCodeLanguage(cs_language);
        codeSnippetList[entryIndex].setCodeDesc(cs_desc);
        codeSnippetList[entryIndex].setCodeSnipp(cs_code);
        codeSnippetList[entryIndex].setCodeOutput(cs_output);

    }

    document.querySelector(".tableOfContents").insertAdjacentHTML("afterbegin", codeSnippetList[entryIndex].getCodeEntry());

    //To refresh the TOC (table of contents)
    refresh();

    //Hide the Code Snippet Entry Form
    document.querySelector(".newCodeSnippetForm").style.display = "none";
    document.querySelector(".codeSnippetView").style.display = "block";

    //After hiding the codeSnippetEnry Form
    //This will show the newly and or edited snippet
    document.querySelector("#langInput").innerHTML = codeSnippetList[entryIndex].getCodeLangauge();

    document.querySelector(".codeSnippetTitle").textContent = codeSnippetList[entryIndex].getSnippetTitle();
    document.querySelector(".codeSnippetDesc").textContent = codeSnippetList[entryIndex].getCodeDesc();
    document.querySelector(".codeItselfTitle").textContent = codeSnippetList[entryIndex].getCodeTitle();
    document.querySelector(".codeSnippet").textContent = codeSnippetList[entryIndex].getCodeSnipp();
}

export const cancelSnippetBtnHandler = (e) =>
{
    e.preventDefault();
    
    //Hide the Code Snippet Entry Form
    document.querySelector(".newCodeSnippetForm").style.display = "none";
    document.querySelector(".codeSnippetView").style.display = "block";
}

//Done
export const tableOfContentsHandler = (e) =>
{
    e.preventDefault();

    //Code Snippet Section View///
    const section = e.target.closest(".codeSection");

    if (!section)
    {
        return;
    }
    
    let entryIndex = section.dataset.id;
    console.log(entryIndex);

    //Viewing the CodeSnippet aka elements on the toc//

    //using this line messes up the TOC for some reason
    // document.querySelector(".langDiv").innerHTML = codeSnippetList[entryIndex].getCodeLangauge();

    document.querySelector(".codeSnippetTitle").textContent = codeSnippetList[entryIndex].getSnippetTitle();

    document.querySelector(".codeSnippetDesc").textContent = codeSnippetList[entryIndex].getCodeDesc();
    
    document.querySelector(".codeItselfTitle").textContent = codeSnippetList[entryIndex].getCodeTitle();

    document.querySelector(".codeSnippet").textContent = codeSnippetList[entryIndex].getCodeSnipp();


    //Updating Clicked Id/table of content element//
    setClickedId(entryIndex);
}

export const exportDataHandler = (e) =>
{
    navigator.clipboard.writeText(JSON.stringify(codeSnippetList, ["snippetTitle", "codeTitle", "codeLang", "codeDesc", "codeSnipp", "codeOutput"], 4));

    alert("Copied the Data");
}