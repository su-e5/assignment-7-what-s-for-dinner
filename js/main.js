

let meals = [

  
    {
        name: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
        rating: 4.7,
        reviews: 389,
        difficulty: "Intermediate",
        category: "Asian",
        prepTime: 20,
        cookTime: 30,
        servings: 4,

        ingredients: [
            "600g chicken breast, cubed",
            "1 cup plain yogurt",
            "2 tablespoons tikka masala paste",
            "400ml coconut cream",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "2 tablespoons ginger, grated",
            "400g canned tomatoes",
            "Fresh cilantro for garnish"
        ],

        instructions: [
            "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
            "Heat oil in a large pan, cook marinated chicken until browned.",
            "In the same pan, saute onion until soft. Add garlic and ginger.",
            "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
            "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
            "Simmer for 15 minutes until sauce thickens. Garnish with cilantro."
        ],

        nutrition: {
            calories: "450 kcal",
            protein: "38g",
            carbohydrates: "24g",
            fat: "22g",
            fiber: "4g",
            sodium: "760mg"
        },

        tips: [
            "Marinate chicken overnight for deeper flavor",
            "Use full-fat coconut cream for richest sauce",
            "Adjust spice level by varying the tikka paste amount",
            "Serve with naan bread and basmati rice"
        ]
    },


    // Meal 2
    {
        name: "Italian Pasta",
        description: "Delicious Italian pasta with tomato sauce and fresh herbs",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
        rating: 4.8,
        reviews: 256,
        difficulty: "Easy",
        category: "Italian",
        prepTime: 15,
        cookTime: 20,
        servings: 3,

        ingredients: [
            "300g spaghetti",
            "2 cups tomato sauce",
            "2 cloves garlic",
            "1 onion, chopped",
            "2 tablespoons olive oil",
            "1/2 cup parmesan cheese",
            "Fresh basil",
            "Salt and pepper"
        ],

        instructions: [
            "Boil water in a large pot.",
            "Add pasta and cook until tender.",
            "Heat olive oil in a pan.",
            "Add onion and garlic and cook until soft.",
            "Add tomato sauce and seasonings.",
            "Mix pasta with sauce and add parmesan cheese."
        ],

        nutrition: {
            calories: "390 kcal",
            protein: "14g",
            carbohydrates: "62g",
            fat: "10g",
            fiber: "5g",
            sodium: "520mg"
        },

        tips: [
            "Use fresh basil for better flavor",
            "Do not overcook the pasta",
            "Add parmesan before serving",
            "Reserve some pasta water for the sauce"
        ]
    },


    // Meal 3
    {
        name: "Classic Beef Burger",
        description: "Juicy homemade beef burger with cheese and fresh vegetables",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        rating: 4.9,
        reviews: 421,
        difficulty: "Easy",
        category: "American",
        prepTime: 15,
        cookTime: 20,
        servings: 4,

        ingredients: [
            "500g ground beef",
            "4 burger buns",
            "4 cheese slices",
            "1 tomato, sliced",
            "1 onion, sliced",
            "Lettuce leaves",
            "4 tablespoons mayonnaise",
            "Salt and black pepper"
        ],

        instructions: [
            "Season ground beef with salt and pepper.",
            "Shape beef into four burger patties.",
            "Cook patties in a hot pan until fully cooked.",
            "Add cheese slices on top.",
            "Toast burger buns lightly.",
            "Assemble burgers with lettuce, tomato and sauce."
        ],

        nutrition: {
            calories: "520 kcal",
            protein: "32g",
            carbohydrates: "42g",
            fat: "25g",
            fiber: "3g",
            sodium: "680mg"
        },

        tips: [
            "Choose fresh ground beef",
            "Do not press the burger while cooking",
            "Toast buns for extra crunch",
            "Add your favorite homemade sauce"
        ]
    },


    // Meal 4
    {
        name: "Chicken Caesar Salad",
        description: "Fresh and healthy salad with grilled chicken and creamy dressing",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800",
        rating: 4.6,
        reviews: 198,
        difficulty: "Easy",
        category: "Healthy",
        prepTime: 15,
        cookTime: 15,
        servings: 2,

        ingredients: [
            "2 chicken breasts",
            "1 lettuce head",
            "1 cup croutons",
            "1/2 cup parmesan cheese",
            "3 tablespoons Caesar dressing",
            "1 tablespoon olive oil",
            "Salt and pepper"
        ],

        instructions: [
            "Season chicken with salt and pepper.",
            "Grill chicken until fully cooked.",
            "Wash and chop lettuce.",
            "Add croutons and parmesan cheese.",
            "Slice grilled chicken into pieces.",
            "Add Caesar dressing and mix everything together."
        ],

        nutrition: {
            calories: "320 kcal",
            protein: "35g",
            carbohydrates: "18g",
            fat: "12g",
            fiber: "4g",
            sodium: "490mg"
        },

        tips: [
            "Use fresh lettuce for a crunchy salad",
            "Grill chicken with olive oil",
            "Add dressing just before serving",
            "Use fresh parmesan cheese"
        ]
    }

];



let currentIndex = -1;

function getRandomMeal() {

    let randomIndex = Math.floor(Math.random() * meals.length);

    if (randomIndex === currentIndex) {
        randomIndex = (randomIndex + 1) % meals.length;
    }

    currentIndex = randomIndex;

    return meals[randomIndex];
}



function displayMeal(meal) {

    document.getElementById("meal-name").textContent = meal.name;

    document.getElementById("description").textContent = meal.description;

    document.getElementById("meal-image").src = meal.image;

    document.getElementById("rating").textContent = meal.rating;

    document.getElementById("reviews").textContent = meal.reviews;

    document.getElementById("difficulty").textContent = meal.difficulty;

    document.getElementById("category").textContent = meal.category;

    document.getElementById("prep-time").textContent = meal.prepTime + " min";

    document.getElementById("cook-time").textContent = meal.cookTime + " min";

    document.getElementById("servings").textContent = meal.servings + " people";



    let ingredientsHTML = "";

    for (let i = 0; i < meal.ingredients.length; i++) {

        ingredientsHTML += `
            <div class="ingredient-item">

                <span class="ingredient-number">${i + 1}</span>

                <span>${meal.ingredients[i]}</span>

            </div>
        `;

    }

    document.getElementById("ingredients-list").innerHTML = ingredientsHTML;


 

    let instructionsHTML = "";

    for (let i = 0; i < meal.instructions.length; i++) {

        instructionsHTML += `
            <div class="instruction-item">

                <span class="instruction-number">${i + 1}</span>

                <span>${meal.instructions[i]}</span>

            </div>
        `;

    }

    document.getElementById("instructions-list").innerHTML = instructionsHTML;




    let nutritionHTML = "";

    for (let key in meal.nutrition) {

        nutritionHTML += `
            <div class="nutrition-item">

                <span>${key}</span>

                <strong>${meal.nutrition[key]}</strong>

            </div>
        `;

    }

    document.getElementById("nutrition-list").innerHTML = nutritionHTML;


    let tipsHTML = "";

    for (let i = 0; i < meal.tips.length; i++) {

        tipsHTML += `
            <div class="tip-item">

                <i class="fa-solid fa-circle-check"></i>

                ${meal.tips[i]}

            </div>
        `;

    }

    document.getElementById("tips-list").innerHTML = tipsHTML;


    

    let totalTime = meal.prepTime + meal.cookTime;

    let warning = document.getElementById("time-warning");

    if (totalTime > 45) {

        warning.classList.remove("hidden");

    } else {

        warning.classList.add("hidden");

    }

}



function showAnotherRecipe() {

    let selectedMeal = getRandomMeal();

    displayMeal(selectedMeal);

}



document.getElementById("another-btn").addEventListener("click", showAnotherRecipe);




function shareRecipe() {

    let mealName = document.getElementById("meal-name").textContent;

    alert("Today's recipe is: " + mealName);

}


showAnotherRecipe();
