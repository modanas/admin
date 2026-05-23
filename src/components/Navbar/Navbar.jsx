import "./Navbar.css";
import {assets} from "../../assets/assets.js";

const Navbar = () => {
	return (
		<div className="navbar">
			<div className="brand-logo-container">
				<span className="brand-logo">Cravee</span>
				<span className="brand-dot">.</span>
				<span className="brand-badge">Admin Panel</span>
			</div>
			<img className="profile" src={assets.profile_image} alt="" />
		</div>
	);
};

export default Navbar;
