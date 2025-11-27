import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import Swal from 'sweetalert2';

const UpdateAdmission = () => {
    const [user, setUser] = useState({});
    const { roll } = useParams();

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const user = Object.fromEntries(formData.entries());

        fetch(`https://mysql-crudserver-production.up.railway.app/user/${roll}`, {
            method: 'PUT',
            body: JSON.stringify(user),
            headers: {
                'Content-type': 'application/json',
            },
        }).then(res => res.json())
            .then(data => {
                if (data.changedRows) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }

    useEffect(() => {
        fetch(`https://mysql-crudserver-production.up.railway.app/user/${roll}`)
            .then(res => res.json())
            .then(data => setUser(data[0]))
    }, [roll])
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen lg:w-[1150px] mx-auto">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold">Update now!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                        <div className="card-body">
                            <form onSubmit={handleUpdate}>
                                <fieldset className="fieldset">

                                    <label className="label">Your name</label>
                                    <input type="text"
                                        name='name'
                                        defaultValue={user?.Name}
                                        className="input" placeholder="Your Name"
                                        required />

                                    <label className="label">Email</label>
                                    <input type="email"
                                        name='email'
                                        defaultValue={user?.Email}
                                        className="input" placeholder="Email"
                                        required />

                                    <label className="label">Gender</label>
                                    <select
                                        name='gender'
                                        defaultValue={user?.Gender}
                                        className="select select-info">
                                        <option>Male</option>
                                        <option>Female</option>
                                    </select>

                                    <label className="label">Your department</label>
                                    <input type="text"
                                        name='department'
                                        defaultValue={user?.Department}
                                        className="input" placeholder="Department"
                                        required />

                                    <label className="label">your District</label>
                                    <input type="text"
                                        name='district'
                                        defaultValue={user?.District}
                                        className="input" placeholder="District"
                                        required />

                                    <label className="label">Your father Name</label>
                                    <input type="text"
                                        name='fatherName'
                                        defaultValue={user?.FatherName}
                                        className="input" placeholder="Father Name"
                                        required />


                                    <button className="btn btn-neutral mt-4">Update</button>
                                </fieldset>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateAdmission;