import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../client";
import ReviewCard from "../components/ReviewCard";
import "./HomePage.css";

const Home = () => {
  const [reviews, setReviews] = useState([]);
  const [sortBy, setSortBy] = useState("created_at");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase
        .from("reviews")
        .select()
        .order(sortBy, { ascending: false });
      
      setReviews(data || []);
    };
    fetchReviews();
  }, [sortBy]);

  const filteredReviews = reviews.filter(review =>
    review.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container">
      <h2>Latest NYC Food Reviews</h2>
      
      <div className="controls-section">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search reviews by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="sort-section">
          <label>Sort by: </label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-dropdown"
          >
            <option value="created_at">Newest First</option>
            <option value="upvotes">Most Upvotes</option>
          </select>
        </div>
      </div>

      {filteredReviews.length === 0 ? (
        <p>No reviews found. Try a different search term or create a new review!</p>
      ) : (
        <div className="reviews-grid">
          {filteredReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;