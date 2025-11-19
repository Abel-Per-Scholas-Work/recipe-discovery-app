import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function FavoritesPage() {
	const [categories, setCategories] = useState(null);

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const response = await fetch(
					"https://www.themealdb.com/api/json/v1/1/categories.php"
				);
				const data = await response.json();
				console.log(data);

				setCategories(data.categories);
			} catch (error) {
				console.error(error.message);
			}
		};

		fetchCategories();
	}, []);

	if (!categories) return <h2>Loading recipe...</h2>;
	return (
		<main className="w-full">
			<h2>Home page</h2>
			<div className="flex flex-col md:flex-row flex-wrap justify-evenly gap-y-8">
				{categories &&
					categories.map((category) => (
						<div className="w-full md:w-1/3 flex flex-col gap-y-4">
							<Link
								to={`/category/${category.strCategory}`}
								key={category.idCategory}>
								<img
									src={category.strCategoryThumb}
									alt={`Image of ${category.strCategory} category`}
								/>

								<h3 className="font-semibold underline">
									{category.strCategory}
								</h3>
							</Link>
						</div>
					))}
			</div>
		</main>
	);
}

export default FavoritesPage;
