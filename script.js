

const apiKey = '7554187afa8d4137867b716078c21d9b';

const cardsContainer = document.getElementById("cards-container");

const inputSearch = document.getElementById("input-search");
const inputButton = document.getElementById("search-button");

// this function is used to get random news whwn we open the website
async function fetchRandomNews() {
    try {
        const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&pageSize=10&apiKey=${apiKey}`

        const response = await fetch(apiUrl)

        const data = await response.json();

        return data.articles;

    } catch (error) {
        console.error("Error Feching Random News", error);
        return [];
    }
}

// this function is used when we have to get for any specifics newses 
async function fetchNewsQuery(query) { 
     try {
        const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=10&apiKey=${apiKey}`

        const response = await fetch(apiUrl)

        const data = await response.json();

        return data.articles;

    } catch (error) {
        console.error("Error Feching Random News", error);
        return []
    }

}

// this eventListener is used to find new news when we click on the search button
inputButton.addEventListener('click', async () => {
    const query = inputSearch.value.trim();
    if(query != "") {
        try {
            const articles = await fetchNewsQuery(query);
            displayBlogs(articles);
            
        } catch (error) {
            console.error("Error Fetching News By Query.");
        }
    }
})


// This is on of the main function of this js that define the structure of the news cards in the web page 
function displayBlogs(article) {
    cardsContainer.innerHTML = ""
    article.forEach((article) => {
        const blogCard = document.createElement("div")
        blogCard.classList.add("card")

        const img = document.createElement("img")
        img.src = article.urlToImage
        img.alt = article.title

        const title = document.createElement("h2")
        // title.textContent = article.title
        const truncatedTitle = article.title.length > 30 ? article.title.slice(0, 30) + "...." : article.title;
        title.textContent = truncatedTitle;

        const description = document.createElement("p")
        // description.textContent = article.description
        const truncatedDescription = article.description.length > 150 ? article.description.slice(0, 150) +  "...." : article.description;
        description.textContent = truncatedDescription;


        blogCard.appendChild(img);
        blogCard.appendChild(title);
        blogCard.appendChild(description);
        cardsContainer.appendChild(blogCard);

        // event lestener for getting clicked in the card and open that full news in an another window
           blogCard.addEventListener('click', () => {
            window.open(article.url, "_blank");
           });

    });


}



// ye pata nhi kiss liye hai baad main bataunga
(async () => {
    try {
        const article = await fetchRandomNews();
        displayBlogs(article);

    } catch (error) {
        console.error("Error Fetching Random News", error);

    }
}) ();

























