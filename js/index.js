// & -------- HTML Elements --------
let rowData = document.getElementById("rowData");

let search = document.querySelector("#search")
let Categories = document.querySelector("#Categories")
let Area = document.querySelector("#Area")
let ingredients = document.querySelector("#ingredients")
let Contact = document.querySelector("#Contact")

let searchGroup = document.getElementById("searchGroup");
var searchName = document.getElementById("searchName")
var searchLetter = document.getElementById("searchLetter")

let Recipes = document.getElementById("Recipes");
let Tages = document.getElementById("Tages");

// let navbarbtn = document.querySelector(".navbar-toggler")
// let exitBtn = document.querySelector(".exitBtn")
// let slide = document.querySelector(".slide")
// & -------- Home --------
displayMealsHome()

// & -------- Functions --------
async function displayDetailsOfMeal(id) {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let response = await fetch(`https:www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`, { method: "GET" });
    let date = await response.json();
    console.log(date);
    let arr = date.meals;

    let measure = ""
    for (let i = 1; i <= 20; i++) {
        // let nums = []
        // for (let j = 1; j <= 20; j++) {
        //     nums.push("strMeasure" + j)
        // }
        // console.log(nums);

        if ((arr[`strIngredient${i}`])) {
            measure += `<li class="alert alert-info m-2 p-1">${arr[`strMeasure${i}`]} ${arr[`strIngredient${i}`]}</li>`
        }
    }

    let tags = arr.strTags?.split(",")
    if (!tags) tags = []
    let tagsStr = ''
    for (let i = 0; i < tags.length; i++) {
        tagsStr += `<li class="alert alert-danger m-2 p-1">${tags[i]}</li>`
    }
    console.log(measure);

    let meal = "";
    for (let i = 0; i < arr.length; i++) {
        meal += `
        <div class="col-4">
                    <div class="rounded-2 overflow-hidden ">
                        <img src="${arr[i].strMealThumb}" alt="${arr[i].strMeal}" class="w-100">
                        <h2>${arr[i].strMeal}</h2>
                    </div>
                </div>
                <div class="col-8">
                    <h2>Instructions</h2>
                    <p>${arr[i].strInstructions}</p>
                    <h3>
                        <span>Area : </span> ${arr[i].strArea}
                    </h3>
                    <h3>
                        <span>Category : </span> ${arr[i].strCategory}
                    </h3>
                    <h3>
                        Recipes :
                    </h3>
                    <ul class="list-unstyled d-flex flex-wrap g-3" id="Recipes">
                        ${measure}
                    </ul>
                    <h3>
                        Tags :
                    </h3>
                    <ul class="list-unstyled d-flex flex-wrap g-3" id="Tages">
                        ${tagsStr}
                    </ul>
                    <a href="${arr[i].strSource}" class="btn btn-success" target="_blank">Source</a>
                    <a href="${arr[i].strYoutube}" class="btn btn-danger" target="_blank">youtube</a>
                </div>`
    }
    rowData.innerHTML = meal;
}

async function displayMeals(end) {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let response = await fetch(`https:www.themealdb.com/api/json/v1/1/${end}`, { method: "GET" });
    let date = await response.json();
    let arr = date.meals;

    let meal = "";
    for (let i = 0; i < arr.length; i++) {
        meal += `<div class="col-3">
                    <figure class="rounded-2 position-relative overflow-hidden cursor-pointer" onclick="displayDetailsOfMeal(${arr[i].idMeal})">
                        <img src="${arr[i].strMealThumb}" alt="" class="w-100">
                        <figcaption class="px-2 d-flex justify-content-center align-items-center text-black">
                            <h3 id="caption">${arr[i].strMeal}</h3>
                        </figcaption>
                    </figure>
                </div>`
    }
    rowData.innerHTML = meal;
}

async function displayMealsHome() {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let meal = "";

    for (let i = 0; i < 20; i++) {
        let response = await fetch(`https:www.themealdb.com/api/json/v1/1/random.php`, { method: "GET" });
        let date = await response.json();
        let arr = date.meals;

        for (let i = 0; i < arr.length; i++) {
            meal += `<div class="col-3">
                    <figure class="rounded-2 position-relative overflow-hidden cursor-pointer" onclick="displayDetailsOfMeal(${arr[i].idMeal})">
                        <img src="${arr[i].strMealThumb}" alt="" class="w-100">
                        <figcaption class="px-2 d-flex justify-content-center align-items-center text-black">
                            <h3 id="caption">${arr[i].strMeal}</h3>
                        </figcaption>
                    </figure>
                </div>`
        }
    }

    rowData.innerHTML = meal;
}

async function displayCategories() {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let response = await fetch(`https:www.themealdb.com/api/json/v1/1/categories.php`, { method: "GET" });
    let date = await response.json();
    let arr = date.categories;

    let Categories = "";
    for (let i = 0; i < arr.length; i++) {
        Categories += `<div class="col-3">
                    <figure class="rounded-2 position-relative overflow-hidden cursor-pointer" onclick="displayMeals('filter.php?c=${arr[i].strCategory}')">
                        <img src="${arr[i].strCategoryThumb}" alt="" class="w-100">
                        <figcaption class="px-2 d-flex justify-content-center align-items-center flex-column text-black">
                            <h3 id="caption">${arr[i].strCategory}</h3>
                            <p class="line-clamp px-3">${arr[i].strCategoryDescription}}</p>
                        </figcaption>
                    </figure>
                </div>`
    }
    rowData.innerHTML = Categories;
}

async function displayArea() {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let response = await fetch(`https:www.themealdb.com/api/json/v1/1/list.php?a=list`, { method: "GET" });
    let date = await response.json();
    let arr = date.meals;

    let Categories = "";
    for (let i = 0; i < arr.length; i++) {
        Categories += `<div class="col-3">
                    <div class="px-3 text-center rounded-2 overflow-hidden cursor-pointer" onclick="displayMeals('filter.php?a=${arr[i].strArea}')">
                        <i class="fa-solid fa-house-laptop fa-4x"></i>
                        <h3>${arr[i].strArea}</h3>
                    </div>
                </div>`
    }
    rowData.innerHTML = Categories;
}

async function displayIngredients() {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let response = await fetch(`https:www.themealdb.com/api/json/v1/1/list.php?i=list`, { method: "GET" });
    let date = await response.json();
    let arr = date.meals;

    let Categories = "";
    for (let i = 0; i < 20; i++) {
        Categories += `<div class="col-3">
                    <div class=" px-3 text-center rounded-2 overflow-hidden cursor-pointer"
                        onclick="displayMeals('filter.php?i=${arr[i].strIngredient}')">
                        <img src="${arr[i].strThumb}" alt="" class="w-25">
                        <h3>${arr[i].strIngredient}</h3>
                        <p class="line-clamp px-3">${arr[i].strDescription}}</p>
                    </div>
                </div>`
    }
    rowData.innerHTML = Categories;
}

async function displaySearchName(food) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${food}`, { method: "GET" });
    let date = await response.json();
    console.log(date);
    let arr = date.meals;

    let meal = "";
    for (let i = 0; i < arr.length; i++) {
        meal += `<div class="col-3">
                    <figure class="rounded-2 position-relative overflow-hidden cursor-pointer">
                        <img src="${arr[i].strMealThumb}" alt="" class="w-100">
                        <figcaption class="px-2 d-flex justify-content-center align-items-center text-black">
                            <h3 id="caption">${arr[i].strMeal}</h3>
                        </figcaption>
                    </figure>
                </div>`
    }
    rowData.innerHTML = meal;
}

async function displayFirstLetter(food) {
    let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${food}`, { method: "GET" });
    let date = await response.json();
    let arr = date.meals;

    let meal = "";
    for (let i = 0; i < arr.length; i++) {
        meal += `<div class="col-3">
                    <figure class="rounded-2 position-relative overflow-hidden cursor-pointer">
                        <img src="${arr[i].strMealThumb}" alt="" class="w-100">
                        <figcaption class="px-2 d-flex justify-content-center align-items-center text-black">
                            <h3 id="caption">${arr[i].strMeal}</h3>
                        </figcaption>
                    </figure>
                </div>`
    }
    rowData.innerHTML = meal;
}

async function displayContact() {
    rowData.innerHTML = ""
    searchName.classList.replace("d-block", "d-none")
    searchLetter.classList.replace("d-block", "d-none")
    let contact = `
                <div class="row g-4 m-5 w-75 mx-auto min-vh-100 d-flex justify-content-center align-content-center">
                    <div class="col-md-6">
                        <input type="text" class="form-control" placeholder="Enter your name">
                    </div>
                    <div class="col-md-6">
                        <input type="email" class="form-control" placeholder="Enter your email">
                    </div>
                    <div class="col-md-6">
                        <input type="tel" class="form-control" placeholder="Enter your phone">
                    </div>
                    <div class="col-md-6">
                        <input type="number" class="form-control" placeholder="Enter your age">
                    </div>
                    <div class="col-md-6">
                        <input type="password" class="form-control" placeholder="Enter your password">
                    </div>
                    <div class="col-md-6">
                        <input type="password" class="form-control" placeholder="repassword">
                    </div>
                    <div class="col-md-12 text-center">
                        <button type="button" class="btn btn-outline-warning px-3">Submit</button>
                    </div>
                </div>`
    rowData.innerHTML = contact;
}

// & -------- Events -------- 

Categories.addEventListener("click", function () { displayCategories() })
Area.addEventListener("click", function () { displayArea() })
ingredients.addEventListener("click", function () { displayIngredients() })

// search
search.addEventListener("click", function () {
    rowData.innerHTML = ""
    searchName.classList.replace("d-none", "d-block")
    searchLetter.classList.replace("d-none", "d-block")
})

searchName.addEventListener("keydown", function (e) {
    let sName = ""
    if (e.key == "Backspace") {
        sName = searchName.value
    } else {
        sName = searchName.value + e.key
    }
    console.log(sName);
    displaySearchName(sName)
})

searchLetter.addEventListener("keydown", function (e) {
    let sLetter = e.key
    displayFirstLetter(sLetter)
})

// Contact us
Contact.addEventListener("click", function () {
    displayContact()
})


// navbarbtn.addEventListener("click", function () {
//     slide.classList.add("navbar-translate")
// })

// exitBtn.addEventListener("click", function () {
//     slide.classList.remove("navbar-translate")
// })
