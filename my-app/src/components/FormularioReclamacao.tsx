import { useState } from "react";
import type { Reclamacao } from "../tipos/Reclamacao";

type Props = {
    aoEnviar: (reclamacao: Reclamacao) => void;
}

const FormularioReclamacao = ({ aoEnviar }: Props) => {
    const [nome, setNome] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [loading, setLoading] = useState(false);

    const enviar = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!nome.trim() || !mensagem.trim()) {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        setLoading(true);

        // Simula um delay de envio
        setTimeout(() => {
            aoEnviar({ nome, mensagem });
            setNome('');
            setMensagem('');
            setLoading(false);
        }, 1000);
    }

    return (
        <form onSubmit={enviar} className="complaint-form" aria-labelledby="form-title">
            <h2 id="form-title"> Registrar Reclamação</h2>
            <div className="form-group">
                <label htmlFor="empresa-nome" className="visually-hidden">
                    Nome da empresa (obrigatório)
                </label>
                <input
                    id="empresa-nome"
                    type="text"
                    placeholder="Nome da empresa"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                    disabled={loading}
                    aria-describedby="empresa-help"
                    autoComplete="organization"
                />

            </div>
            <div className="form-group">
                <label htmlFor="reclamacao-mensagem" className="visually-hidden">
                    Descrição da reclamação (obrigatório)
                </label>
                <textarea
                    id="reclamacao-mensagem"
                    placeholder="Descreva sua reclamação de forma detalhada..."
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                    required
                    disabled={loading}
                    rows={6}
                    aria-describedby="mensagem-help"
                    minLength={10}
                    maxLength={1000}
                ></textarea>

            </div>
            <button
                type="submit"
                disabled={loading || !nome.trim() || !mensagem.trim() || mensagem.length < 10}
                aria-describedby="submit-help"
            >
                {loading ? ' Enviando...' : ' Enviar Reclamação'}
            </button>
            <div id="submit-help" className="field-help">
                {loading ? 'Aguarde, enviando sua reclamação...' : ''}
            </div>
        </form>
    );
}

export default FormularioReclamacao;