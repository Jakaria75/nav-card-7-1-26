import React from 'react';
import Finalprice from './Finalprice';


const Pricingcard = ({ data }) => {

    return (
        <div className='grid md:grid-cols-3 gap-4 '>
            {data.map((item) => <Finalprice key={item.id} item={item}></Finalprice>)}
        </div>
    );
};

export default Pricingcard;
