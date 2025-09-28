import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Form,
  Select,
  Breadcrumb,
  Row,
  Col,
  Modal,
  message,
  Space,
  Typography,
  Descriptions,
  Table,
  Tag,
  Divider,
  Empty,
  Spin,
} from "antd";
import {
  GiftOutlined,
  HomeOutlined,
  ShoppingCartOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./MyOrder.css";
import useOrders from "../hooks/order";
import Image from "../components/Image";
const PaymentMethod = {
  CASH: "CASH",
  BANK_TRANSFER: "BANK_TRANSFER",
};

const { Title, Text } = Typography;

const MyOrder = ({ messageApi }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const { addOrder, myOrders, loading: loadingOrders, fetchMyOrders, getOrderDetail } = useOrders();

  // Hàm xem chi tiết đơn hàng
  const handleViewDetail = async record => {
    try {
      console.log(record);

      setDetailLoading(true);
      setSelectedOrder(record);
      setIsModalOpen(true);

      // Nếu có API để lấy chi tiết đơn hàng, bạn có thể gọi ở đây
      // const detailData = await getOrderDetail(record.id);
      // setSelectedOrder({...record, items: detailData.items});
    } catch (error) {
      messageApi.error("Không thể lấy chi tiết đơn hàng");
      console.error("Error fetching order details:", error);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  const getStatusTag = status => {
    switch (status) {
      case "CONFIRMED":
        return <Tag color="green">Đã xác nhận</Tag>;
      case "PENDING":
        return <Tag color="orange">Chờ xác nhận</Tag>;
      case "CANCELED":
        return <Tag color="red">Đã hủy</Tag>;
      case "DELIVERED":
        return <Tag color="blue">Đã giao hàng</Tag>;
      default:
        return <Tag color="default">{status}</Tag>;
    }
  };

  const formatDate = dateString => {
    const date = new Date(dateString);
    return `${date.getDate()}/${
      date.getMonth() + 1
    }/${date.getFullYear()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, "0")}`;
  };

  // Khai báo columns cho table
  const columns = [
    {
      title: "Mã đơn hàng",
      dataIndex: "code",
      key: "code",
      render: code => <div style={{ fontWeight: "bold" }}>#{code}</div>,
    },
    {
      title: "Ngày đặt",
      dataIndex: "createdAt",
      key: "createdAt",
      render: date => (
        <div>
          <ClockCircleOutlined style={{ marginRight: 8 }} />
          {formatDate(date)}
        </div>
      ),
    },
    {
      title: "Tên khách hàng",
      dataIndex: "fullName",
      key: "fullName",
    },
    {
      title: "Địa chỉ",
      dataIndex: "shippingAddress",
      key: "shippingAddress",
      ellipsis: true,
    },
    {
      title: "Tổng tiền",
      dataIndex: "totalAmount",
      key: "totalAmount",
      render: amount => (
        <div style={{ fontWeight: "bold", color: "#ff4d4f" }}>{amount.toLocaleString()}đ</div>
      ),
    },
    {
      title: "Giảm giá",
      dataIndex: "coupon",
      key: "coupon",
      render: coupon =>
        coupon ? (
          <div>
            <GiftOutlined style={{ color: "#52c41a", marginRight: 5 }} />
            <span>
              {coupon.code} (
              {coupon.discountType === "VALUE"
                ? `${coupon.value.toLocaleString()}đ`
                : `${coupon.value}%`}
              )
            </span>
          </div>
        ) : (
          <span>-</span>
        ),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: status => getStatusTag(status),
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_, record) => (
        <Button type="link" icon={<FileTextOutlined />} onClick={() => handleViewDetail(record)}>
          Chi tiết
        </Button>
      ),
    },
  ];

  useEffect(() => {
    fetchMyOrders();
  }, [fetchMyOrders]);
  console.log(selectedOrder?.productDetails);

  return (
    <div className="cart-page">
      <Header />
      <div className="cart-breadcrumb">
        <Breadcrumb className="product-breadcrumb" separator=">">
          <Breadcrumb.Item href="/">
            <HomeOutlined />
            <span>Trang chủ</span>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <span>Đơn hàng của tôi</span>
          </Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div className="my-orders-container">
        <div className="order-header">
          <Title level={2}>Đơn hàng của tôi</Title>
          <Text type="secondary">Theo dõi và quản lý các đơn hàng của bạn</Text>
        </div>

        <Divider />

        {loadingOrders ? (
          <div className="loading-orders">Đang tải danh sách đơn hàng...</div>
        ) : myOrders && myOrders.length > 0 ? (
          <Table
            dataSource={myOrders}
            columns={columns}
            rowKey="id"
            pagination={false}
            className="orders-table"
          />
        ) : (
          <Empty description="Bạn chưa có đơn hàng nào" image={Empty.PRESENTED_IMAGE_SIMPLE} />
        )}
      </div>

      {/* Modal Chi tiết đơn hàng */}
      <Modal
        title={<div className="order-detail-title">Chi tiết đơn hàng #{selectedOrder?.code}</div>}
        open={isModalOpen}
        onCancel={handleCloseModal}
        footer={null}
        width={800}
        className="order-detail-modal"
        destroyOnClose
      >
        {detailLoading ? (
          <div className="modal-loading">
            <Spin size="large" />
            <div>Đang tải thông tin đơn hàng...</div>
          </div>
        ) : (
          selectedOrder && (
            <div className="order-detail-content">
              <div className="order-detail-section">
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="Trạng thái" span={2}>
                    {getStatusTag(selectedOrder.status)}
                  </Descriptions.Item>
                  <Descriptions.Item label="Ngày đặt hàng">
                    {formatDate(selectedOrder.createdAt)}
                  </Descriptions.Item>
                  <Descriptions.Item label="Mã đơn hàng">#{selectedOrder.code}</Descriptions.Item>
                  <Descriptions.Item label="Khách hàng" span={2}>
                    {selectedOrder.fullName}
                  </Descriptions.Item>
                  <Descriptions.Item label="Số điện thoại">
                    {selectedOrder.phoneNumber || "Không có"}
                  </Descriptions.Item>
                  <Descriptions.Item label="Địa chỉ giao hàng" span={2}>
                    {selectedOrder.shippingAddress}
                  </Descriptions.Item>
                </Descriptions>
              </div>

              <Divider orientation="left">Chi tiết sản phẩm</Divider>

              {/* Giả định rằng chúng ta có dữ liệu sản phẩm chi tiết - thêm API riêng nếu cần */}
              <div className="order-items">
                {/* Mẫu đơn hàng - thay thế bằng dữ liệu thực từ API */}
                {selectedOrder?.orderDetails &&
                  selectedOrder.orderDetails.map((item, index) => (
                    <div className="order-item" key={index}>
                      <div className="order-item-image">
                        <div className="placeholder-image">
                          <Image
                            fileName={item?.productDetail?.images[0]?.fileName}
                            alt="Sản phẩm mẫu"
                            containerStyle="product-image"
                          />
                        </div>
                      </div>
                      <div className="order-item-details">
                        <div className="order-item-name">{item?.productDetail?.name}</div>
                        <div className="order-item-variant">
                          Size: {item?.productDetail?.size?.name} | Màu:{" "}
                          {item?.productDetail?.color?.name}
                        </div>
                        <div className="order-item-price">
                          <span>{item?.priceAtTime?.toLocaleString()}đ</span> x{" "}
                          <span>{item?.quantity}</span>
                        </div>
                      </div>
                      <div className="order-item-total">
                        {(item?.priceAtTime * item?.quantity)?.toLocaleString()}đ
                      </div>
                    </div>
                  ))}

                {/* Thêm mẫu sản phẩm khác nếu cần */}
              </div>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Tổng tiền hàng:</span>
                  <span>
                    {selectedOrder?.orderDetails
                      ?.reduce((total, item) => total + item?.priceAtTime * item?.quantity, 0)
                      .toLocaleString()}
                    đ
                  </span>
                </div>

                {selectedOrder?.coupon && (
                  <div className="summary-row discount">
                    <span>Giảm giá:</span>
                    <span>
                      -
                      {selectedOrder.coupon.discountType === "VALUE"
                        ? `${selectedOrder.coupon.value.toLocaleString()}đ`
                        : `${selectedOrder.coupon.value}%`}
                    </span>
                  </div>
                )}

                <div className="summary-row shipping">
                  <span>Phí vận chuyển:</span>
                  <span>0đ</span>
                </div>

                <div className="summary-row total">
                  <span>Thành tiền:</span>
                  <span>{selectedOrder.totalAmount.toLocaleString()}đ</span>
                </div>
              </div>

              <Divider />

              <div className="order-actions">
                <Button type="primary" onClick={handleCloseModal}>
                  Đóng
                </Button>
              </div>
            </div>
          )
        )}
      </Modal>

      <Footer />
    </div>
  );
};

export default MyOrder;
