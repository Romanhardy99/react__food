import { Outlet } from 'react-router-dom'
import './Layout.css';
import Header from './Header';
import Footer from './Footer';
import './Layout';
function Layout() {
    return (
        <>
            <Header />
            <main className="content">
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}
export default Layout;