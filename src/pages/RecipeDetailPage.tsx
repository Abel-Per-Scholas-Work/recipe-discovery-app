import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { FavoriteContext } from "../context/FavoriteContext";

function RecipeDetailPage() {
	const { addFavorite, isFavorite, removeFavorite } =
		useContext(FavoriteContext);
	const { idMeal } = useParams();
	const [recipe, setRecipe] = useState(null);
	const [isFav, setIsFav] = useState(false);

	useEffect(() => {
		setIsFav(isFavorite(recipe?.idMeal));
	}, [recipe?.idMeal, isFavorite]);

	useEffect(() => {
		const fetchRecipe = async () => {
			try {
				const response = await fetch(
					`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idMeal}`
				);
				const data = await response.json();
				console.log(data);
				setRecipe(data.meals[0]);
			} catch (error) {
				console.error(error);
			}
		};

		fetchRecipe();
	}, [idMeal]);

	if (!recipe) return <h2>Loading recipe...</h2>;
	return (
		<main className="flex flex-col md:flex-row gap-x-4 items-center">
			<div className="w-1/2">
				<img src={recipe.strMealThumb} alt={recipe.strMeal} />
			</div>
			<div className="w-1/2 text-left flex flex-col gap-y-5">
				<h2 className="text-3xl font-bold ">{recipe.strMeal}</h2>
				<h3 className="font-semibold ">Ingredients</h3>
				<ul className="list-disc ml-3">
					{Object.keys(recipe)
						.filter((key) => key.startsWith("strIngredient") && recipe[key])
						.map((key, index) => {
							console.log(recipe[`strMeasure${index}`]);
							const ingredient = recipe[key];
							const measure = recipe[`strMeasure${index + 1}`];
							return (
								<li>
									{ingredient}-{measure}
								</li>
							);
						})}
				</ul>
				<p>{recipe.strInstructions}</p>
				<div>
					{!isFav ? (
						<button onClick={() => addFavorite(recipe.idMeal)}>
							Add to Favorites
						</button>
					) : (
						<button onClick={() => removeFavorite(recipe.idMeal)}>
							Remove to Favorites
						</button>
					)}
				</div>
			</div>
		</main>
	);
}

export default RecipeDetailPage;
