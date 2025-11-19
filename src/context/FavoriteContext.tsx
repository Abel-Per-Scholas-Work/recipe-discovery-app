import { createContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
	const [favorites, setFavorites] = useLocalStorage("favs", []);

	//add a favorite
	function addFavorite(recipe) {
		setFavorites((prev) => [...prev, recipe]);
		console.log(recipe);
	}
	// //remove a favorite
	function removeFavorite(recipeId) {
		const updateFavorites = favorites.filter((fav) => fav !== recipeId);
		setFavorites(updateFavorites);
	}
	// //is it a favorite
	function isFavorite(recipeId) {
		const isFav = favorites.includes(recipeId);
		return isFav ? true : false;
	}

	return (
		<FavoriteContext.Provider
			value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
			{children}
		</FavoriteContext.Provider>
	);
}
