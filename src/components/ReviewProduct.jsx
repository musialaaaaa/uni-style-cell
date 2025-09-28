import React from 'react';
import { Button, Rate } from 'antd';
import './ReviewProduct.css';

const reviews = [
  {
    id: 1, 
    rating: 5,
    count: 20
  },
  {
    id: 2,
    rating: 4,
    count: 0
  },
  {
    id: 3,
    rating: 3,
    count: 0
  },
  {
    id: 4,
    rating: 2,
    count: 0
  },
  {
    id: 5,
    rating: 1,
    count: 0
  }
];

const userReviews = [
  {
    id: 1,
    author: "Phạm Minh Phương",
    rating: 5,
    comment: "Nhận xét: máy thiết kế ổn áp đổ, dùng được cả 2 sim, bắt sóng cũng mạnh, kha hai long khi bỏ tiền ra mua nó",
    date: "4 ngày trước",
    source: "Đã mua tại San's Mobile" // Thêm source
  },
  {
    id: 1,
    author: "Phạm Minh Phương",
    rating: 5,
    comment: "Nhận xét: máy thiết kế ổn áp đổ, dùng được cả 2 sim, bắt sóng cũng mạnh, kha hai long khi bỏ tiền ra mua nó",
    date: "4 ngày trước",
    source: "Đã mua tại San's Mobile" // Thêm source
  },
	  {
    id: 1,
    author: "Phạm Minh Phương",
    rating: 5,
    comment: "Nhận xét: máy thiết kế ổn áp đổ, dùng được cả 2 sim, bắt sóng cũng mạnh, kha hai long khi bỏ tiền ra mua nó",
    date: "4 ngày trước",
    source: "Đã mua tại San's Mobile" // Thêm source
  },
	  {
    id: 1,
    author: "Phạm Minh Phương",
    rating: 5,
    comment: "Nhận xét: máy thiết kế ổn áp đổ, dùng được cả 2 sim, bắt sóng cũng mạnh, kha hai long khi bỏ tiền ra mua nó",
    date: "4 ngày trước",
    source: "Đã mua tại San's Mobile" // Thêm source
  },
];

const ProductReviews = () => {
  return (
    <div className="product-reviews">
      <h2>Đánh giá sản phẩm</h2>
      
      <div className="rating-summary">
        <div className="rating-average">
          <div className="average-score">5/5</div>
          <Rate disabled defaultValue={5} />
          <div className="total-reviews">20 đánh giá</div>
        </div>
        
        <div className="rating-bars">
          {reviews.map(review => (
            <div key={review.id} className="rating-bar-item">
              <span>{review.rating}</span>
              <div className="rating-bar">
                <div 
                  className="rating-bar-fill" 
                  style={{width: `${(review.count/20)*100}%`}}
                ></div>
              </div>
              <span>{review.count}</span>
            </div>
          ))}
        </div>
        
        <Button type="primary" className="review-btn">
          GỬI ĐÁNH GIÁ
        </Button>
      </div>

      <div className="user-reviews">
        {userReviews.map(review => (
          <div key={review.id} className="review-item">
            <div className="review-header">
              <span className="author-avatar">P</span>
              <div className="review-info">
                <div className="author-info">
                  <span className="author-name">{review.author}</span>
                  <span className="review-source">
                    <i className="source-icon">✓</i>
                    {review.source}
                  </span>
                </div>
                <Rate disabled defaultValue={review.rating} />
              </div>
            </div>
            <div className="review-content">
              {review.comment}
            </div>
            <div className="review-footer">
              <span className="review-date">{review.date}</span>
              <div className="review-actions">
                <span className="action-link">Thích</span>
                <span className="dot-separator">•</span>
                <span className="action-link">Trả lời</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="review-pagination">
        <span className="active">1</span>
        <span>2</span>
        <span>3</span>
        <span>4</span>
        {/* <span>></span> */}
      </div>
    </div>
  );
};

export default ProductReviews;