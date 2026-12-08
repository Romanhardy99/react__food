// import logo from './logo.svg';
import './App.css';
import Layout from './pages/Layout';
import './App.css';
import Home from './pages/Home';
import { Routes, Route } from 'react-router-dom';
import About from './pages/About';
import Contacts from './pages/Contacts';
import NotFound from './pages/NotFound';


function App() {
    const ABOUT =
    {
        title: "TheMealDB API Guide",
        description:"TheMealDB API is designed to be simple to test in a browser while still supporting production use with a supporter key. The free tier is ideal for development and educational use, while premium access expands the API with the beta V2 endpoints and additional limits.."
    }
    return (
        <>

            <Routes>
                <Route path="/" element={<Layout />}  >
                    <Route index element={<Home />} />
                    <Route path="about" element={<About about={ ABOUT } />} />
                    <Route path="contacts" element={<Contacts />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
