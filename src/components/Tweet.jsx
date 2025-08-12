import React, { useState } from 'react';

const Tweet = ({ tweet, onLike, onAddComment, currentUser }) => {
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(tweet.id, commentText);
    setCommentText('');
  };

  const comments = tweet.comments || [];

  return (
    <div className="tweet">
      <p className="tweet-author">@{tweet.author}</p>
      <p className="tweet-text">{tweet.text}</p>

      <div className="tweet-actions">
        <button onClick={() => onLike(tweet.id)} className="like-button">
          ❤️ {tweet.likes}
        </button>
        <button onClick={() => setShowComments(!showComments)} className="comment-toggle-button">
          💬 {comments.length}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {currentUser && (
            <form onSubmit={handleCommentSubmit} className="comment-form">
              <input
                type="text"
                placeholder="Escribe un comentario..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button type="submit">Comentar</button>
            </form>
          )}

          <div className="comments-list">
            {comments.map(comment => (
              <div key={comment.id} className="comment">
                <strong>@{comment.author}</strong>
                <p>{comment.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tweet;