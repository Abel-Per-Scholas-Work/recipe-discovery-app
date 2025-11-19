import { NavLink } from "react-router-dom";

export default function NavBar() {
	return (
		<nav className="flex gap-x-8 text-center py-4">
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
			{/* <NavLink
				to="/contact"
				style={({ isActive }) => ({ color: isActive ? "white" : "blue" })}>
				Contact
			</NavLink> */}
		</nav>
	);
}
