import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {Shell} from './components/Shell';
import {Home,About,Journey,SunderGroup,Leadership,Media,Music,Awards,Contact} from './pages/Pages';
import './styles.css';
function App(){return <BrowserRouter><Shell><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/journey" element={<Journey/>}/><Route path="/sunder-group" element={<SunderGroup/>}/><Route path="/leadership" element={<Leadership/>}/><Route path="/media" element={<Media/>}/><Route path="/music" element={<Music/>}/><Route path="/awards" element={<Awards/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></Shell></BrowserRouter>}
export default App;
