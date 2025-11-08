import Swal from "sweetalert2";


const AddCoffee = () => {

    const handleAddCoffee = event => {

        //get data from the form
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee);


        //send data to the server
        fetch('http://localhost:5000/coffees', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({
                        title: "Added Coffee Successfully",
                        icon: "success",
                        draggable: true
                    });
                    form.reset();
                }
            })
    }


    return (
        <div className='p-24'>
            {/* text section  */}

            <div className='p-12 text-center space-y-4'>
                <h1 className='text-2xl'>ADD COFFEE    </h1>
                <p>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>

            </div>


            {/* form section  */}
            <form action="    " onSubmit={handleAddCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>


                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Name</label>
                        <input type="text" name='name' className="input w-full" placeholder="Enter coffee name" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">chef</label>
                        <input type="text" name='chef' className="input w-full" placeholder="Enter coffee chef" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Supplier</label>
                        <input type="text" name='supplier' className="input w-full" placeholder="Enter coffee supplier" />
                    </fieldset> <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Price</label>
                        <input type="text" name='Price' className="input w-full" placeholder="Enter coffee taste" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">category</label>
                        <input type="text" name='category' className="input w-full" placeholder="Enter coffee category" />
                    </fieldset>

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="fieldset-legend text-xl">Details</label>
                        <input type="text" name='details' className="input w-full" placeholder="Enter coffee Details" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4 col-span-2">
                        <label className="fieldset-legend text-xl">photo</label>
                        <input type="text" name='photo' className="input w-full" placeholder="Enter coffee photo url" />
                    </fieldset>
                    <button className="btn btn-block  col-span-2">Submit</button>




                </div>

            </form>



        </div>
    );
};

export default AddCoffee;