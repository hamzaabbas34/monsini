import React from "react";
import { Icon } from "@iconify/react";

export default function ExploreCollection() {
	return (
		<div className="flex flex-col justify-center items-center py-20">
			<div className="text-center">
				<h2 className="text-5xl font-lora font-medium">
					The Luxe 2024 Collection
				</h2>
			</div>
			<div className="relative mt-20 h-[700px] w-full">
				<video
					src="https://cdn.shopify.com/videos/c/o/v/21653c3bdfe74035bcf9f538275a0cbc.mp4"
					autoPlay
					loop
					muted
					playsInline
					className="absolute inset-0 w-full h-full object-cover"></video>

				{/* Gradient overlay */}
				<div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

				{/* Text/Button on top */}
				<div className="absolute inset-0 flex items-end justify-end  py-20 ">
					<button className=" flex justify-center items-center px-8 py-4 font-lora text-white text-lg font-semibold tracking-wide rounded-full hover:bg-gray-900 transition duration-300">
						EXPLORE ALL HOMECOMING DRESSES
						<span><Icon
														icon="flowbite:arrow-right-outline"
														width="2rem"
														height="2rem"
														style={{ color: "white" }}
														className="ms-5 lg:block md:block hidden"
													/></span>
					</button>
				</div>
			</div>
		</div>
	);
}
