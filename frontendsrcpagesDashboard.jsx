import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import axios from "axios";

export default function Dashboard() {
    const { users, setUsers } = useContext(UserContext);
    const [form, setForm] = useState({ name: "", email: "", phone: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("http://localhost:5000/api/users", form);
        setUsers([...users, res.data]);
        setForm({ name: "", email: "", phone: "" });
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>

            <form onSubmit={handleSubmit} className="mb-6 space-y-2">
                <input
                    className="border p-2"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <input
                    className="border p-2"
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                />
                <input
                    className="border p-2"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                />
                <button className="bg-blue-500 text-white px-4 py-2 rounded">Add User</button>
            </form>

            <ul className="space-y-3">
                {users.map((user) => (
                    <li key={user._id} className="border p-3 rounded">
                        <Link to={`/user/${user._id}`} className="font-semibold">
                            {user.name}
                        </Link>
                        <div>{user.email}</div>
                        <div>{user.phone}</div>
                    </li>
                ))}
            </ul>
        </div>
    );
}