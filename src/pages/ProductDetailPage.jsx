import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Breadcrumb, Button, Row, Col, message } from "antd";
import { HomeOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./ProductDetailPage.css";
import ProductCard from "../components/ProductCard";
import { useNavigate, useParams } from "react-router-dom";
import useProducts from "../hooks/product";
import { Select } from "antd";
import Image from "../components/Image";
import useCarts from "../hooks/cart";

const ProductDetailPage = ({ messageApi }) => {
  const { id } = useParams(); //

  const { product, fetchProductId, products, fetchProducts } = useProducts();

  const { loading, error, addCart } = useCarts();

  const [payloadProduct, setPayloadProduct] = useState({
    size: undefined,
    color: undefined,
    type: undefined,
    material: undefined,
    category: product?.category?.code,
    price: product?.price,
    productDetailId: undefined,
  });

  const handleCheckDuplicateProductColor = (array, key) => {
    const uniqueValues = new Map();
    const duplicates = new Map();

    array.forEach(item => {
      const value = item[key]?.id;
      if (uniqueValues.has(value)) {
        duplicates.set(value, item[key]);
      } else {
        uniqueValues.set(value, item[key]);
      }
    });

    return [...uniqueValues.values()];
  };

  useEffect(() => {
    if (product) {
      setPayloadProduct(prev => ({
        ...prev,
        category: product?.category?.code,
        price: product?.price,
      }));
    }
  }, [product]);

  const navigate = useNavigate();
  const productFilenames = useMemo(() => {
    return (
      (product?.productDetails || []).map(detail => detail.images?.map(image => image.fileName)) ||
      []
    ).flat();
  }, [product]);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    if (id) {
      fetchProductId(id);
      fetchProducts();
    }
  }, [id, fetchProductId]);

  useEffect(() => {
    if (productFilenames.length > 0) {
      setSelectedImage(productFilenames?.[0]);
    }
  }, [productFilenames]);

  const addToCart = useCallback(async () => {
    const payload = {
      productDetailId: payloadProduct.productDetailId,
      quantity: 1,
    };
    const res = await addCart(payload);

    if (res === "OK") {
      messageApi.success("Thêm vào giỏ hàng thành công!");
    } else {
      messageApi.error(`Thêm vào giỏ hàng thất bại: ${res}  `);
    }
  }, [payloadProduct]);

  const buyNow = useCallback(async () => {
    const payload = {
      productDetailId: payloadProduct.productDetailId,
      quantity: 1,
    };
    const res = await addCart(payload);
    if (res === "OK") {
      messageApi.success("Thêm vào giỏ hàng thành công!");
      const tmp = setTimeout(() => {
        navigate("/gio-hang");
      }, 1000);
    } else {
      messageApi.error(`Thêm vào giỏ hàng thất bại: ${res}  `);
    }
  }, [payloadProduct]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Thêm hiệu ứng scroll mượt
    });
  }, []); // Empty dependency array để chỉ chạy một lần khi component mount

  const handleThumbnailClick = image => {
    setSelectedImage(image);
  };

  const onChangePayloadProduct = (key, value) => {
    if (key === "material") {
      const productDetail = product?.productDetails?.find(
        detail => detail.material?.code === value && detail.color?.code === payloadProduct.color,
      );
      setSelectedImage(productDetail?.images?.[0]?.fileName || "");
      setPayloadProduct(prev => ({
        ...prev,
        material: productDetail?.material.code,
        size: productDetail?.size.code,
        color: productDetail?.color.code,
        price: productDetail?.price,
        productDetailId: productDetail?.id,
      }));
    }
    if (key === "color") {
      const productDetail = product?.productDetails?.find(detail => detail.color?.code === value);
      setSelectedImage(productDetail?.images?.[0]?.fileName || "");
      setPayloadProduct(prev => ({
        ...prev,
        material: productDetail?.material.code,
        size: productDetail?.size.code,
        color: productDetail?.color.code,
        price: productDetail?.price,
        productDetailId: productDetail?.id,
      }));
    }
    if (key === "size") {
      const productDetail = product?.productDetails?.find(
        detail => detail.size?.code === value && detail.color?.code === payloadProduct.color,
      );
      setSelectedImage(productDetail?.images?.[0]?.fileName || "");
      setPayloadProduct(prev => ({
        ...prev,
        material: productDetail?.material.code,
        size: productDetail?.size.code,
        color: productDetail?.color.code,
        price: productDetail?.price,
        productDetailId: productDetail?.id,
      }));
    }
  };

  const productColors = useMemo(() => {
    return (
      handleCheckDuplicateProductColor(product?.productDetails || [], "color")?.map(detail => ({
        value: detail.code,
        label: detail.name,
      })) || []
    );
  }, [product]);

  const productMaterials = useMemo(() => {
    return (
      handleCheckDuplicateProductColor(product?.productDetails || [], "material")?.map(detail => ({
        value: detail.code,
        label: detail.name,
      })) || []
    );
  }, [product]);

  const productSizes = useMemo(() => {
    const productDetail = product?.productDetails?.filter(
      detail => detail.color?.code === payloadProduct.color,
    );
    return (
      handleCheckDuplicateProductColor(productDetail || [], "size")?.map(detail => ({
        value: detail.code,
        label: detail.name,
      })) || []
    );
  }, [product, payloadProduct.color]);

  return (
    <div className="product-detail-page">
      <Header />
      <div className="product-detail-container">
        {/* Breadcrumb */}
        <Breadcrumb className="product-breadcrumb" separator=">">
          <Breadcrumb.Item href="/">
            <HomeOutlined />
            <span>Trang chủ</span>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <span>Sản phẩm</span>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <span>Chi tiết sản phẩm</span>
          </Breadcrumb.Item>
        </Breadcrumb>

        <div className="product-detail-main">
          <div className="product-images">
            <div className="main-image">
              <Image fileName={selectedImage} containerStyle={"main-product-img"} />
            </div>
            <div className="thumbnail-list">
              <div className="thumbnail-track">
                {productFilenames.map((img, idx) => (
                  <div
                    key={idx}
                    className={`thumbnail-item ${selectedImage === img ? "active" : ""}`}
                    onClick={() => handleThumbnailClick(img)}
                  >
                    <Image fileName={img} containerStyle={"thumbnail-img"} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product?.name}</h1>
              <div className="product-price">
                <span className="current-price">{payloadProduct?.price?.toLocaleString()}đ</span>
              </div>
            </div>

            <div className="product-details">
              <table className="details-table">
                <tbody>
                  <tr>
                    <td className="label">MÃ:</td>
                    <td className="value">{product?.code}</td>
                  </tr>
                  <tr>
                    <td className="label">MÀU SẮC CHI TIẾT:</td>
                    <td className="value">
                      <Select
                        value={payloadProduct.color}
                        className="input-select"
                        options={productColors}
                        placeholder="Chọn mã màu sản phẩm"
                        onChange={value => onChangePayloadProduct("color", value)}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="label">KIỂU ÁO:</td>
                    <td className="value">{product?.category?.name}</td>
                  </tr>

                  <tr>
                    <td className="label">CHẤT LIỆU:</td>
                    <td className="value">
                      <Select
                        disabled={true}
                        value={payloadProduct.material}
                        className="input-select"
                        options={productMaterials}
                        placeholder="Chọn chất liệu sản phẩm"
                        onChange={value => onChangePayloadProduct("material", value)}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className="label">Size:</td>
                    <td className="value">
                      <Select
                        disabled={payloadProduct.color ? false : true}
                        value={payloadProduct.size}
                        className="input-select"
                        options={productSizes}
                        placeholder="Chọn kích thước sản phẩm"
                        onChange={value => onChangePayloadProduct("size", value)}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="product-actions">
              <Button
                disabled={!!!payloadProduct.productDetailId}
                onClick={buyNow}
                type="primary"
                size="large"
                className="buy-now-btn"
              >
                MUA NGAY
                <span className="delivery-note">Giao hàng miễn phí hoặc nhận tại shop</span>
              </Button>
              <Button
                disabled={!!!payloadProduct.productDetailId}
                type="default"
                size="large"
                className="add-cart-btn"
                onClick={addToCart}
              >
                <ShoppingCartOutlined />
                Thêm giỏ hàng
              </Button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2 className="section-title">SẢN PHẨM LIÊN QUAN</h2>
          <Row gutter={[24, 24]}>
            {products
              ?.filter(product => product.imageFileName && product.status === "ACTIVE")
              .map(product => {
                const productRef = {
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.imageFileName,
                  originalPrice: product.originalPrice,
                };
                return (
                  <Col xs={24} sm={12} md={8} key={product.id}>
                    <ProductCard product={productRef} />
                  </Col>
                );
              })}
          </Row>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
