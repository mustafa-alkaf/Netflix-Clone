import Nav from './component/Nav'
import Trends from './component/Trends'
import Reasons from './component/Reasons';
import Questions from './component/Questions';
import Subscription from './component/Subscription';
import Footer from './component/Footer';

function App() {
  return (
    <>
      <div className=' bg-black text-white'>
        <Nav />
        <Trends />
        <Reasons/>
        <Questions/>
        <Subscription/>
        <Footer/>
      </div>
    </>
  )
}

export default App;