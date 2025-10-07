import React, { useEffect, useRef } from "react";
import AOS from "aos";
import { Icon } from "@iconify/react";
import "aos/dist/aos.css";
import "./collection.css";

export default function Collections() {
	// Refs for scroll containers
	const scrollRef1 = useRef(null);
	const scrollRef2 = useRef(null);
	const scrollRef3 = useRef(null);

	useEffect(() => {
		AOS.init({
			duration: 500,
			easing: "ease-in-out",
			once: true,
		});
	}, []);

	// Scroll functions
	const scrollLeft = (ref) => {
		ref.current.scrollBy({ left: -300, behavior: "smooth" });
	};
	const scrollRight = (ref) => {
		ref.current.scrollBy({ left: 300, behavior: "smooth" });
	};

	return (
		<div className="mb-20 px-4 md:px-10">
			{/* Section Title */}
			<div className="text-center font-lora font-semibold text-3xl md:text-5xl mb-20">
				<h3>Our Popular Collections</h3>
			</div>

			{/* -------- Section 1 -------- */}
			<div className="w-full flex flex-col md:flex-row items-start gap-10">
				<div
					className="md:w-1/3 w-full lg:min-h-[400px] h-auto flex justify-center items-center rounded-xl"
					data-aos="fade-right">
					<div className="space-y-6 h-fit">
						<h2 className="font-lora text-2xl md:text-3xl font-bold">
							Latest Prom Dresses
						</h2>
						<p className="font-poppins text-gray-600 text-base md:text-lg">
							Go to Prom in Style with our latest 2025 Prom Dresses featuring
							dazzling dress designs.
						</p>
						<button className="px-6 py-3 font-lora bg-black text-white text-base md:text-lg font-semibold rounded-full hover:bg-gray-900 transition">
							Explore Collection
						</button>
					</div>
				</div>

				<div className="md:w-2/3 w-full relative">
					<div
						ref={scrollRef1}
						className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar">
						{[1, 2, 3, 4, 5, 6].map((i) => (
							<div
								key={i}
								className="relative group flex-shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[400px] sm:h-[400px] md:h-[450px]">
								<img
									src="https://www.amarra.com/cdn/shop/files/89004Nude_Multi_a_1200x.jpg?v=1748346103"
									alt={`Dress ${i}`}
									className="w-full h-full object-cover rounded-xl shadow-md"
								/>
								<p className="flex justify-center items-center font-poppins text-[22px] absolute bottom-4 right-2 text-white text-sm md:text-base px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-500">
									Dress {i}
									<Icon
										icon="flowbite:arrow-right-outline"
										width="1.5rem"
										height="1.5rem"
										className="ms-5 hidden md:block lg:block"
										style={{ color: "white" }}
									/>
								</p>
							</div>
						))}
					</div>

					{/* Arrows */}
					<button
						onClick={() => scrollLeft(scrollRef1)}
						className="absolute left-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8592;
					</button>
					<button
						onClick={() => scrollRight(scrollRef1)}
						className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8594;
					</button>
				</div>
			</div>

			{/* -------- Section 2 -------- */}
			<div className="w-full flex flex-col md:flex-row items-start gap-10 mt-20">
				<div className="md:w-2/3 w-full relative">
					<div
						ref={scrollRef2}
						className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar">
						{[1, 2, 3, 4, 5, 6].map((i) => (
							<div
								key={i}
								className="relative group flex-shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[400px] sm:h-[400px] md:h-[450px]">
								<img
									src="https://www.amarra.com/cdn/shop/files/89004Nude_Multi_a_1200x.jpg?v=1748346103"
									alt={`Dress ${i}`}
									className="w-full h-full object-cover rounded-xl shadow-md"
								/>
								<p className="flex justify-center items-center font-poppins text-[22px] absolute bottom-4 right-2 text-white text-sm md:text-base px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-500">
									Dress {i}
									<Icon
										icon="flowbite:arrow-right-outline"
										width="1.5rem"
										height="1.5rem"
										className="ms-5 hidden md:block lg:block"
										style={{ color: "white" }}
									/>
								</p>
							</div>
						))}
					</div>

					{/* Arrows */}
					<button
						onClick={() => scrollLeft(scrollRef2)}
						className="absolute left-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8592;
					</button>
					<button
						onClick={() => scrollRight(scrollRef2)}
						className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8594;
					</button>
				</div>

				<div
					className="md:w-1/3 w-full lg:min-h-[400px] h-auto flex justify-center items-center rounded-xl"
					data-aos="fade-right">
					<div className="space-y-6 h-fit">
						<h2 className="font-lora text-2xl md:text-3xl font-bold">
							Evening Dresses
						</h2>
						<p className="font-poppins text-gray-600 text-base md:text-lg">
							Step into elegance with our beautiful evening dress collection.
						</p>
						<button className="px-6 py-3 font-lora bg-black text-white text-base md:text-lg font-semibold rounded-full hover:bg-gray-900 transition">
							Explore Collection
						</button>
					</div>
				</div>
			</div>

			{/* -------- Section 3 -------- */}
			<div className="w-full flex flex-col items-start gap-10 mt-20">
				<div
					className="w-full h-auto flex justify-center items-center rounded-xl"
					data-aos="fade-right">
					<div className="space-y-6 h-fit text-center">
						<h2 className="font-lora text-2xl md:text-3xl font-bold">
							Bridal Gowns
						</h2>
						<p className="font-poppins text-gray-600 text-base md:text-lg">
							Find the perfect wedding gown that makes your special day
							unforgettable.
						</p>
						<button className="px-6 py-3 font-lora bg-black text-white text-base md:text-lg font-semibold rounded-full hover:bg-gray-900 transition">
							Explore Collection
						</button>
					</div>
				</div>

				<div className="w-full relative">
					<div
						ref={scrollRef3}
						className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar">
						{[1, 2, 3, 4, 5, 6].map((i) => (
							<div
								key={i}
								className="relative group flex-shrink-0 w-[250px] sm:w-[300px] md:w-[350px] h-[400px] sm:h-[400px] md:h-[450px]">
								<img
									src="https://www.amarra.com/cdn/shop/files/89004Nude_Multi_a_1200x.jpg?v=1748346103"
									alt={`Dress ${i}`}
									className="w-full h-full object-cover rounded-xl shadow-md"
								/>
								<p className="flex justify-center items-center font-poppins text-[22px] absolute bottom-4 right-2 text-white text-sm md:text-base px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-500">
									Dress {i}
									<Icon
										icon="flowbite:arrow-right-outline"
										width="1.5rem"
										height="1.5rem"
										className="ms-5 hidden md:block lg:block"
										style={{ color: "white" }}
									/>
								</p>
							</div>
						))}
					</div>

					{/* Arrows */}
					<button
						onClick={() => scrollLeft(scrollRef3)}
						className="absolute left-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8592;
					</button>
					<button
						onClick={() => scrollRight(scrollRef3)}
						className="absolute right-0 top-1/2 -translate-y-1/2 bg-black text-white p-3 rounded-full shadow hover:bg-gray-800 hidden sm:flex">
						&#8594;
					</button>
				</div>
			</div>
		</div>
	);
}
