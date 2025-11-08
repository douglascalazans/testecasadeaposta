import Category from "./Category";
import { MdOutlineCasino, MdOutlineSportsSoccer, MdOutlineCasino as MdOutlineCasino2, MdOutlineCasino as MdOutlineCasino3, MdOutlineCasino as MdOutlineCasino4, MdOutlineCasino as MdOutlineCasino5 } from "react-icons/md";


const Categories = () => {
	return (
		<div className="w-full flex items-center justify-start space-x-5">
			<Category active={true} title="Salão" />
			<Category icon={MdOutlineCasino} title="Slots em Destaque" />
			<Category icon={MdOutlineSportsSoccer} title="Cassino Ao Vivo" />
			<Category icon={MdOutlineCasino2} title="Jogos Ao vivo" />
			<Category icon={MdOutlineCasino3} title="Originais da Blaze" />
			<Category icon={MdOutlineCasino4} title="Novos Jogos" />
			<Category icon={MdOutlineCasino5} title="Jogos de Mesa" />
			
			
		</div>
	);
};

export default Categories;
