import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../client";
import "./EditReview.css";

const EditReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState({
    title: "",
    restaurant_name: "",
    address: "",
    content: "",
    author_name: "",
  });

  useEffect(() => {
    const fetchReview = async () => {
      const { data } = await supabase
        .from("reviews")
        .select()
        .eq("id", id)
        .single();
      
      if (data) {
        setReview(data);
      }
    };
    fetchReview();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateReview = async (event) => {
    event.preventDefault();
    
    const { error } = await supabase
      .from("reviews")
      .update({
        title: review.title,
        restaurant_name: review.restaurant_name,
        address: review.address,
        content: review.content,
        author_name: review.author_name,
      })
      .eq("id", id);

    if (!error) {
      navigate(`/review/${id}`); 
    }
  };

  const deleteReview = async () => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", id);

      if (!error) {
        navigate("/"); 
      }
    }
  };

  return (
    <div className="edit-container">
      <h1>Edit Review</h1>
      <form className="edit-form" onSubmit={updateReview}>
        <input 
          type="text"
          placeholder="Review Title"
          name="title"
          value={review.title}
          onChange={handleChange}
          className="title-input"
          required
        />
        <input
          type="text"
          placeholder="Restaurant Name"
          name="restaurant_name"
          value={review.restaurant_name}
          onChange={handleChange}
          className="restaurant-input"
          required
        />
        <input
          type="text"
          placeholder="Address"
          name="address"
          value={review.address}
          onChange={handleChange}
          className="address-input"
          required
        />
        <textarea
          placeholder="Write your review..."
          name="content"
          value={review.content}
          onChange={handleChange}
          className="content-input"
          rows="6"
          required
        />
        <input
          type="text"
          placeholder="Your Name"
          name="author_name"
          value={review.author_name}
          onChange={handleChange}
          className="author-input"
          required
        />
        <div className="button-group">
          <button type="submit" className="update-button">
            Update Review
          </button>
          <button type="button" onClick={deleteReview} className="delete-button">
            Delete Review
          </button>
          <button type="button" onClick={() => navigate(`/review/${id}`)} className="cancel-button">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditReview;