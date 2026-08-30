import { useState } from "react";

// const users = [
//     { name: 'Raushan', age: 21 },
//     { name: 'Ankit', age: 22 },
//     { name: 'Ranjan', age: 19 },
//     { name: 'Krishna', age: 20 },
//     { name: 'Prince', age: 21 }
// ];


function DerivedState () {
    const [users, setUsers] = useState([
    { name: 'Raushan', age: 21 },
    { name: 'Ankit', age: 22 },
    { name: 'Ranjan', age: 19 },
    { name: 'Krishna', age: 20 },
    { name: 'Prince', age: 21 }
])

console.log(users);
const userCount = users.length;
const ageCount = users.reduce((accum, currElm) => accum + currElm.age, 0 ) / userCount;


    return (
        <div className= "flex flex-col items-center justify-center h-screen">
            <h1 className="text-green-700 font-bold">Users List</h1>
            <ul className="text-purple-600">
                {users.map((currElm, index) => {
                    return(
                    <li key={index}>
                        {currElm.name} {currElm.age} Years Old
                    </li>
                )
                })}
            </ul>
            <p className="text-white">Total Users: {userCount}</p>
            <p className="text-pink-500">AverageAge : {ageCount} </p>
        </div>
    )
}

export default DerivedState;