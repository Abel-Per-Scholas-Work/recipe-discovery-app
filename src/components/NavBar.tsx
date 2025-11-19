import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function NavBar() {
	const [searchValue, setSearchValue] = useState("");

	const navigate = useNavigate();

	const onSubmitHandle = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (!searchValue) {
			console.log("Please term search term");
			return;
		}

		navigate(`/search?query=${searchValue.toLocaleLowerCase()}`);
	};

	return (
		<nav className="flex gap-x-8 text-center py-8  justify-between items-center">
			<div className="flex gap-x-8">
				<NavLink
					to="/"
					style={({ isActive }) => ({
						color: isActive ? "grey" : "white",
						textDecoration: isActive ? "underline" : "none",
					})}>
					Home
				</NavLink>
				<NavLink
					to="/favorites"
					style={({ isActive }) => ({
						color: isActive ? "grey" : "white",
						textDecoration: isActive ? "underline" : "none",
					})}>
					Favorite
				</NavLink>
			</div>
			<div>
				{/* <NavLink
				to="/contact"
				style={({ isActive }) => ({ color: isActive ? "white" : "blue" })}>
				Contact
			</NavLink> */}
				<form onSubmit={onSubmitHandle}>
					<input
						type=""
						placeholder="Search a recipe..."
						className="border-1 p-2 border-white rounded-sm"
						value={searchValue}
						onChange={(e) => setSearchValue(e.target.value)}
						onBlur={() => setSearchValue("")}
					/>
				</form>
			</div>
		</nav>
	);
}
