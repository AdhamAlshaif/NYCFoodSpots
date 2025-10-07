import React, { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../client";

const ReviewCard = ({ review }) => {
  const [upvotes, setUpvotes] = useState(review.upvotes || 0);
  const [downvotes, setDownvotes] = useState(review.downvotes || 0);

  const handleUpvote = async () => {
    const newUpvotes = upvotes + 1;
    setUpvotes(newUpvotes);
    
    // Save to database
    await supabase
      .from("reviews")
      .update({ upvotes: newUpvotes })
      .eq("id", review.id);
  };

  const handleDownvote = async () => {
    const newDownvotes = downvotes + 1;
    setDownvotes(newDownvotes);
    
    // Save to database
    await supabase
      .from("reviews")
      .update({ downvotes: newDownvotes })
      .eq("id", review.id);
  };

  return (
    <div className="review-card">
      <div className="flag-badge">
        {review.flag && <span className="flag">{review.flag}</span>}
      </div>
      <h3>{review.title}</h3>
      <p><strong>{review.restaurant_name}</strong></p>
      <p>{review.address}</p>
      <p>{review.content.substring(0, 100)}...</p>
      <p><em>By: {review.author_name}</em></p>
      <p><small>Posted: {new Date(review.created_at).toLocaleDateString()}</small></p>
      
      <div className="vote-section">
        <button onClick={handleUpvote} className="vote-btn upvote">
          👍 {upvotes}
        </button>
        <button onClick={handleDownvote} className="vote-btn downvote">
          👎 {downvotes}
        </button>
      </div>
      
      <Link to={`/review/${review.id}`}>
        <button className="read-more-btn">Read Full Review</button>
      </Link>
    </div>
  );
};

export default ReviewCard;