let searchInputEle = document.getElementById("searchInput");
let searchResultsEle = document.getElementById("searchResults");
let spinnerEle = document.getElementById("spinner");

function createAndAppendSearchResult(resultItem) {
    let {
        link,
        title,
        description
    } = resultItem;

    //create Title
    let titleEle = document.createElement("a");
    titleEle.classList.add("result-title");
    titleEle.textContent = title;
    titleEle.url = link;
    titleEle.target = "_blank";
    searchResultsEle.appendChild(titleEle);

    //create BreakElement
    let titleBreakEle = document.createElement("br");
    searchResultsEle.appendChild(titleBreakEle);

    //create link
    let linkEle = document.createElement("a");
    linkEle.classList.add("result-url");
    linkEle.textContent = link;
    linkEle.url = link;
    linkEle.target = "_blank";
    searchResultsEle.appendChild(linkEle);

    //create BreakElement
    let linkBreakEle = document.createElement("br");
    searchResultsEle.appendChild(linkBreakEle);

    //create description
    let descriptionEle = document.createElement("p");
    descriptionEle.classList.add("link-description");
    descriptionEle.textContent = description;
    searchResultsEle.appendChild(descriptionEle);

}

function displaySearchResults(searchResult) {
    //console.log(searchResult);
    spinnerEle.classList.toggle("d-none");
    searchResultsEle.textContent = "";
    for (let eachItem of searchResult) {
        //spinnerEle.classList.toggle("d-none");
        createAndAppendSearchResult(eachItem);
    }

}

function searchKey(event) {
    if (event.key === 'Enter') {
        let searchInputValue = searchInputEle.value;
        let urlVal = "https://apis.ccbp.in/wiki-search?search=" + searchInputValue;
        let options = {
            method: "GET",
        };
        spinnerEle.classList.toggle("d-none");
        fetch(urlVal, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                displaySearchResults(search_results);
            });

    }
}
searchInputEle.addEventListener('keydown', searchKey);