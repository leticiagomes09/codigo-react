import { useState, useEffect } from 'react';

export default function PuxadorInfinito() {
    const [dados, setDados] = useState([]);

    useEffect(() => {
        fetch('https://api.banco.com/dados')
            .then((res) => res.json())
            .then((info) => setDados(info));
    }, []); // ✅ array de dependências vazio = executa apenas 1 vez

    return <div>{dados.length}</div>;
}
