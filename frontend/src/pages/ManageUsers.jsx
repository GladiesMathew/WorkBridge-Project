
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../Style.css";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filterRole, setFilterRole] = useState("all");
    const [updatingId, setUpdatingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/users/all", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsers(response.data.users);
        } catch (error) {
            console.log("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // BLOCK / UNBLOCK USER
    const toggleBlock = async (userId) => {
        try {
            setUpdatingId(userId);

            const token = localStorage.getItem("token");

            const response = await API.put(
                `/admin/users/${userId}/block`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user._id === userId
                        ? { ...user, isBlocked: response.data.isBlocked }
                        : user
                )
            );

            alert(response.data.message);

        } catch (error) {
            console.log("Block/Unblock Error:", error);
            alert(
                error.response?.data?.message ||
                "Failed to update user status"
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // DELETE USER
    const deleteUser = async (userId, userName) => {
        const confirmDelete = window.confirm(
            `Are you sure you want to permanently delete ${userName}? This action cannot be undone.`
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(userId);

            const token = localStorage.getItem("token");

            const response = await API.delete(
                `/admin/users/${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers((previousUsers) =>
                previousUsers.filter((user) => user._id !== userId)
            );

            alert(response.data.message);

        } catch (error) {
            console.log("Delete User Error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to delete user"
            );
        } finally {
            setDeletingId(null);
        }
    };

    const filteredUsers = users.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());

        const matchesRole =
            filterRole === "all" || user.role === filterRole;

        return matchesSearch && matchesRole;
    });

    if (loading) {
        return <h2 className="users-loading">Loading Users...</h2>;
    }

    return (
        <div className="manage-users-page">

            <div className="manage-users-header">
                <div>
                    <h1>Manage Users</h1>
                    <p>Manage all registered WorkBridge accounts</p>
                </div>

                <div className="users-total">
                    <span>Total Users</span>
                    <h2>{users.length}</h2>
                </div>
            </div>

            <div className="users-summary">
                <div className="user-summary-card">
                    <h3>{users.filter(u => u.role === "admin").length}</h3>
                    <p>Admins</p>
                </div>

                <div className="user-summary-card">
                    <h3>{users.filter(u => u.role === "client").length}</h3>
                    <p>Clients</p>
                </div>

                <div className="user-summary-card">
                    <h3>{users.filter(u => u.role === "freelancer").length}</h3>
                    <p>Freelancers</p>
                </div>
            </div>

            <div className="users-table-container">

                <div className="users-table-heading">
                    <h2>All Users</h2>

                    <div className="users-filters">
                        <input
                            type="text"
                            placeholder="Search name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={filterRole}
                            onChange={(e) => setFilterRole(e.target.value)}
                        >
                            <option value="all">All Roles</option>
                            <option value="admin">Admin</option>
                            <option value="client">Client</option>
                            <option value="freelancer">Freelancer</option>
                        </select>
                    </div>
                </div>

                <div className="users-table-scroll">
                    <table className="users-table">

                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Joined Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user._id}>

                                    <td>
                                        <div className="user-name-cell">
                                            <div className="user-avatar">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <strong>{user.name}</strong>
                                        </div>
                                    </td>

                                    <td>{user.email}</td>

                                    <td>
                                        <span className={`user-role ${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>

                                    <td>
                                        <span className={
                                            user.isBlocked
                                                ? "user-blocked-status"
                                                : "user-active-status"
                                        }>
                                            {user.isBlocked ? "Blocked" : "Active"}
                                        </span>
                                    </td>

                                    <td>
                                        {user.role !== "admin" ? (
                                            <div className="user-action-buttons">

                                                <button
                                                    className={
                                                        user.isBlocked
                                                            ? "user-unblock-btn"
                                                            : "user-block-btn"
                                                    }
                                                    onClick={() => toggleBlock(user._id)}
                                                    disabled={
                                                        updatingId === user._id ||
                                                        deletingId === user._id
                                                    }
                                                >
                                                    {updatingId === user._id
                                                        ? "Updating..."
                                                        : user.isBlocked
                                                            ? "Unblock"
                                                            : "Block"}
                                                </button>

                                                <button
                                                    className="user-delete-btn"
                                                    onClick={() => deleteUser(
                                                        user._id,
                                                        user.name
                                                    )}
                                                    disabled={
                                                        deletingId === user._id ||
                                                        updatingId === user._id
                                                    }
                                                >
                                                    {deletingId === user._id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>

                                            </div>
                                        ) : (
                                            <span>Protected</span>
                                        )}
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                    {filteredUsers.length === 0 && (
                        <p className="users-empty">
                            No users found.
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default ManageUsers;
