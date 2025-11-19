import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

function CategoryPage() {
	const { favorites } = useContext(FavoriteContext);

	const [recipes, setRecipes] = useState([]);

	useEffect(() => {
		const fetchRecipes = async (id) => {
			try {
				const response = await fetch(
					`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
				);
				const data = await response.json();
				console.log(data);
				setRecipes((prev) => [...prev, data.meals[0]]);
			} catch (error) {
				console.error(error.message);
			}
		};

		favorites.map((item) => fetchRecipes(item));
	}, [favorites]);

	if (!recipes) return <h2>Loading recipe...</h2>;
	return (
		<main>
			<h2>Category page</h2>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				{recipes &&
					recipes.map((recipe) => (
						<div className="">
							<Link key={recipe.idMeal} to={`/recipe/${recipe.idMeal}`}>
								<img
									src={recipe.strMealThumb}
									alt={`Recipe image for ${recipe.strMeal}`}
								/>
								<h3 className="font-bold underline py-4">{recipe.strMeal}</h3>
							</Link>
						</div>
					))}
			</div>
		</main>
	);
}

export default CategoryPage;
