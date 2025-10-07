//
import React, { useState, useEffect, useRef, useMemo } from "react";

import Search from "./Search";
import NavLg from "./NavLg";

export default function Navbar() {
	const [isScrollingUp, setIsScrollingUp] = useState(true);
	const [lastScrollY, setLastScrollY] = useState(0);
	const [menu, setMenu] = useState(false);
	const [searchbtn, setSearchBtn] = useState(false);
	const [search, setSearch] = useState("");
	const searchRef = useRef(null);

	const [mydata, setData] = useState([]);
	useEffect(() => {
		fetch("/data.json") // 👈 fetches from public folder
			.then((response) => {
				if (!response.ok) {
					throw new Error("Network response was not ok");
				}
				return response.json();
			})
			.then((data) => setData(data))
			.catch((error) => console.error("Error fetching data:", error));
	}, []);

	// Memoize filtered data based on search input
	const filteredData = useMemo(() => {
		if (search.length > 3) {
			return mydata.filter(
				(item) =>
					item.heading &&
					item.heading.toLowerCase().includes(search.toLowerCase())
			);
		} else {
			return []; // or return mydata if you want to show all data when search is empty
		}
	}, [search, mydata]);

	// Memoize length of filtered data
	const len = useMemo(() => filteredData.length, [filteredData]);

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;

			if (currentScrollY > lastScrollY) {
				// Scrolling down
				setIsScrollingUp(false);
			} else {
				// Scrolling up
				setIsScrollingUp(true);
			}

			setLastScrollY(currentScrollY);
		};

		window.addEventListener("scroll", handleScroll);

		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [lastScrollY]);

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (
				searchRef.current &&
				!searchRef.current.contains(event.target) &&
				event.target !== document.documentElement &&
				event.target !== document.body
			) {
				setSearch("");
				setSearchBtn(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<div className="relative ">
			<Search
				filteredData={filteredData}
				search={search}
				setSearch={setSearch}
				len={len}
				searchbtn={searchbtn}
				searchRef={searchRef}
				setSearchBtn={setSearchBtn}
			/>
			<NavLg
				menu={menu}
				setMenu={setMenu}
				setSearchBtn={setSearchBtn}
				searchbtn={searchbtn}
				isScrollingUp={isScrollingUp}
			/>
			{/* Cart Sidebar */}
		</div>
	);
}
