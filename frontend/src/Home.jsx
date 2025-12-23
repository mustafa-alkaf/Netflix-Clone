import Homenav from "./component/homenav";
import Trends from "./component/Trends";
import Questions from "./component/Questions";
import Footer from "./component/Footer";

function Home() {
    return (
        <>
            <div className=' bg-black text-white'>
                <Homenav />
                <Trends />
                <Trends />
                <Trends />
                <Trends />
                <Trends />
                <Trends />
                <Questions />
                <Footer/>
            </div>
        </>
    )
}

export default Home;