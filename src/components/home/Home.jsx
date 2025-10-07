import React, { useState, useEffect } from "react";
// import data from "../../data.json";
import Navbar from "../navbar/Navbar";
import "./Home.css"; // Ensure you create and import the CSS file for styles
import Collections from "./collections/Collections";
import Features from "./Feature/Features";
import Shapingd from "./shaping/ Shapingd";
import Footer from "../Footer/Footer";
import { Link } from "react-router-dom";
import ExploreCollection from "./exploreCollection/ExploreCollection";

const images1 = [
	"https://www.amarra.com/cdn/shop/files/89033Nude_Silver_a_400x.jpg?v=1748400279%20400",
	"https://www.amarra.com/cdn/shop/files/88905Black_Gold_a_5000x.jpg?v=1748254171",
	"https://www.amarra.com/cdn/shop/files/89001Nude_Multi_a_400x.jpg?v=1748345407%20400",
];
const images2 = [
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/54129DustyRose_b.jpg?v=1747650530", // Replace with your image paths
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/54119DustyRose_b.jpg?v=1747649493",
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/54121Gold_a.jpg?v=1747884583",
];
const images3 = [
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/Anniston44016_a.jpg?v=1730371967&width=800", // Replace with your image paths
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/Josie44019_a.jpg?v=1730374451&width=800",
	"https://cdn.shopify.com/s/files/1/0700/2783/7755/files/Ivy89111_a.jpg?v=1730369487&width=800",
];

const text1 = ["Summer", "Winter"]; // Texts corresponding to images

export default function Home() {
	const [currentImageIndex, setCurrentImageIndex] = useState(0);
	const [fade, setFade] = useState(true);

	useEffect(() => {
		const interval = setInterval(() => {
			setFade(false);

			setTimeout(() => {
				setCurrentImageIndex((prevIndex) =>
					prevIndex === images1.length - 1 ? 0 : prevIndex + 1
				);
				setFade(true);
			}, 300); // This timeout should match the transition duration in CSS
		}, 5000); // Change image every 5 seconds

		return () => clearInterval(interval);
	}, []);

	useEffect(() => {
		preloadImages(images1);
		preloadImages(images2);
		preloadImages(images3);
	}, []);

	const preloadImages = (images) => {
		images.forEach((image) => {
			const img = new Image();
			img.src = image;
		});
	};

	return (
		<div className="relative overflow-hidden">
			<Navbar />
			<div className="image-container mt-24">
				<div className="text-overlay">
					<div
						className={`overlay-inside font-Jost-Regular ${
							fade ? "opacity-100" : "opacity-0"
						}`}>
						<Link to={text1[currentImageIndex]?.toLowerCase() || ""}>
							<div className={`text-container font-lora  tron ${fade && " troff"}`}>
								<p>Arrive</p>
								<h2>{text1[currentImageIndex]}</h2>
								<h2>Collections</h2>
								<button>Explore More </button>
							</div>
						</Link>
					</div>
				</div>
				<div className="image-set  im1">
					<img
						src={images1[currentImageIndex]}
						alt="Slideshow"
						className={`image ${fade ? "fade-in" : "fade-out"}`}
					/>
				</div>
				<div className="image-set m2 ">
					<img
						src={images2[currentImageIndex]}
						alt="Slideshow"
						className={`image ${fade ? "fade-in" : "fade-out"}`}
					/>
				</div>
				<div className="image-set  m3">
					<img
						src={images3[currentImageIndex]}
						alt="Slideshow"
						className={`image ${fade ? "fade-in" : "fade-out"}`}
					/>
				</div>
			</div>
			<ExploreCollection />
			<Collections />
			<Features />
			<Shapingd />
			<Footer />
		</div>
	);
}
