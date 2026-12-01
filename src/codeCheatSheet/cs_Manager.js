import codeSnippetData from "../data/data.json" with {type:"json"};

export class CodeSnippet
{
    constructor(s_Title,c_title, lang, desc, code, output)
    {
        this.snippetTitle = s_Title;
        this.codeTitle = c_title;
        this.codeLang = lang.toUpperCase();
        this.codeDesc = desc;
        this.codeSnipp = code;
        this.codeOutput = output;

        this.codeEntry = `
        <div class="codeSection">
            <div class="leftDiv_border"></div>

            <div class="codeSectionContent">
                <div class="langDiv">
                    <p class="html">${this.codeLang}</p>
                </div>

                <p class="codeTitle">${this.codeTitle}</p>

                <p class="codeDesc">${this.codeDesc}</p>
            </div>
        </div>`;


        this.codeView =`
        <div class="langDiv">
            <p class="html">${this.codeLang}</p>
        </div>

        <p class="codeSnippetTitle">${this.snippetTitle}</p>

        <p class="codeSnippetDesc">${this.codeDesc}</p>
    
        <div class="codeSnippetEntry">
            <div class="codeTitleDiv">
                <p class="codeItselfTitle">${this.codeTitle}</p>
            </div>

            <div class="codeOutputDiv">
                <p class="outputTitle">OUTPUT</p>
                
                <p class="codeSnippet">sadasdasdasd</p>
            </div>

            <div class="codeSnippetBtns">
                <input type="button" id="copySnippet" value="Copy Code">

                <input type="button" id="editSnippet" value="Edit">

                <input type="button" id="deleteSnippet" value="Delete">
            </div>
        </div>
        `;

    }

    getSnippetTitle()
    {
        return this.snippetTitle;
    }

    getCodeTitle()
    {
        return this.codeTitle;
    }

    getCodeLangauge()
    {
        return this.codeLang
    }

    getCodeDesc()
    {
        return this.codeDesc;
    }

    getCodeSnipp()
    {
        return this.codeSnipp;
    }

    getCodeOutput()
    {
        return this.codeOutput;
    }

    getCodeEntry()
    {
        let edited_codeDesc = this.codeDesc;
        let edited_codetitle = this.codeTitle;

        if(edited_codeDesc.length>117)
        {
            edited_codeDesc = this.codeDesc.substring(0,117) + "...";
        }

        if(edited_codetitle.length>26)
        {
            edited_codetitle = this.codeTitle.substring(0,26) + "...";
        }

        return(`
        <div class="codeSection">
            <div class="leftDiv_border"></div>

            <div class="codeSectionContent">
                <div class="langDiv">
                    <p class="html">${this.codeLang}</p>
                </div>

                <p class="codeTitle">${edited_codetitle}</p>

                <p class="codeDesc">${edited_codeDesc}</p>
            </div>
        </div>
        `);
    }

    getCodeView()
    {
        return this.codeView;
    }

    setSnippetTitle(s_title)
    {
        this.snippetTitle = s_title;
    }

    setCodeTitle(c_title)
    {
        this.codeTitle = c_title;
    }

    setCodeLanguage(lang)
    {
        this.codeLang = lang;
    }

    setCodeDesc(desc)
    {
        this.codeDesc = desc;
    }

    setCodeSnipp(code)
    {
        this.codeSnipp = code;
    }

    setCodeOutput(output)
    {
        this.codeOutput = output;
    }
}

export let tableOfContentElement = document.querySelector(".tableOfContents");

export const codeSnippetList = [];
export let codeSnippCounter = 0;

export let clickedId;

///////Helper Functions/////
export const setCodeSnippCounter = (counter) =>
{
    codeSnippCounter = counter;
}

export const pushCodeSnippet = (c) =>
{
    codeSnippetList.push(c);
    refresh();
}

//Works
//Will need to move this over to a handler somehow
export const deleteSnippet = () =>
{
    codeSnippetList.splice(clickedId, 1);

    //Clears the CodeSection View//
    document.querySelector("#snippetTitleInput").textContent = "";
    document.querySelector("#langInput").textContent = "";
    document.querySelector("#codeTitleInput").textContent = "";
    document.querySelector("#codeDesc").textContent ="";
    document.querySelector("#code").textContent = "";
    document.querySelector("#output").textContent = "";

    // //Clears the CodeSnippet View//
    // document.querySelector(".langDiv").innerHTML = ``;
    document.querySelector(".codeSnippetTitle").textContent = "";
    document.querySelector(".codeSnippetDesc").textContent ="";
    document.querySelector(".codeItselfTitle").textContent = "";
    document.querySelector(".codeSnippet").textContent = "";

    refresh();
}

export const setClickedId = (index) =>
{
    clickedId = index;
}

//////Managers//////
export const loadData = () =>
{
    try
    {
        for(const entry of codeSnippetData)
        {
            let cs_snippetTitle = entry.snippetTitle
            let cs_codeTitle = entry.codeTitle;
            let cs_language = entry.codeLang;
            let cs_desc = entry.codeDesc;
            let cs_code = entry.codeSnipp;
            let cs_output = entry.codeOutput;

            const c = new CodeSnippet(cs_snippetTitle, cs_codeTitle, cs_language, cs_desc, cs_code, cs_output);

            const tableOfContentElement = document.querySelector(".tableOfContents");

            tableOfContentElement.insertAdjacentHTML("afterbegin", c.getCodeEntry());

            codeSnippetList.push(c);
        }
    }
    catch(error)
    {
        alert(error.message);
        console.log(error.stack);
    }
}


export const refresh = () =>
{
    //Keep//
    tableOfContentElement.innerHTML = ``; //Clears the element of all HTML

    //Keep//
    for(let i = 0; i<codeSnippetList.length; i++)
    {
        tableOfContentElement.insertAdjacentHTML("afterbegin", codeSnippetList[i].getCodeEntry());

        tableOfContentElement.firstElementChild.dataset.id = i;
    }
}