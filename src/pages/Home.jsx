import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TweetList from '../components/TweetList';
import TweetForm from '../components/TweetForm';

const Home = ({ user, logout }) => {
  const [tweets, setTweets] = useState([]);


  useEffect(() => {
    const storedTweets = JSON.parse(localStorage.getItem('tweets')) || [];
    setTweets(storedTweets);
  }, []);


  useEffect(() => {
    localStorage.setItem('tweets', JSON.stringify(tweets));
  }, [tweets]);


  const addTweet = (text) => {
    const newTweet = {
      id: Date.now(),
      text,
      likes: 0,
      author: user ? user.username : 'Anónimo',
      comments: [], 
    };
    setTweets([newTweet, ...tweets]);
  };


  const likeTweet = (id) => {
    const updatedTweets = tweets.map((tweet) =>
      tweet.id === id ? { ...tweet, likes: tweet.likes + 1 } : tweet
    );
    setTweets(updatedTweets);
  };


  const addComment = (tweetId, commentText) => {
    const newComment = {
      id: Date.now(),
      text: commentText,
      author: user ? user.username : 'Anónimo',
    };

    const updatedTweets = tweets.map((tweet) =>
      tweet.id === tweetId

        ? { ...tweet, comments: [...(tweet.comments || []), newComment] }
        : tweet
    );
    setTweets(updatedTweets);
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Inicio</h1>
        {user ? (
          <div className="user-session">
            <span>Bienvenido, <Link to="/profile">@{user.username}</Link></span>
            <button onClick={logout} className="logout-button">Cerrar Sesión</button>
          </div>
        ) : (
          <div className="user-session">
            <Link to="/login" className="login-link">Iniciar Sesión</Link>
          </div>
        )}
      </header>
      
      {user && <TweetForm onAddTweet={addTweet} />}
      
      <TweetList 
        tweets={tweets} 
        onLike={likeTweet}
        onAddComment={addComment}
        currentUser={user}
      />
    </div>
  );
};

export default Home;