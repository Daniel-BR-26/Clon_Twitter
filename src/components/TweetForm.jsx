import React, { useState } from 'react';

const TweetForm = ({ onAddTweet }) => {
const [text, setText] = useState('');

const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTweet(text);
    setText('');
};

return (
    <form onSubmit={handleSubmit} className="tweet-form">
    <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="¿Qué está pasando?"
    />
    <button type="submit">Postear</button>
    </form>
);
};

export default TweetForm;