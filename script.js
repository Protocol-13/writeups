const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".writeup-card");

searchInput.addEventListener("input", function () {

    const query = searchInput.value.toLowerCase();

    cards.forEach(card => {

        const title = card.querySelector("h3").innerText.toLowerCase();
        const description = card.querySelector("p").innerText.toLowerCase();
        const tags = card.innerText.toLowerCase();

        if (
            title.includes(query) ||
            description.includes(query) ||
            tags.includes(query)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});