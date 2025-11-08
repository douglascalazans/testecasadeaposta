import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";

const App = () => {
	return (
		<>
			<Header />
			<div className="flex items-center justify-space-between space-x-5">
				<Sidebar />
				<div className="flex flex-col">
					<Home />
					{/* <Footer /> */}
				</div>
			</div>
		</>
	);
};

export default App;
