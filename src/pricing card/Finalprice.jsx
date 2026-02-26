import React from 'react';
import { FaChevronCircleRight } from "react-icons/fa";

const Finalprice = ({ item }) => {
    const { plan, price, billing, features, popular } = item;

    return (
        <div style={{
            backgroundColor: popular ? "#e0f7fa" : "#f5f5f5",
            border: popular ? "2px solid blue" : "1px solid gray",
            padding: "20px",
            margin: "10px",
            borderRadius: "10px",
            width: "250px"
        }}>
            {popular && <p style={{ color: "blue" }}>*This is most uses</p>}

            <h2 className='text-xl font-bold '>{plan}</h2>
            <h3 className='text-lg'>${price} / {billing}</h3>

            <ul className='bg-green-500 p-5 mt-5 rounded-2xl flex-1'>
                {features.map((feature, index) => (
                    <li key={index} className='flex items-center'>
                        <FaChevronCircleRight className='text-white mr-2' />
                        {feature}
                    </li>
                ))}
            </ul>

            <button className="btn btn-soft btn-primary mt-5">Primary</button>
        </div>
    );
};

export default Finalprice;
