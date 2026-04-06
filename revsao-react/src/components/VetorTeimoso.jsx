import { useState } from 'react';

export default function Mural() {
    const [tweets, setTweets] = useState(['Estudando muito!']);
    const [novoTweet, setNovoTweet] = useState('');

    const enviarTweet = () => {
        setTweets((prev) => [...prev, novoTweet]);
        setNovoTweet(''); // limpa o input
    };

    return (
        <div>
            <input
                value={novoTweet}
                onChange={(e) => setNovoTweet(e.target.value)}
                placeholder="Digite um tweet"
            />

            <button onClick={enviarTweet}>Postar</button>

            <ul>
                {tweets.map((tweet, index) => (
                    <li key={index}>{tweet}</li>
                ))}
            </ul>
        </div>
    );
}
