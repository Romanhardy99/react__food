import { useState, useEffect } from 'react';
import { getAllCategories } from '../api';
import CategoryList from '../components/CategoryList';
import Preloader from '../components/Preloader';
function Home() {
    const [catalog, setCatalog] = useState([]);

    useEffect(() => {
        getAllCategories().then(data => {
            setCatalog(data.categories);
        });
    }, []);
    return (
        <div className="wrap">
            { /*<h1>Food router homepage</h1>*/}
            {
                catalog.length === 0
                    ?
                    <Preloader />
                    :
                    <CategoryList catalog={catalog} />
            }
        </div>
    )
}
export default Home;