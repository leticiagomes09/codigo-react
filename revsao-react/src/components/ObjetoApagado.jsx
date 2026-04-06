import { useState } from 'react';

export default function AtualizaOcupacao() {
    const [form, setForm] = useState({ nome: 'Jonas', empresa: '' });

    const alterarEmpresa = () => {
        setForm((prev) => ({ ...prev, empresa: 'SENAI' }));
    };

    return (
        <div>
            <button onClick={alterarEmpresa}>Mudar Empresa</button>
            <p>Nome: {form.nome}</p>
            <p>Empresa: {form.empresa}</p>
        </div>
    );
}
