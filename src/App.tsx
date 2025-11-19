import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import NavBar from "./components/NavBar";
import SearchResultPage from "./pages/SearchResultPage";

function App() {
	return (
		<div className="max-w-[85rem] mx-auto p-4 justify-center item-center">
			<h1 className="text-2xl p-4 font-bold">Recipe Discovery App</h1>
			<NavBar />

			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/category/:categoryName" element={<CategoryPage />} />
				<Route path="/recipe/:idMeal" element={<RecipeDetailPage />} />
				<Route path="/favorites" element={<FavoritesPage />} />
				<Route path="/search" element={<SearchResultPage />} />
			</Routes>
		</div>
	);
}

export default App;
