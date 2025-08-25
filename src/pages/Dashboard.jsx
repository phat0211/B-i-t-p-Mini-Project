import React from "react";
import { Layout, Menu } from "antd";
import { UserOutlined, ShoppingCartOutlined, DashboardOutlined } from "@ant-design/icons";
import { Outlet, useNavigate } from "react-router-dom";
import HeaderBar from "../components/HeaderBar";

const { Content, Sider } = Layout;

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <HeaderBar />
      <Layout>
        <Sider>
          <Menu
            theme="dark"
            mode="inline"
            onClick={({ key }) => navigate(key)}
            items={[
              { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
              { key: "/users", icon: <UserOutlined />, label: "Users" },
              { key: "/products", icon: <ShoppingCartOutlined />, label: "Products" },
            ]}
          />
        </Sider>
        <Layout>
          <Content style={{ margin: "16px" }}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default Dashboard;
