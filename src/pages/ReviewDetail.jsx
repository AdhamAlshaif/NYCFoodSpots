import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "../client";
import "./ReviewDetail.css";
import Comments from "../components/Comments";

const ReviewDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);

  useEffect(() => {
    const fetchReview = async () => {
      const { data } = await supabase
        .from("reviews")
        .select()
        .eq("id", id)
        .single();
      
      setReview(data);
    };
    fetchReview();
  }, [id]);

  const handleEdit = () => {
    const userKey = prompt("Enter your secret key to edit this review:");
    if (userKey === review.secret_key) {
      navigate(`/edit/${review.id}`);
    } else {
      alert("Incorrect secret key!");
    }
  };

  const handleDelete = async () => {
    const userKey = prompt("Enter your secret key to delete this review:");
    if (userKey === review.secret_key) {
      if (window.confirm("Are you sure you want to delete this review?")) {
        await supabase.from("reviews").delete().eq("id", review.id);
        navigate("/");
      }
    } else {
      alert("Incorrect secret key!");
    }
  };

  if (!review) return <div>Loading...</div>;

  return (
    <div className="review-detail-container">
      <div className="review-header">
        <h1>{review.title}</h1>
        {review.flag && (
          <div className="flag-badge-large">
            <span className="flag-large">{review.flag}</span>
          </div>
        )}
      </div>
      
      <div className="restaurant-info">
        <h2>📍 {review.restaurant_name}</h2>
        <p><strong>Address:</strong> {review.address}</p>
      </div>

      <div className="review-content">
        <p>{review.content}</p>
      </div>

      <div className="review-meta">
        <p><strong>By:</strong> {review.author_name}</p>
        <p><strong>Posted:</strong> {new Date(review.created_at).toLocaleDateString()}</p>
        <p><strong>Upvotes:</strong> {review.upvotes} 👍</p>
        <p><strong>Downvotes:</strong> {review.downvotes} 👎</p>
      </div>

      <div className="actions">
        <button onClick={handleEdit}>Edit This Review</button>
        <button onClick={handleDelete}>Delete This Review</button>
        <Link to="/"><button>Back to All Reviews</button></Link>
      </div>

      <Comments reviewId={review.id} />
    </div>
  );
};

export default ReviewDetail;