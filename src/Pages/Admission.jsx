import React, { useEffect, useState } from 'react';

const Admission = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetch("https://mysql-crudserver-production.up.railway.app/users")
            .then(res => res.json())
            .then(data => setStudents(data))
    }, [])
    return (
        <div>

            <div className='w-11/12 mx-auto'>
            <h3 className='text-center text-3xl font-bold py-20'>Admission Student</h3>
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
                                </tr>)
                            }


                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default Admission;