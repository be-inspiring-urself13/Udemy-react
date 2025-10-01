import Offer from "./components/Offer";
import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import Sale from "./components/Sale";
import Recommanded from "./components/Recommanded";
import Topics from "./components/Topics";
import Poster from "./components/Poster";
import Featured from "./components/Featured";
import Popular from "./components/Popular";
import Footer from "./components/Footer";


function App(){
    return(
        <div>
            <Offer></Offer>
            <Navbar></Navbar>
            <Categories></Categories>
            <Sale></Sale>
            <Recommanded></Recommanded>
            <Topics></Topics>
            <Poster></Poster>
            <Featured></Featured>
            <Popular></Popular>
            <Footer></Footer>
        </div>
    )
}

export default App