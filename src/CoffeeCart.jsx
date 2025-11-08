import { FaEdit, FaEye } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { Link } from "react-router";
import Swal from "sweetalert2";

const CoffeeCart = ({ coffee, coffees, setCoffees }) => {

    const handleDeleteButton = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:5000/coffees/${coffee._id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: 'Deleted!',
                                text: 'Your Coffee has been deleted.',
                                icon: 'success',
                                timer: 1500
                            });
                            const remaining = coffees.filter(cof => cof._id !== coffee._id);
                            setCoffees(remaining);
                        }
                    })
            }
        });
    }

    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm items-center gap-5">
                <figure className="w-30 h-40">
                    <img
                        className="w-full object-cover "
                        src={coffee.photo}
                        alt="Movie" />
                </figure>
                <div className="card-body">
                    <div className=" card-title font-bold flex gap-2 items-center">Name: <span className="text-base">{coffee.name}</span></div>
                    <div className=" card-title font-bold flex gap-2 items-center">Chef: <span className="text-base">{coffee.chef}</span></div>
                    <div className=" card-title font-bold flex gap-2 items-center">Price: <span className="text-base">$ {coffee.price}</span></div>
                </div>
                <div className="card-actions  flex flex-col gap-5">
                    <Link to={`/coffee-details/${coffee._id}`} className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-3 px-5 rounded "><FaEye /></Link>
                    <Link to={`/update-coffee/${coffee._id}`} className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-3 px-5 rounded "><FaEdit /></Link>
                    {/* Remove the parameter here */}
                    <button onClick={() => handleDeleteButton(coffee._id)} className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-3 px-5 rounded ">
                        <RiDeleteBin5Fill />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCart;