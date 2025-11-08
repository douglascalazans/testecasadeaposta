import { IconType } from "react-icons";

interface CategoryProps {
	active?: boolean;
	title: string;
	icon?: IconType;
}

const Category = ({ active, title, icon: Icon }: CategoryProps) => {
	return (
		<div
			className={`flex items-center justify-between gap-2 ${
				active === true ? "bg-red" : "bg-[#1A242D]"
			} h-10 px-7 py-2 rounded-full text-sm font-semibold shadow-md shadow-{#060a0e26} cursor-pointer`}
		>
			{Icon && <Icon />}
			<h1>{title}</h1>
		</div>
	);
};

export default Category;
