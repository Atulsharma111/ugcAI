import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import {Route, Routes}from 'react-router-dom';
import Loading from './pages/Loading';
import Generator from './pages/Generator';
import MyGeneration from './pages/MyGeneration';
import Plans from './pages/Plans';
import Result from './pages/Result';
import { Community } from './pages/Community';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />	
				<Route path="/generator" element={<Generator />} />
				<Route path="/result/:projectId" element={<Result />} />
				<Route path="/my-generation" element={<MyGeneration />} />
				<Route path="/community" element={<Community />} />
				<Route path="/plans" element={<Plans />} />
				<Route path="/loading" element={<Loading />} />
			</Routes>
			<Footer />
		</>
	);
}
export default App;