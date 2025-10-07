// // import React from "react";
// import { Icon } from "@iconify/react";
// import { Link, useNavigate } from "react-router-dom";
// import Menu from "./Menu";

// export default function NavLg({
// 	setMenu,
// 	menu,
// 	setSearchBtn,
// 	searchbtn,
// 	isScrollingUp,
// }) {
// 	const navigate = useNavigate();

// 	const handlePromChange = (e) => {
// 		const value = e.target.value;
// 		if (value) {
// 			navigate(value);
// 		}
// 	};

// 	return (
// 		<nav
// 			className={`bg-white z-30 fixed top-0 w-full flex justify-between items-center px-4 py-8 lg:px-16 md:px-8 transition-transform duration-300 ease-in-out ${
// 				isScrollingUp ? "translate-y-0" : "-translate-y-full"
// 			}`}>
// 			{/* Mobile Menu Button */}
// 			<button
// 				className="transition-all duration-200 ease-in-out transform 2xl:hidden lg:hidden xl:hidden flex"
// 				onClick={() => setMenu(!menu)}>
// 				<Icon
// 					icon="heroicons-outline:menu-alt-3"
// 					width="2rem"
// 					height="2rem"
// 					style={{ color: "black" }}
// 				/>
// 			</button>

// 			{/* Logo */}
// 			<div>
// 				<Icon
// 					icon="emojione-monotone:womans-clothes"
// 					width="2rem"
// 					height="2rem"
// 					style={{ color: "black" }}
// 					className="ms-5"
// 				/>
// 			</div>

// 			{/* Navbar Links */}
// 			<ul className="justify-center ms-10 lg:flex md:hidden 2xl:flex xl:flex items-center xl:gap-8 lg:ga xl:p-2 p-1 font-lora hidden grow">
// 				<li>
// 					<Link to="/">Home</Link>
// 				</li>

// 				{/* Prom Select Dropdown */}
// 				<li>
// 					<select
// 						onChange={handlePromChange}
// 						className="rounded-md px-0 py-1 focus:outline-none focus:ring-none focus:border-none hover:border w-fit">
// 						<option value="">Prom</option>
// 						<option value="/winter">2023</option>
// 						<option value="/winter">2024</option>
// 						<option value="/winter">2025</option>
// 						<option value="/winter">Spring</option>
// 					</select>
// 				</li>

// 				{/* Enchanted Bridal Dropdown */}
// 				<li className="relative group w-fit">
// 					<span className="cursor-pointer"></span>
// 					<select
// 						onChange={handlePromChange}
// 						className="text-[15px] rounded-md px-2 py-1 focus:outline-none hover:border min-w-[160px]">
// 						<option value="">Enchanted Bridal</option>
// 						<option value="/winter">2023</option>
// 						<option value="/winter">2024</option>
// 						<option value="/winter">2025</option>
// 						<option value="/prom/spring">Spring</option>
// 					</select>
// 				</li>

// 				<li className="relative group">
// 					<span className="cursor-pointer"></span>
// 					<select
// 						onChange={handlePromChange}
// 						className=" text-[15px] rounded-md px-1 focus:outline-none focus:ring-none focus:border-none hover:border">
// 						<option value="">Enchanted Evening</option>
// 						<option value="/winter">2023</option>
// 						<option value="/winter">2024</option>
// 						<option value="/winter">2025</option>
// 						<option value="/winter">Spring</option>
// 					</select>
// 				</li>
// 				{/* Enchanted Evening Dropdown */}

// 				<li>
// 					<Link to="/about">About Us</Link>
// 				</li>
// 				<li>
// 					<Link to="/contact">Contact Us</Link>
// 				</li>
// 				<li>
// 					<Link to="/retailer-login">Retailer Login</Link>
// 				</li>
// 			</ul>

// 			{/* Search Icon */}
// 			<div className="flex items-center justify-center md:gap-1 lg:gap-4">
// 				<button onClick={() => setSearchBtn(!searchbtn)}>
// 					<Icon
// 						icon="bitcoin-icons:search-filled"
// 						width="2rem"
// 						height="2rem"
// 						style={{ color: "black" }}
// 					/>
// 				</button>
// 			</div>

// 			{/* Mobile Menu Component */}
// 			<Menu setMenu={setMenu} menu={menu} />
// 		</nav>
// 	);
// }

import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import Menu from "./Menu";
// New sub-component for Dropdown Menu Item
const DropdownMenu = ({ title, options }) => {
	return (
		<li className="relative group font-lora text-black font-medium  xl:text-[18px] text-[15px]">
			<span className="flex items-center cursor-pointer py-2 xl:px-3 px-1 text-gray-700 hover:text-pink-600 transition-colors duration-200">
				{title}
				<Icon
					icon="heroicons:chevron-down-20-solid"
					className="ml-1 h-5 w-5 transition-transform group-hover:rotate-180"
				/>
			</span>
			{/* Dropdown Content */}
			<div className="absolute left-1/2 -translate-x-1/2 mt-0 w-44 rounded-md lg:shadow-lg shadow-none bg-white ring-1 ring-black ring-opacity-5 z-40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out">
				<div className="py-1">
					{options.map((option, index) => (
						<Link
							key={index}
							to={option.value}
							className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-pink-600 w-full text-center">
							{option.label}
						</Link>
					))}
				</div>
			</div>
		</li>
	);
};

export default function NavLg({
	setMenu,
	menu,
	setSearchBtn,
	searchbtn,
	isScrollingUp,
}) {
	const navigate = useNavigate();

	// Function to handle link navigation (used for standard links, not dropdowns)

	// Dropdown Options data structure
	const promOptions = [
		{ label: "2023 Collection", value: "/prom/2023" },
		{ label: "2024 Collection", value: "/prom/2024" },
		{ label: "2025 Collection", value: "/prom/2025" },
		{ label: "Spring Styles", value: "/prom/spring" },
	];

	const bridalOptions = [
		{ label: "2023 Collection", value: "/bridal/2023" },
		{ label: "2024 Collection", value: "/bridal/2024" },
		{ label: "2025 Collection", value: "/bridal/2025" },
		{ label: "Spring Styles", value: "/bridal/spring" },
	];

	const eveningOptions = [
		{ label: "2023 Collection", value: "/evening/2023" },
		{ label: "2024 Collection", value: "/evening/2024" },
		{ label: "2025 Collection", value: "/evening/2025" },
		{ label: "Spring Styles", value: "/evening/spring" },
	];

	return (
		<nav
			className={`bg-white shadow-md z-30 fixed top-0 w-full flex justify-between items-center px-4 md:py-7 lg:py-5 py-[1.7rem]  lg:px-7 xl:px-12 md:px-8 transition-transform duration-300 ease-in-out border-b border-gray-100 ${
				isScrollingUp ? "translate-y-0" : "-translate-y-full"
			}`}>
			{/* Mobile Menu Button (Hidden on Large Screens) */}
			<button
				className="lg:hidden transition-all duration-200 ease-in-out transform"
				onClick={() => setMenu(!menu)}
				aria-label="Open mobile menu">
				<Icon
					icon="heroicons-outline:menu-alt-3"
					width="1.8rem" // Slightly smaller icon
					height="1.8rem"
					className="text-gray-800 hover:text-pink-600"
				/>
			</button>

			{/* Logo */}
			<div
				className="w-[120px] lg:w-[150px] cursor-pointer"
				onClick={() => navigate("/")}>
				<img
					src="https://lightskyblue-wombat-982521.hostingersite.com/wp-content/uploads/2022/06/Monsini-1.jpg"
					alt="Monsini Logo"
				/>
			</div>

			{/* Navbar Links (Desktop/Large Screens) */}
			<ul className="lg:flex font-lora items-center gap-1 xl:ga xl:p-2 p-1 hidden grow justify-center text-gray-700 text-base py-4">
				{/* Standard Link Component */}
				<li className=" xl:p-2 p-1 font-medium  xl:text-[18px] text-[15px] ">
					<Link
						to="/"
						className="hover:text-pink-600 transition-colors duration-200 font-medium">
						Home
					</Link>
				</li>

				{/* Prom Dropdown */}
				<DropdownMenu title="Prom" options={promOptions} />

				{/* Enchanted Bridal Dropdown */}
				<DropdownMenu title="Enchanted Bridal" options={bridalOptions} />

				{/* Enchanted Evening Dropdown */}
				<DropdownMenu title="Enchanted Evening" options={eveningOptions} />

				{/* Standard Links */}
				<li className=" xl:p-2 p-1 font-lora font-medium  xl:text-[18px] text-[15px]">
					<Link
						to="/about"
						className="hover:text-pink-600 transition-colors duration-200 font-medium">
						About Us
					</Link>
				</li>
				<li className=" xl:p-2 p-1 font-lora font-medium  2xl:text-[18px] xl:text-[16px] lg:text-[16px] text-[15px]">
					<Link
						to="/contact"
						className="hover:text-pink-600 transition-colors duration-200 font-medium">
						Contact Us
					</Link>
				</li>
				<li className=" xl:p-2 p-1 font-lora">
					<Link
						to="/retailer-login"
						className="text-pink-600 hover:text-pink-800 transition-colors duration-200 font-bold border border-pink-600 px-4 py-1.5 rounded-md">
						Retailer Login
					</Link>
				</li>
			</ul>

			{/* Search Icon */}
			<div className="flex items-center justify-center gap-4">
				<button
					onClick={() => setSearchBtn(!searchbtn)}
					aria-label="Toggle search">
					<Icon
						icon="bitcoin-icons:search-filled"
						width="1.6rem" // Slightly smaller icon
						height="1.6rem"
						className="text-gray-800 hover:text-pink-600 transition-colors duration-200"
					/>
				</button>
			</div>
			{/* Mobile Menu Component (Rendered based on 'menu' state, presumably handled elsewhere) */}
			<Menu setMenu={setMenu} menu={menu} />
		</nav>
	);
}
