import type { Reclamacao } from "../tipos/Reclamacao";// importacao só em tempo de desevolvimento. por isso usa "import type"
import ItemReclamacao from "./ItemReclamacao";

type Props = {
    reclamacoes: Reclamacao[];
    onExcluir: (id: string) => void;
};

const ListaReclamacoes = ({ reclamacoes, onExcluir }: Props) => {
    return (
        <section className="complaints-list-section" aria-labelledby="complaints-title">
            <header className="complaints-list-header">
                <h2 id="complaints-title">📋 Reclamações Registradas</h2>
                <span className="complaints-count" aria-label={`Total de ${reclamacoes.length} ${reclamacoes.length === 1 ? 'reclamação' : 'reclamações'}`}>
                    {reclamacoes.length} {reclamacoes.length === 1 ? 'reclamação' : 'reclamações'}
                </span>
            </header>

            <div className="complaints-list" role="region" aria-live="polite">
                {reclamacoes.length === 0 ? (
                    <div className="empty-state" role="status" aria-label="Nenhuma reclamação encontrada">
                        <div className="empty-icon" aria-hidden="true">📝</div>
                        <h3>Nenhuma reclamação registrada</h3>
                        <p>As reclamações enviadas aparecerão aqui</p>
                    </div>
                ) : (
                    <div className="complaints-grid" role="list" aria-label="Lista de reclamações">
                        {reclamacoes.map((item, index) => (
                            <div key={item._id} role="listitem" aria-label={`Reclamação ${index + 1} de ${reclamacoes.length}`}>
                                <ItemReclamacao reclamacao={item} onExcluir={onExcluir} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ListaReclamacoes;
