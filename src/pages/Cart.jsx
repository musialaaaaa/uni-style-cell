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
} from "antd";
import { GiftOutlined, HomeOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Cart.css";
import payment1 from "../assets/images/payment-1.png";
import payment2 from "../assets/images/payment-2.png";
import cash from "../assets/icons/cash.svg";
import qr from "../assets/icons/qr.svg";
import useCarts from "../hooks/cart";
import Image from "../components/Image";
import useOrders from "../hooks/order";
import useCoupons from "../hooks/coupons";

const PaymentMethod = {
  CASH: "CASH",
  BANK_TRANSFER: "BANK_TRANSFER",
};

const { Title, Text } = Typography;

const Cart = ({ messageApi }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const { carts, fetchCart, updateCart } = useCarts();
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [formVoucher] = Form.useForm();
  const [paymentMethod, setPaymentMethod] = useState(PaymentMethod.CASH);
  const { addOrder } = useOrders();
  const { getApplyDiscountCode, loading: loadingCoupons } = useCoupons();
  const handleOrder = () => {
    form
      .validateFields()
      .then(values => {
        // Form validation passed
        setIsModalOpen(true);
      })
      .catch(info => {
        // Validation failed
      });
  };

  const handleConfirmOrder = async () => {
    const orderData = {
      fullName: form.getFieldValue("name"),
      phoneNumber: form.getFieldValue("phone"),
      email: form.getFieldValue("email"),
      shippingAddress: form.getFieldValue("address"),
      paymentMethod: paymentMethod,
      couponId: appliedCoupon ? appliedCoupon.id : null,
      returnUrl: window.location.origin,
      cancelUrl: window.location.origin,
    };

    const res = await addOrder(orderData);
    if (res.message == "OK" && paymentMethod == PaymentMethod.BANK_TRANSFER) {
      messageApi.success("Đặt hàng thành công! Cảm ơn bạn đã mua hàng.");
      window.location.href = res.data.checkoutUrl;
    } else if (res.message == "OK" && paymentMethod == PaymentMethod.CASH) {
      messageApi.success("Đặt hàng thành công! Cảm ơn bạn đã mua hàng.");
      setTimeout(() => {
        window.location.href = window.location.origin;
      }, 3000);
    } else {
      messageApi.error("Đặt hàng thất bại! " + res);
    }
  };

  const applyCoupon = async values => {
    const { couponCode } = values;
    try {
      if (couponCode.trim()) {
        const res = await getApplyDiscountCode(couponCode);
        if (res?.code === couponCode) {
          setAppliedCoupon(res);
          formVoucher.resetFields();
          messageApi.success(`Áp dụng mã "${res.code}" thành công`);
        } else {
          messageApi.error("Mã giảm giá không hợp lệ");
        }
      }
    } catch (error) {
      messageApi.error("Mã giảm giá không hợp lệ");
      return;
    }
  };
  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleUpdateCart = payload => {
    // Logic to update cart item quantity
    updateCart(payload);
  };

  const calculateTotal = () => {
    const subtotal = carts.reduce((sum, item) => sum + item.productDetail.price * item.quantity, 0);
    let discount = 0;

    if (appliedCoupon) {
      if (appliedCoupon.discountType === "PERCENT") {
        discount = subtotal * (appliedCoupon.value / 100);
      } else {
        discount = appliedCoupon.value;
      }
    }

    return {
      subtotal,
      discount: Math.min(discount, subtotal),
      total: Math.max(0, subtotal - discount),
    };
  };

  const { subtotal, total: totalPrice, discount } = calculateTotal();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);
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
            <span>Giỏ hàng</span>
          </Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div className="cart-title-section">
        <ShoppingCartOutlined style={{ fontSize: 64, color: "#ff4d4f" }} />
        <h1 className="cart-title-main">Giỏ hàng</h1>
      </div>
      {carts.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 0" }}>Giỏ hàng của bạn đang trống</div>
      ) : (
        <div className="cart-container">
          <div className="cart-content">
            {/* Left Side - Cart Items */}
            <div className="cart-items">
              <div className="cart-item-box">
                {carts?.map(cart => {
                  return (
                    <div style={{ display: "flex", flexDirection: "column" }} key={cart.id}>
                      <div className="cart-item-img">
                        <Image fileName={cart?.productDetail?.images?.[0]?.fileName} />
                      </div>
                      <div className="cart-item-info">
                        <div className="cart-item-header">
                          <p className="cart-item-name">
                            <p>{cart?.productDetail?.name}</p>
                            <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                              {cart?.productDetail?.size?.name} - {cart?.productDetail?.color?.name}
                            </p>
                          </p>

                          <div className="cart-item-actions">
                            <Button
                              onClick={() =>
                                handleUpdateCart({
                                  productDetailId: cart.productDetail.id,
                                  quantity: cart.quantity - 1,
                                })
                              }
                              size="small"
                            >
                              -
                            </Button>
                            <Input
                              value={cart.quantity}
                              style={{ width: 40, textAlign: "center" }}
                              size="small"
                            />
                            <Button
                              onClick={() =>
                                handleUpdateCart({
                                  productDetailId: cart.productDetail.id,
                                  quantity: cart.quantity + 1,
                                })
                              }
                              size="small"
                            >
                              +
                            </Button>
                          </div>

                          <div className="cart-item-price">
                            <span className="price-current">
                              {(cart?.productDetail?.price * cart?.quantity)?.toLocaleString()} đ
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="cart-promo-toggle">
                  <Row gutter={8} align="middle">
                    {!appliedCoupon && (
                      <Form
                        form={formVoucher}
                        onFinish={applyCoupon}
                        style={{ width: "100%", display: "flex" }}
                      >
                        <Col span={12}>
                          <Form.Item name="couponCode">
                            <Input
                              className="coupon-input-field"
                              placeholder="Nhập mã giảm giá..."
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12} style={{ textAlign: "right" }}>
                          <Button
                            type="primary"
                            htmlType="submit"
                            disabled={!!appliedCoupon}
                            loading={loadingCoupons}
                          >
                            Áp dụng
                          </Button>
                        </Col>
                      </Form>
                    )}
                    {appliedCoupon && (
                      <div
                        style={{
                          marginTop: 8,
                          padding: 8,
                          background: "#f6ffed",
                          border: "1px solid #b7eb8f",
                          borderRadius: 4,
                        }}
                      >
                        <Row justify="space-between" align="middle">
                          <Col>
                            <Space>
                              <GiftOutlined style={{ color: "#52c41a" }} />
                              <div>
                                <Text strong style={{ color: "#52c41a", fontSize: 12 }}>
                                  {appliedCoupon.code}
                                </Text>
                              </div>
                            </Space>
                          </Col>
                          <Col>
                            <Button
                              type="text"
                              size="small"
                              onClick={() => setAppliedCoupon(null)}
                              style={{ color: "#52c41a" }}
                            >
                              ×
                            </Button>
                          </Col>
                        </Row>
                      </div>
                    )}
                  </Row>
                </div>
                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Tổng tiền:</span>
                    <span>{subtotal?.toLocaleString()} đ</span>
                  </div>

                  {discount > 0 && (
                    <Row justify="space-between" style={{ marginBottom: 4 }}>
                      <Text style={{ fontSize: 13 }}>Giảm giá:</Text>
                      <Text style={{ color: "#52c41a", fontSize: 13 }}>
                        -{discount?.toLocaleString()}đ
                      </Text>
                    </Row>
                  )}

                  <div className="summary-row total">
                    <span>Cần thanh toán:</span>
                    <span>{totalPrice?.toLocaleString()} đ</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Order Info */}
            <div className="order-info">
              <h2 className="order-title">Thông tin đặt hàng</h2>
              <div className="order-note">
                Chú ý các nội dung có dấu <span style={{ color: "red" }}>*</span> bạn cần phải nhập
              </div>
              <Form
                autoComplete="off"
                form={form}
                layout="vertical"
                onFinish={handleOrder}
                className="order-form"
              >
                <Form.Item
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập họ và tên",
                      validator: (_, value) => {
                        if (!value || value.trim() === "") {
                          return Promise.reject("Vui lòng nhập họ và tên");
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                  label="Họ và tên"
                  name="name"
                >
                  <Input placeholder="Nhập họ và tên" />
                </Form.Item>
                <Form.Item
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập số điện thoại",
                      validator: (_, value) => {
                        if (!value || value.trim() === "") {
                          return Promise.reject("Vui lòng nhập số điện thoại");
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                  label="Số điện thoại"
                  name="phone"
                >
                  <Input placeholder="Nhập số điện thoại" />
                </Form.Item>

                <Form.Item
                  name="address"
                  label="Địa chỉ nhận hàng"
                  rules={[
                    {
                      required: true,
                      message: "Vui lòng nhập địa chỉ nhận hàng",
                      validator: (_, value) => {
                        if (!value || value.trim() === "") {
                          return Promise.reject("Vui lòng nhập địa chỉ nhận hàng");
                        }
                        return Promise.resolve();
                      },
                    },
                  ]}
                >
                  <Input.TextArea placeholder="Nhập địa chỉ nhận hàng" />
                </Form.Item>
                <Form.Item name="note" label="Ghi chú">
                  <Input.TextArea placeholder="Nhập ghi chú" />
                </Form.Item>
                <Button
                  type="primary"
                  block
                  size="large"
                  className="order-btn"
                  onClick={handleOrder}
                >
                  Xác nhận và đặt hàng
                </Button>
              </Form>
            </div>
          </div>
        </div>
      )}
      <Modal
        open={isModalOpen}
        footer={null}
        onCancel={handleModalClose}
        centered
        width={700} // tăng width cho modal
        className="order-success-modal"
      >
        <div className="order-success-content">
          <div className="order-success-header">
            <h2 className="order-success-title">Xác nhận thông tin</h2>
          </div>
          <div className="order-success-icon">
            <div className="order-success-circle">
              <ShoppingCartOutlined style={{ fontSize: 48, color: "#fff" }} />
            </div>
          </div>
          <div className="order-success-thank">
            <div style={{ fontWeight: 500 }}>
              Vui lòng xác nhận lại đơn hàng của cửa hàng uni_style
            </div>
            <div style={{ fontSize: 13, color: "#222" }}>Mời chọn hình thức thanh toán</div>
          </div>
          <div className="order-success-info">
            <div className="info-section">
              <div className="info-title">Thông tin khách hàng</div>
              <div className="info-row">
                <span>Họ tên:</span>
                <span>{form.getFieldValue("name")}</span>
              </div>
              <div className="info-row">
                <span>Số điện thoại:</span>
                <span>{form.getFieldValue("phone")}</span>
              </div>
              <div className="info-row">
                <span>Địa chỉ:</span>
                <span>{form.getFieldValue("address")}</span>
              </div>
            </div>
            <div className="info-section">
              <div className="info-row header">
                <span style={{ flex: 2 }}>Thông tin đơn hàng</span>
                <span style={{ flex: 1, textAlign: "center" }}>Số lượng</span>
                <span style={{ flex: 1, textAlign: "right" }}>Thành giá</span>
              </div>
              {carts.map(cart => (
                <div className="info-row product-row">
                  <div className="product-info-modal">
                    <Image
                      fileName={cart?.productDetail?.images?.[0]?.fileName}
                      containerStyle="modal-product-img"
                    />
                    <div className="modal-product-name">
                      {cart?.productDetail?.name}
                      <br />
                      <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                        {cart?.productDetail?.size?.name} - {cart?.productDetail?.color?.name}
                      </p>
                    </div>
                  </div>
                  <span className="product-qty">{cart?.quantity}</span>
                  <span className="modal-price">
                    {(cart.quantity * cart?.productDetail?.price)?.toLocaleString()} VND
                  </span>
                </div>
              ))}

              <div className="info-row price-row">
                <span></span>
                <span className="label">Tổng :</span>
                <span className="modal-price">{totalPrice?.toLocaleString()} VND</span>
              </div>

              <div className="info-row price-row total">
                <span></span>
                <span className="label">Thanh toán :</span>
                <span className="modal-price">{totalPrice?.toLocaleString()} VND</span>
              </div>
            </div>
            <div className="info-section">
              <div className="info-title">Hình thức thanh toán</div>
              <div className="payment-methods">
                <div
                  className={`payment-method ${
                    paymentMethod === PaymentMethod.CASH ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod(PaymentMethod.CASH)}
                >
                  <img src={cash} alt="cash" className="payment-icon" />
                  <div className="payment-label">Thanh toán khi nhận hàng</div>
                </div>
                <div
                  className={`payment-method ${
                    paymentMethod === PaymentMethod.BANK_TRANSFER ? "selected" : ""
                  }`}
                  onClick={() => setPaymentMethod(PaymentMethod.BANK_TRANSFER)}
                >
                  <img src={qr} alt="qr" className="payment-icon" />
                  <div className="payment-label">Chuyển khoản qua QR</div>
                </div>
              </div>
            </div>
          </div>
          <Button
            type="primary"
            block
            className="modal-pay-btn"
            style={{
              background: "linear-gradient(90deg, #ff4d4f 0%, #ff6b00 100%)",
              border: "none",
              marginTop: "20px",
              marginBottom: "10px",
              paddingLeft: "20px",
              paddingRight: "20px",
              width: "260px",
            }}
            onClick={handleConfirmOrder}
          >
            Thanh toán
          </Button>
        </div>
      </Modal>
      <Footer />
    </div>
  );
};

export default Cart;
