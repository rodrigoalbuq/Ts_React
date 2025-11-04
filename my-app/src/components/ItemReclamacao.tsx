import type { Reclamacao } from "../tipos/Reclamacao";

type Props = {
    reclamacao: Reclamacao;
    onExcluir: (id: string) => void;
};

const ItemReclamacao = ({ reclamacao, onExcluir }: Props) => {
    const formatarData = () => {
        return new Date().toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleExcluir = () => {
        if (reclamacao._id) {
            onExcluir(reclamacao._id);
        }
    };

    return (
        <article className="complaint-item">
            <header className="complaint-header">
                <div className="complaint-company">
                    <span className="company-icon">🏢</span>
                    <strong className="company-name">{reclamacao.nome}</strong>
                </div>
                <time className="complaint-date" dateTime={new Date().toISOString()}>
                    {formatarData()}
                </time>
            </header>

            <div className="complaint-content">
                <p className="complaint-message">{reclamacao.mensagem}</p>
            </div>

            <footer className="complaint-footer">
                <div className="complaint-status">
                    <span className="status-badge pending">⏳ Pendente</span>
                </div>
                <div className="complaint-actions">
                    <button
                        className="action-btn delete"
                        title="Excluir"
                        onClick={handleExcluir}
                    >
                        <span className="btn-icon">🗑️</span>
                        <span className="btn-text">Excluir</span>
                    </button>
                </div>
            </footer>
        </article>
    )
}

export default ItemReclamacao;