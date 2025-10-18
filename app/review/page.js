'use client';
import React, { useState } from 'react';

const ReviewPage = () => {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Indhuja', review: 'A wonderful experience! My hair has never looked better.' },
    { id: 2, name: 'Maahira', review: 'Very professional and friendly staff. Highly recommend the nail art.' },
  ]);
  const [newReview, setNewReview] = useState('');
  const [reviewerName, setReviewerName] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim() && reviewerName.trim()) {
      setReviews([
        ...reviews,
        { id: Date.now(), name: reviewerName, review: newReview },
      ]);
      setNewReview('');
      setReviewerName('');
    }
  };

  return (
    <div className="review-container">
      <h1>Customer Reviews</h1>
      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <p>"{review.review}"</p>
            <h4>- {review.name}</h4>
          </div>
        ))}
      </div>
      <div className="review-form">
        <h2>Leave a Review</h2>
        <form onSubmit={handleReviewSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            required
          />
          <textarea
            placeholder="Write your review here..."
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            required
          ></textarea>
          <button type="submit">Submit Review</button>
        </form>
      </div>
    </div>
  );
};

export default ReviewPage;
