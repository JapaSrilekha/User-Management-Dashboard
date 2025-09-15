import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function UserDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/users/${id}`).then((res) => setUser(res.data));
    }, [id]);

    if (!user) return <p>Loading...</p>;

    return (
        <div className="p-6">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Company: {user.company}</p>
            <p>Address: {user?.address?.city}, {user?.address?.zipcode}</p>
            <p>Geo: {user?.address?.geo?.lat}, {user?.address?.geo?.lng}</p>
        </div>
    );
}