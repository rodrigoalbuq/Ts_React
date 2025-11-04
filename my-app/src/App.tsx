import { useEffect, useState } from 'react'
import './App.css'
import FormularioReclamacao from './components/FormularioReclamacao'
import type { Reclamacao } from './tipos/Reclamacao';// importacao só em tempo de desevolvimento. por isso usa "import type"
import ListaReclamacoes from './components/ListaReclamacoes';
import axios from 'axios';


const API_URL = "https://crudcrud.com/api/b7aca55bc38f42c5b61d4d9e82ea1037/reclamacoes";

function App() {
  const [reclamacoes, setReclamacoes] = useState<Reclamacao[]>([]);
  const [showNotification, setShowNotification] = useState(false);
  const [showConfirmToast, setShowConfirmToast] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showDeleteToast, setShowDeleteToast] = useState(false);

  const adicionarReclamacao = (dados: Reclamacao) => {
    axios
      .post<Reclamacao>(API_URL, dados)
      .then(response => {
        setReclamacoes(prev => [...prev, response.data]);
      })
      .catch(error => {
        console.error("Erro ao enviar reclamação:", error);
      });


    // Mostrar notificação de sucesso
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 4000);
  };

  const excluirReclamacao = (id: string) => {
    setPendingDeleteId(id);
    setShowConfirmToast(true);
  };

  const confirmarExclusao = () => {
    if (pendingDeleteId) {
      axios
        .delete(`${API_URL}/${pendingDeleteId}`)
        .then(() => {
          setReclamacoes(prev => prev.filter(reclamacao => reclamacao._id !== pendingDeleteId));
          setShowDeleteToast(true);
          setTimeout(() => {
            setShowDeleteToast(false);
          }, 3000);
        })
        .catch(error => {
          console.error("Erro ao excluir reclamação:", error);
        })
        .finally(() => {
          setShowConfirmToast(false);
          setPendingDeleteId(null);
        });
    }
  };

  const cancelarExclusao = () => {
    setShowConfirmToast(false);
    setPendingDeleteId(null);
  };

  useEffect(() => {
    // Função para buscar reclamações da API
    axios
      .get<Reclamacao[]>(API_URL)
      .then(response => {
        setReclamacoes(response.data);
      })
      .catch(error => {
        console.error("Erro ao buscar reclamações:", error);
      });
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🏢 Portal de Reclamações</h1>
        <p>Faça sua voz ser ouvida. Registre sua reclamação de forma rápida e segura.</p>
      </header>

      <main className="app-main">
        <div className="main-content">
          <section className="form-section">
            <FormularioReclamacao aoEnviar={adicionarReclamacao} />
          </section>

          <section className="list-section">
            <ListaReclamacoes reclamacoes={reclamacoes} onExcluir={excluirReclamacao} />
          </section>
        </div>
      </main>

      {showNotification && (
        <div className="notification success">
          <div className="notification-content">
            <span className="notification-icon">✅</span>
            <div>
              <strong>Sucesso!</strong>
              <p>Sua reclamação foi enviada com sucesso. Entraremos em contato em breve.</p>
            </div>
            <button
              className="notification-close"
              onClick={() => setShowNotification(false)}
              aria-label="Fechar notificação"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {showConfirmToast && (
        <>
          <div className="toast-overlay" onClick={cancelarExclusao}></div>
          <div className="toast confirm">
            <div className="toast-content">
              <span className="toast-icon">⚠️</span>
              <div>
                <strong>Confirmar exclusão</strong>
                <p>Tem certeza que deseja excluir esta reclamação?</p>
              </div>
              <div className="toast-actions">
                <button
                  className="toast-btn cancel"
                  onClick={cancelarExclusao}
                >
                  Cancelar
                </button>
                <button
                  className="toast-btn confirm"
                  onClick={confirmarExclusao}
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {showDeleteToast && (
        <div className="toast success">
          <div className="toast-content">
            <span className="toast-icon">✅</span>
            <div>
              <strong>Sucesso!</strong>
              <p>Reclamação excluída com sucesso.</p>
            </div>
            <button
              className="toast-close"
              onClick={() => setShowDeleteToast(false)}
              aria-label="Fechar notificação"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>© 2025 Portal de Reclamações | Desenvolvido por <a href="https://github.com/rodrigoalbuq" target="_blank" rel="noopener noreferrer">Rodrigo Albuquerque</a>. | Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default App
