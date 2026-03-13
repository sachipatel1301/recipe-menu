document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.text1');
    const searchButton = document.querySelector('.a1 button');

    searchButton.addEventListener('click', () => {
        const dishName = searchInput.value.trim();
        if (dishName) {
            fetchRecipe(dishName);
        }
    });

    async function fetchRecipe(dishName) {
        const apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(dishName)}`;
        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            displayRecipe(data.meals ? data.meals[0] : null);
        } catch (error) {
            displayRecipe(null);
        }
    }

    function displayRecipe(meal) {
        const recipeSection = document.querySelector('.recipe');
        recipeSection.innerHTML = ''; // Clear existing content

        if (meal) {
            const recipeDiv = document.createElement('div');
            recipeDiv.className = 'recipe-result';
            recipeDiv.innerHTML = `
                <h2>${meal.strMeal}</h2>
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>Ingredients:</h3>
                <ul>
                    ${Object.keys(meal)
                        .filter(key => key.startsWith('strIngredient') && meal[key])
                        .map(key => `<li>${meal[key]} - ${meal[`strMeasure${key.slice(13)}`] || 'to taste'}</li>`)
                        .join('')}
                </ul>
                <h3>Instructions:</h3>
                <p>${meal.strInstructions}</p>
            `;
            recipeSection.appendChild(recipeDiv);
        } else {
            recipeSection.innerHTML = '<p>No recipe found for this dish. Try another one!</p>';
        }
    }
});