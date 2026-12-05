let togglebutton = document.getElementById("toggle");
let male = document.getElementById("male");
let female = document.getElementById("female");
let naam = document.getElementById("name");
let gender = document.getElementById("gender");
togglebutton.onclick=function(){
    if(male.style.display=="none"){
        female.style.display="none";
        male.style.display="block";
        naam.innerText="Kishan";
        gender.innerText="male";
        
    }
    else{
        male.style.display="none";
        female.style.display="block";
        naam.innerText="khushi"
        gender.innerText="female";
    }
}

