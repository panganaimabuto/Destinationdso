import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Testimonials from './pages/Testimonials';
import Footer from './components/Footer';
import About from './pages/About';
import Destinations from './pages/Destinations';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Beziers_France from './pages/Beziers_France';

import Pura from './pages/Pura';
import Texa from './pages/Texa';
import SigSauer from './pages/SigSauer';
import Previous from './pages/Previous';
import Speakers from './pages/Speakers';
import Rsvp from './pages/Rsvp';
import Privacy from './pages/Privacy';  

import NotFound from './pages/Notfound';
import New from './pages/New';
import Jacksonhole from './pages/Jacksonhole';
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
<Route path="/Testimonials" element={<Testimonials/>} />
<Route path="/About" element={<About/>} />
<Route path="/Destinations" element={<Destinations/>} />
<Route path="/Gallery" element={<Gallery/>} />
<Route path="/Contact" element={<Contact/>} />
<Route path="/Beziers_France" element={<Beziers_France/>} />

<Route path="/Texa" element={<Texa/>} />
<Route path="/SigSauer" element={<SigSauer/>} />
<Route path="/Pura" element={<Pura/>} />
<Route path="/Previous" element={<Previous/>} />
<Route path="/Speakers" element={<Speakers/>} />
<Route path="/Rsvp" element={<Rsvp/>} />
<Route path="/Privacy" element={<Privacy/>} />

<Route path="*" element={<NotFound/>} />
<Route path="/New" element={<New/>} />
<Route path="/Jacksonhole" element={<Jacksonhole/>} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
