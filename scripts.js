const apiResponse = {
  "data": [
    {
      "id": "1",
      "title": "Learning JSON",
      "body": "JSON helps us send and receive data.",
      "created": "2023-01-10",
      "author": {
        "name": "John Doe",
        "age": 45
      }
    },
    {
      "id": "2",
      "title": "Understanding the DOM",
      "body": "The DOM lets us change the page using JavaScript.",
      "created": "2023-05-22",
      "author": {
        "name": "Mary Smith",
        "age": 33
      }
    },
    {
      "id": "3",
      "title": "JavaScript Essentials",
      "body": "Loops, variables, functions — all important!",
      "created": "2024-01-01",
      "author": {
        "name": "John Doe",
        "age": 45
      }
    }
  ]
};
let articlesDiv = document.getElementById("articles");
for (let i = 0; i < apiResponse.data.length; i++) {
    let article = apiResponse.data[i];

    let articleDiv = document.createElement("div");
    let titleEl = document.createElement("h2");
    let bodyEl = document.createElement("p");
    let dateEl = document.createElement("p");
    let authorEl = document.createElement("p");

    titleEl.textContent = article.title;
    bodyEl.textContent = article.body;
    dateEl.textContent = "Created: " + article.created;
    authorEl.textContent = "Author: " + article.author.name + " (Age: " + article.author.age + ")";

    articleDiv.appendChild(titleEl);
    articleDiv.appendChild(bodyEl);
    articleDiv.appendChild(dateEl);
    articleDiv.appendChild(authorEl);

    articlesDiv.appendChild(articleDiv);
}
