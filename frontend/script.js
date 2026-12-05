
let togglebutton = document.getElementById("toggle");
let randomButton = document.getElementById("random");

let male = document.getElementById("male");
let female = document.getElementById("female");

let naam = document.getElementById("name");
let gender = document.getElementById("gender");

// Toggle User
togglebutton.onclick = function() {

    let apiImage = document.getElementById("apiImage");

    if (apiImage != null) {
        apiImage.style.display = "none";
    }

    if(male.style.display == "none") {
        female.style.display = "none";
        male.style.display = "block";

        naam.innerText = "Kishan";
        gender.innerText = "male";
    }
    else {
        male.style.display = "none";
        female.style.display = "block";

        naam.innerText = "khushi";
        gender.innerText = "female";
    }
}

// Random User
randomButton.onclick = function() {

    fetch("https://randomuser.me/api/?inc=name,gender,picture")
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {

            let user = data.results[0];

            naam.innerText =
                user.name.first + " " + user.name.last;

            gender.innerText = user.gender;

            male.style.display = "none";
            female.style.display = "none";

            let apiImage = document.getElementById("apiImage");

            if(apiImage == null) {

                apiImage = document.createElement("img");
                apiImage.id = "apiImage";
                apiImage.width = 200;
                apiImage.height = 200;

                document.getElementById("card").insertBefore(
                    apiImage,
                    naam
                );
            }

            apiImage.src = user.picture.medium;
            apiImage.style.display = "block";

        })
        .catch(function(error) {
            console.log("Error:", error);
        });

};
