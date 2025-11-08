import { useLoaderData } from 'react-router';
import CoffeeCart from './CoffeeCart';
import { use, useState } from 'react';

const Home = () => {
    const initialCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffees);
    console.log(coffees);



    return (

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
            {
                coffees.map(coffee => <CoffeeCart
                    key={coffee._id}
                    setCoffees={setCoffees}
                    coffee={coffee}
                    coffees={coffees}
                >


                </CoffeeCart>)
            }
        </div>
    );
};

export default Home;