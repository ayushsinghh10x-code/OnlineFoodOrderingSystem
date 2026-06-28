function searchRestaurant() {

    let input = document.getElementById("search").value.toLowerCase();

    let restaurants = document.getElementsByClassName("restaurant-card");

    for (let i = 0; i < restaurants.length; i++) {

        let name = restaurants[i]
            .getElementsByTagName("h4")[0]
            .innerText
            .toLowerCase();

        if (name.includes(input)) {
            restaurants[i].style.display = "block";
        } else {
            restaurants[i].style.display = "none";
        }
    }
}