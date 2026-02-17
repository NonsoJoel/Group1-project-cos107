let page1button = document.getElementById("page1button");
let page2button = document.getElementById("page2button");
let page1 = document.getElementById("page1");
let page2 = document.getElementById("page2");
let page3 = document.getElementById("page3");


page1button.addEventListener('click',function submitted(){
    let name = document.getElementById("name");
    let level = document.getElementById("class");
    let age = document.getElementById("age");
    let pagename = document.getElementById("pagename");
    pagename.textContent="Name: " + name.value;
    let pagelevel = document.getElementById("pagelevel");
    pagelevel.textContent="Level: " + level.value;
    let pageage = document.getElementById("pageage");
    pageage.textContent="Age: " + age.value + "years old";
    page1.style.display = "none";
    page2.style.display = "inline-block";
    page3.style.display = "none";    
});



page2button.addEventListener("click", function categories(){
    let categories = document.getElementById("categories");
    let pagecategory = document.getElementById("pagecategory");
    pagecategory.textContent="Category: "+categories.value;
    if(categories.value=="Geography & Earth"){
        let cat1 = document.getElementById("cat1");
        cat1.style.display = "inline-block";
    }
    if(categories.value=="Space, Planets & Nature"){
        let cat2 = document.getElementById("cat2");
        cat2.style.display = "inline-block";
    }
    if(categories.value=="Life, Biology & Philosophy"){
        let cat3 = document.getElementById("cat3");
        cat3.style.display = "inline-block";
    }
    if(categories.value=="Technology & Software Engineering"){
        let cat4 = document.getElementById("cat4");
        cat4.style.display = "inline-block";
    }
    page1.style.display = "none";
    page2.style.display = "none";
    page3.style.display = "inline-block";
})