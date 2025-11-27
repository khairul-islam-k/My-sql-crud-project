import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const ManageAdmission = () => {
    const [students, setStudents] = useState([]);

    const handleDelete = (RollData) => {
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
                fetch(`https://mysql-crudserver-production.up.railway.app/user/${RollData}`, {
                    method: "DELETE"
                }).then(res => res.json())
                    .then(data => {

                        if (data.affectedRows) {
                            const deleteResult = students.filter(std => std?.Roll !== RollData);
                            setStudents(deleteResult);
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }

                    })

            }
        });

    }

    useEffect(() => {
        fetch("https://mysql-crudserver-production.up.railway.app/users")
            .then(res => res.json())
            .then(data => setStudents(data))
    }, [])
    return (
        <div>

            <div className='w-11/12 mx-auto'>
                <h3 className='text-center text-3xl font-bold py-20'>Manage Admission Student</h3>
                <div className="overflow-x-auto">
                    <table className="table">
                        {/* head */}
                        <thead>
                            <tr>
                                <th>Roll</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Gender</th>
                                <th>District</th>
                                <th>FatherName</th>
                                <th>Department</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* row 1 */}
                            {
                                students.map(student => <tr key={student?.Roll}>
                                    <th>{student?.Roll}</th>
                                    <td>{student?.Name}</td>
                                    <td>{student?.Email}</td>
                                    <td>{student?.Gender}</td>
                                    <td>{student?.District}</td>
                                    <td>{student?.FatherName}</td>
                                    <td>{student?.Department}</td>
                                    <td className='flex gap-2'>
                                        <button onClick={() => handleDelete(student?.Roll)}
                                            className='btn btn-error'>Delete</button>
                                            
                                        <Link to={`/update/${student?.Roll}`}><button className='btn btn-info'>Edit</button></Link>
                                    </td>
                                </tr>)
                            }


                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default ManageAdmission;