# Wikipedia Search Application
A web application that allows users to search for Wikipedia articles and view results dynamically. Built with HTML, CSS, JavaScript, and Bootstrap.

## Features
- Search for Wikipedia articles by typing a query in the input field.
- Displays a Bootstrap spinner while fetching search results.
- Shows the article title as a clickable link and the description below it.
- Dynamically updates search results without reloading the page.

## How to Use
1. Open `index.html` in a browser.
2. Type a search query in the input field with id `searchInput`.
3. Press **Enter** to fetch search results.
4. Each result displays:
   - Title → clickable link to the Wikipedia article
   - Description → brief summary of the article
5. Search results appear in the container with id `searchResults`.

## API
- Endpoint: https://apis.ccbp.in/wiki-search?search=<query>
- Method: GET
- Response Example: { "search_results": [ { "title": "Example Title", "link": "https://en.wikipedia.org/wiki/Example", "description": "This is an example description." } ] }
- Use `title` and `link` for the anchor element, and `description` for the paragraph element.

## Elements
- Search Input → id="searchInput"
- Search Results Container → id="searchResults"

## Technologies
- HTML5
- CSS3
- JavaScript (Fetch API)
- Bootstrap 5

## File Structure
/wikipedia-search-application  
│── index.html  
│── style.css  
│── script.js  
└── README.md
