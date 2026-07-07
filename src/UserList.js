import React, { useState } from 'react'


const UserList = function ({ onDelete }) {
    const [users, setUsers] = useState([
        { id: 1, name: "Arjun" },
        { id: 2, name: "Zara" }
    ]);
    console.log("UserList rendered");
    return (
        <div>
            <ul>
                {users.map(u => (
                    <li key={u.id}>
                        {u.name}
                        <button onClick={() => onDelete(u.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default UserList;