import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUsers } from "../api/usersApi";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUsers().then((users) => {
      const found = users.find((u) => u.id === parseInt(id));
      setUser(found);
    });
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Chi tiết User</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>
    </div>
  );
};

export default UserDetail;
