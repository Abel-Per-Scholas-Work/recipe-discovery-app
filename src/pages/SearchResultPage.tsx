import { Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";

function SearchResultPage() {
	//get query fromt he URl
	const [searchParams, setSearchParams] = useSearchParams();

	const query = searchParams.get("query");
	console.log("this is a query", query);

	const [recipes, setRecipes] = useState(null);

	useEffect(() => {
		const fetchRecipes = async () => {
			try {
				const response = await fetch(
					`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
				);
				const data = await response.json();
				console.log(data);
				setRecipes(data.meals);
			} catch (error) {
				console.error(error.message);
			}
		};

		fetchRecipes();
	}, [query]);

	if (!recipes) return <h2>No "{query}"" recipe found...</h2>;
	return (
		<main>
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

export default SearchResultPage;
