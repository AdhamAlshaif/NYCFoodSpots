import { useState, useEffect } from "react";
import { supabase } from "../client";
import "./Comments.css";

const Comments = ({ reviewId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");

  useEffect(() => {
    fetchComments();
  }, [reviewId]);

  const fetchComments = async () => {
    const { data } = await supabase
      .from("comments")
      .select()
      .eq("review_id", reviewId)
      .order("created_at", { ascending: true });
    
    setComments(data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim() || !authorName.trim()) return;
    
    await supabase
      .from("comments")
      .insert({
        review_id: reviewId,
        comment_text: newComment,
        author_name: authorName,
      });

    setNewComment("");
    setAuthorName("");
    fetchComments();
  };

  const deleteComment = async (commentId) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      await supabase
        .from("comments")
        .delete()
        .eq("id", commentId);
      
      fetchComments();
    }
  };

  return (
    <div className="comments-section">
      <h3 className="comments-title">Comments ({comments.length})</h3>
      
      {comments.length === 0 ? (
        <p className="no-comments">No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <div className="comment-layout">
              <div className="comment-content">
                <p>{comment.comment_text}</p>
                <small className="comment-meta">
                  By: {comment.author_name} • {new Date(comment.created_at).toLocaleDateString()}
                </small>
              </div>
              <button 
                onClick={() => deleteComment(comment.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      <form onSubmit={handleSubmit} className="comment-form">
        <h4 className="form-title">Add a Comment</h4>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write your comment..."
          className="comment-textarea"
          rows="3"
          required
        />
        <input
          type="text"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          placeholder="Your name"
          className="author-input"
          required
        />
        <button type="submit" className="submit-btn">
          Post Comment
        </button>
      </form>
    </div>
  );
};

export default Comments;