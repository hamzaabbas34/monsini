import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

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

export default function Menu({ setMenu, menu }) {
	const [openDropdown, setOpenDropdown] = useState(null);

	const toggleDropdown = (menuName) => {
		setOpenDropdown(openDropdown === menuName ? null : menuName);
	};

	return (
		<aside
			className={`fixed left-0 py-6  top-0 w-[300px] h-screen bg-white shadow-md px-2 z-[10000] transition-transform duration-300 ease-in-out ${
				menu ? "translate-x-0" : "translate-x-[-300px]"
			}`}>
			<div className="w-100 text-end p-10">
				<button onClick={() => setMenu(!menu)}>
					<Icon
						icon="akar-icons:cross"
						width="2rem"
						height="2rem"
						style={{ color: "black" }}
					/>
				</button>
			</div>

			<ul className="flex justify-start items-start flex-col gap-6 font-lora ps-10">
				<li className="font-medium hover:text-pink-600">
					<Link to="/">Home</Link>
				</li>

				{/* Dropdowns */}
				<li>
					<button
						onClick={() => toggleDropdown("prom")}
						className="flex items-center gap-2 font-medium hover:text-pink-600">
						Prom
						<Icon
							icon={
								openDropdown === "prom"
									? "akar-icons:chevron-up"
									: "akar-icons:chevron-down"
							}
						/>
					</button>
					{openDropdown === "prom" && (
						<ul className="ml-5 mt-2  flex flex-col gap-2 ">
							{promOptions.map((item, index) => (
								<li key={index} className="hover:text-pink-600">
									<Link to={item.value}>{item.label}</Link>
								</li>
							))}
						</ul>
					)}
				</li>

				<li>
					<button
						onClick={() => toggleDropdown("bridal")}
						className="flex  font-medium hover:text-pink-600 items-center gap-2 ">
						Bridal
						<Icon
							icon={
								openDropdown === "bridal"
									? "akar-icons:chevron-up"
									: "akar-icons:chevron-down"
							}
						/>
					</button>
					{openDropdown === "bridal" && (
						<ul className="ml-5 mt-2 flex flex-col gap-2  ">
							{bridalOptions.map((item, index) => (
								<li key={index} className="hover:text-pink-600">
									<Link to={item.value}>{item.label}</Link>
								</li>
							))}
						</ul>
					)}
				</li>

				<li>
					<button
						onClick={() => toggleDropdown("evening")}
						className="flex items-center gap-2 font-medium hover:text-pink-600">
						Evening
						<Icon
							icon={
								openDropdown === "evening"
									? "akar-icons:chevron-up"
									: "akar-icons:chevron-down"
							}
						/>
					</button>
					{openDropdown === "evening" && (
						<ul className="ml-5 mt-2 flex flex-col gap-2  ">
							{eveningOptions.map((item, index) => (
								<li key={index} className="hover:text-pink-600">
									<Link to={item.value}>{item.label}</Link>
								</li>
							))}
						</ul>
					)}
				</li>

				{/* Static Links */}
				<li className="font-medium hover:text-pink-600">
					<Link to="/about">About Us</Link>
				</li>
				<li className="font-medium hover:text-pink-600">
					<Link to="/contact">Contacts</Link>
				</li>
				<li className="xl:p-2 p-1 font-lora">
					<Link
						to="/retailer-login"
						className="text-pink-600 hover:text-pink-800 transition-colors duration-200 font-bold border border-pink-600 px-4 py-1.5 rounded-md">
						Retailer Login
					</Link>
				</li>
			</ul>
		</aside>
	);
}
