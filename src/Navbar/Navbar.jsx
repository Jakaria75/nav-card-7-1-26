import React from 'react';
import { CiMenuBurger } from "react-icons/ci";

const Navbar = () => {
    return (
        <>
            <nav className='flex justify-between items-center p-4'>
                <div className='flex items-center gap-4'>
                    <CiMenuBurger />
                    <h1>My Website</h1>

                </div>
                <div>
                    <ul className='flex  items-center gap-4 '>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
