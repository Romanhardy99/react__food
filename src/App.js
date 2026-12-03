// import logo from './logo.svg';
import './App.css';
import Layout from './pages/Layout';
import Home from './pages/Home';
import { Routes, Route } from 'react-router-dom';
import Contacts from './pages/Contacts';
import About from './pages/About';


function App() {
  return (
      <>
        
          <Routes>
              <Route        path="/"        element={<Layout    />}  >
                  <Route    index           element={<Home      />} />
                  <Route    path="about"    element={<About     />} />
                  <Route    path="contacts" element={<Contacts  />} />
              </Route>
          </Routes>
      </>
  );
}

export default App;
