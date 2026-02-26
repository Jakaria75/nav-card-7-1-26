
import './App.css';
import Navbar from './Navbar/Navbar';
import Pricingcard from './pricing card/Pricingcard';
import React, { useEffect, useState } from "react";


const App = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('/pricing.json')
            .then(res => res.json())
            .then(data => setData(data));
    }, []);

    return (
        <>
            <header>
                <Navbar />
            </header>
            <main>
                {data.length === 0 ? (
                    <div>Loading...</div>
                ) : (
                    <Pricingcard data={data} />
                )}
            </main>
        </>
    );
};

export default App;
