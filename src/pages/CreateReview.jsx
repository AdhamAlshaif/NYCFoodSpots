import React from "react";
import { useState } from "react";
import { supabase } from "../client";
import "./CreateReview.css";

const CreateReview = () => {
  const [review, setReview] = useState({
    title: "",
    restaurant_name: "",
    address: "",
    content: "",
    author_name: "",
  });
  const [secretKey, setSecretKey] = useState("");
  const [flag, setFlag] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const createReview = async (event) => {
    event.preventDefault();
    const { title, restaurant_name, address, content, author_name } = review;
    const { error } = await supabase
      .from("reviews")
      .insert({
        title,
        restaurant_name,
        address,
        content,
        author_name,
        secret_key: secretKey,
        flag: flag,
      })
      .select();

    if (error) {
      console.log("Error inserting data:", error);
    } else {
      window.location = "/";
    }
  };

  return (
    <>
      <div className="create-container">
        <h1>Create a Restaurant Review</h1>
        <form className="create-form">
          <input
            type="text"
            placeholder="Review Title"
            name="title"
            onChange={handleChange}
            className="title-input"
          />
          <input
            type="text"
            placeholder="Restaurant Name"
            name="restaurant_name"
            onChange={handleChange}
            className="restaurant-input"
          />
          <input
            type="text"
            placeholder="Address"
            name="address"
            onChange={handleChange}
            className="address-input"
          />
          <textarea
            placeholder="Write your review..."
            name="content"
            onChange={handleChange}
            className="content-input"
          />
          <input
            type="text"
            placeholder="Your Name"
            name="author_name"
            onChange={handleChange}
            className="author-input"
          />
          <input
            type="password"
            placeholder="Set a secret key (for editing later)"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            className="secret-input"
            required
          />
          <select
            value={flag}
            onChange={(e) => setFlag(e.target.value)}
            className="flag-select"
          >
            <option value="">No Flag</option>
            <option value="Question">Question</option>
            <option value="Opinion">Opinion</option>
            <option value="Recommendation">Recommendation</option>
          </select>
          <button type="submit" onClick={createReview} className="submit-button">
            Submit Review
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateReview;
