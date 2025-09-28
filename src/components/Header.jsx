import React, { useEffect } from "react";
import { Button, Badge, Dropdown, Space, Avatar } from "antd";
import { Link, useNavigate } from "react-router-dom"; // Thêm import Link
import {
  SearchOutlined,
  PhoneOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  LogoutOutlined,
  NotificationOutlined,
} from "@ant-design/icons";
import logo from "../assets/images/logo.png";
import "./Header.css"; // Thêm file CSS cho Header
import useCarts from "../hooks/cart";
import useOrders from "../hooks/order";

const Header = ({ setSearchTerm }) => {
  const navigate = useNavigate();

  const { fetchCart, carts } = useCarts();
  const { fetchMyOrders, myOrders } = useOrders();
  console.log(myOrders);

  const userMenuItems = [
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Đăng xuất",
      onClick: () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        navigate("/login");
      },
      danger: true,
    },
  ];

  const handleSearch = e => {
    if (setSearchTerm) {
      setSearchTerm && setSearchTerm(e.target.value);
    }
  };
  useEffect(() => {
    fetchCart();
    fetchMyOrders();
  }, [fetchCart, fetchMyOrders]);
  return (
    <header className="main-header">
      <div className="header-main">
        <div className="container">
          <div className="header-content">
            <div onClick={() => navigate("/home")} style={{ cursor: "pointer" }} className="logo">
              <img src={logo} alt="logo" className="logo-img" />
            </div>
            {window.location.pathname === "/home" && (
              <div className="search-bar">
                <input
                  type="text"
                  onChange={handleSearch}
                  placeholder="Tìm kiếm..."
                  className="search-input"
                />
                <Button type="primary" icon={<SearchOutlined />} className="search-btn"></Button>{" "}
              </div>
            )}
            <div className="header-actions">
              <div className="action-item">
                <Dropdown
                  menu={{
                    items: userMenuItems,
                    className: "action-item",
                  }}
                  placement="bottomRight"
                  arrow
                >
                  <div className="action-item">
                    <UserOutlined className="action-icon" />
                    <div className="action-text">Tài Khoản</div>
                  </div>
                </Dropdown>
              </div>
              <div className="action-item" onClick={() => navigate("/my-orders")}>
                <Badge count={myOrders.length} className="cart-badge">
                  <NotificationOutlined className="action-icon" />
                </Badge>

                <span className="action-text">Đơn hàng của tôi</span>
              </div>
              <div onClick={() => navigate("/gio-hang")} className="action-item">
                <Badge count={carts.length} className="cart-badge">
                  <ShoppingCartOutlined className="action-icon" />
                </Badge>
                <span className="action-text">Giỏ hàng</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Navigation */}
      <nav className="main-nav"></nav>
    </header>
  );
};

export default Header;
