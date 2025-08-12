import React from 'react';
import Tweet from './Tweet';

const TweetList = ({ tweets, onLike, onAddComment, currentUser }) => {
return (
    <div className="tweet-list">
    {tweets.map((tweet) => (
        <Tweet 
        key={tweet.id} 
        tweet={tweet} 
        onLike={onLike}
        onAddComment={onAddComment}
        currentUser={currentUser}
        />
    ))}
    </div>
);
};

export default TweetList;
