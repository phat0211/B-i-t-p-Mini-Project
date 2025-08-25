import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Form, Input } from "antd";
import { fetchProducts } from "../api/productsApi";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSave = (values) => {
    setProducts(products.map((p) => (p.id === editingProduct.id ? { ...p, ...values } : p)));
    setIsModalOpen(false);
  };

  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Category", dataIndex: "category", key: "category" },
    {
      title: "Image",
      dataIndex: "image",
      render: (img) => <img src={img} alt="" width={50} />,
    },
    {
      title: "Actions",
      render: (_, record) => (
        <>
          <Button type="link" onClick={() => navigate(`/products/${record.id}`)}>Chi tiết</Button>
          {role === "admin" && (
            <>
              <Button type="link" onClick={() => handleEdit(record)}>Sửa</Button>
              <Button type="link" danger onClick={() => deleteProduct(record.id)}>Xoá</Button>
            </>
          )}
        </>
      ),
    },
  ];

  return (
    <>
      <Table rowKey="id" dataSource={products} columns={columns} />

      <Modal open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => document.getElementById("editProductForm").click()}>
        <Form id="editProductForm" initialValues={editingProduct} onFinish={handleSave}>
          <Form.Item name="title" label="Title"><Input /></Form.Item>
          <Form.Item name="price" label="Price"><Input /></Form.Item>
          <Form.Item name="category" label="Category"><Input /></Form.Item>
          <Button type="primary" htmlType="submit">Save</Button>
        </Form>
      </Modal>
    </>
  );
};

export default Products;
