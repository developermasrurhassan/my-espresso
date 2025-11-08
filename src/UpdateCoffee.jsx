import { Link, useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {

    const defautvalue = useLoaderData();
    const { _id, name, chef, supplier, price, category, details, photo } = defautvalue;

    const handleUpdateCoffee = event => {

        event.preventDefault();
        const form = event.target
        const formData = new FormData(form)
        const UpdatedCoffee = Object.fromEntries(formData.entries())
        console.log(UpdatedCoffee);

        //send data to backend

        fetch(`http://localhost:5000/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(UpdatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);
                if (data.modifiedCount > 0) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                // form.reset();
            })
    }







    return (
        <div className='p-24'>
            {/* text section  */}

            <div className='p-12 text-cUpdate space-y-4'>
                <h1 className='text-2xl'>UPDATE COFFEE    </h1>

            </div>


            {/* form section  */}
            <form action="    " onSubmit={handleUpdateCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>


                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Name</label>
                        <input type="text" name='name' defaultValue={name} className="input w-full" placeholder="Update coffee name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">chef</label>
                        <input type="text" name='chef' defaultValue={chef} className="input w-full" placeholder="Update coffee chef" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Supplier</label>
                        <input type="text" name='supplier' defaultValue={supplier} className="input w-full" placeholder="Update coffee supplier" />
                    </fieldset> <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Price</label>
                        <input type="text" name='Price' defaultValue={price} className="input w-full" placeholder="Update coffee taste" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">category</label>
                        <input type="text" name='category' defaultValue={category} className="input w-full" placeholder="Update coffee category" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Details</label>
                        <input type="text" name='details' defaultValue={details} className="input w-full" placeholder="Update coffee Details" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 col-span-2">
                        <label className="fieldset-legend text-xl">photo</label>
                        <input type="text" name='photo' defaultValue={photo} className="input w-full" placeholder="Update coffee photo url" />
                    </fieldset>
                    <Link to={`/coffees/${_id}`} className="btn btn-block  col-span-2">Update</Link>




                </div>

            </form>



        </div>
    );
};

export default UpdateCoffee;