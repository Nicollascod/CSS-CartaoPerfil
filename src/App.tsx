import { useState } from "react";
import "./App.css";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <div className="card">
        <img
          src="https://onestoparcade.com/assets/img/pfp.png"
          alt="Foto de perfil"
          className="profile-img"
          width="150px"
        />
        <h2>Nicollas Rodrigues</h2>
        <button className="btn" onClick={() => setModalOpen(true)}>
          Informações do usuario
        </button>
      </div>
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Informações do Usuário</h3>
            <p><strong>Nome completo:</strong> Nicollas Rodrigues</p>
            <p><strong>Idade:</strong> 25 anos</p>
            <p><strong>CPF:</strong> 123.456.789-00</p>
            <p><strong>Telefone:</strong> (11) 91234-5678</p>
            <p><strong>Endereço:</strong> Rua Exemplo, 123, Centro, Cidade/UF</p>
            <p><strong>Profissão:</strong> Desenvolvedor Front-end</p>
            <button className="btn" onClick={() => setModalOpen(false)} style={{marginTop: '1em'}}>Fechar</button>
          </div>
        </div>
      )}
    </>
  );
}