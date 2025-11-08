import { useLoaderData } from "react-router";

const CoffeeDetails = () => {
    const singleCoffee = useLoaderData();
    return (
        <div className="md:w-7/12 mx-auto p-10">
            <div className="md:flex justify-center gap-10 p-5   items-center   bg-base-300 shadow-sm">
                <figure>
                    <img
                        src={singleCoffee.photo}
                        alt="Album" />
                </figure>
                <div className="space-y-3">
                    <div className=" text-base font-bold flex gap-2 items-center">Name: <span className="text-xs">{singleCoffee.name}</span></div>
                    <div className=" text-base font-bold flex gap-2 items-center">category: <span className="text-xs">{singleCoffee.category}</span></div>
                    <div className=" text-base font-bold flex gap-2 items-center">Price: <span className="text-xs">$ {singleCoffee.price}</span></div>
                    <div className=" text-base font-bold flex gap-2 items-center">chef: <span className="text-xs"> {singleCoffee.chef}</span></div>
                    <div className=" text-base font-bold flex gap-2 items-center">supplier: <span className="text-xs"> {singleCoffee.supplier}</span></div>
                    <div className=" text-base font-bold flex gap-2 items-center">details: <span className="text-xs"> {singleCoffee.details}</span></div>

                </div>
            </div>
        </div>
    );
};

export default CoffeeDetails;