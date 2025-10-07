import React from "react";
import "./App.css";
import { useRoutes, Link, BrowserRouter } from "react-router-dom";
import CreateReview from "./pages/CreateReview";
import ReviewDetail from "./pages/ReviewDetail";
import Home from "./pages/HomePage";
import EditReview from "./pages/EditReview";

function App() {
  let element = useRoutes([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/create",
      element: <CreateReview />,
    },
    {
      path: "/review/:id",
      element: <ReviewDetail />,
    },
    {
      path: "/edit/:id",
      element: <EditReview />,
    },
  ]);

  return (
    <>
      <div className="container">
        <div className="home">
          <h1>NYC Food Spots</h1>
          <p>Explore the best food spots in NYC through user reviews!</p>
        </div>
        <Link to="/" className="link">View Reviews</Link>
        <Link to="/create" className="link">Create a Review</Link>
      </div>
      {element}
    </>
  );
}

export default App;