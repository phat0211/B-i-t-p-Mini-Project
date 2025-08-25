import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input } from "antd";
import { fetchUsers } from "../api/usersApi";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleSave = (values) => {
    setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u)));
    setIsModalOpen(false);
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Website", dataIndex: "website", key: "website" },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => navigate(`/users/${record.id}`)}>Chi tiết</Button>
          {role === "admin" && (
            <>
              <Button type="link" onClick={() => handleEdit(record)}>Sửa</Button>
              <Button type="link" danger onClick={() => deleteUser(record.id)}>Xoá</Button>
            </>
          )}
        </>
      ),
    },
  ];

  return (
    <>
      <Table rowKey="id" dataSource={users} columns={columns} />

      <Modal open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => document.getElementById("editForm").click()}>
        <Form id="editForm" initialValues={editingUser} onFinish={handleSave}>
          <Form.Item name="name" label="Name"><Input /></Form.Item>
          <Form.Item name="email" label="Email"><Input /></Form.Item>
          <Form.Item name="phone" label="Phone"><Input /></Form.Item>
          <Form.Item name="website" label="Website"><Input /></Form.Item>
          <Button type="primary" htmlType="submit">Save</Button>
        </Form>
      </Modal>
    </>
  );
};

export default Users;
