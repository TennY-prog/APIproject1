
import { useEffect, useState } from 'react';
import axios from 'axios';
import './UserList.css'; // Optional: if we want to separate styles

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

const UserList = () => {
    const [listOfUser, setListOfUser] = useState<User[]>([]);

    useEffect(() => {
        axios
            .get<User[]>('https://jsonplaceholder.typicode.com/users')
            .then((response: { data: User[] }) => {
                setListOfUser(response.data);
            })
            .catch((error: unknown) => {
                console.error('Error fetching data:', error);
            });
    }, []);

    return (
        <div className="user-list-container">
            <h1>List of Users</h1>
            <div className="user-list">
                {listOfUser.map((user) => (
                    <div key={user.id} className="user-card">
                        <h2>{user.name}</h2>
                        <p><strong>Username:</strong> {user.username}</p>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
