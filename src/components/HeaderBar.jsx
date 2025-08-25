import React from "react";
import { Layout, Button } from "antd";

const { Header } = Layout;

const HeaderBar = () => {
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <Header style={{ display: "flex", justifyContent: "space-between", color: "white" }}>
      <h2 style={{ color: "white" }}>E-commerce Admin</h2>
      <Button onClick={handleLogout}>Đăng xuất</Button>
    </Header>
  );
};

export default HeaderBar;
