import React, { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = ({ username, password }) => {
    setLoading(true);

    if (username === "admin" && password === "admin1234") {
      localStorage.setItem("isLoggedIn", true);
      localStorage.setItem("role", "admin");
      message.success("Đăng nhập Admin thành công!");
      navigate("/");
    } else if (username === "user" && password === "user1234") {
      localStorage.setItem("isLoggedIn", true);
      localStorage.setItem("role", "user");
      message.success("Đăng nhập User thành công!");
      navigate("/");
    } else {
      message.error("Sai tài khoản hoặc mật khẩu!");
    }
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <Card title="Đăng nhập" style={{ width: 300 }}>
        <Form onFinish={onFinish}>
          <Form.Item name="username" rules={[{ required: true, message: "Nhập username!" }]}>
            <Input placeholder="Username" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: "Nhập password!" }]}>
            <Input.Password placeholder="Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Login
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
