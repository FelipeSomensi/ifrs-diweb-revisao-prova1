import { useState } from "react";
import styles from "../componentsStyles/Registration.module.css";

function Registration() {
  const [nome, setNome] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleInscricao = () => {
    if (nome.trim() === "") {
      setMensagem("Por favor, insira seu nome antes de se inscrever.");
    } else {
      setMensagem(`Inscrito com sucesso! Bem-vindo(a), ${nome}!`);
      setNome("");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Inscreva-se na Jornada Acadêmica</h2>
      <input
        className={styles.input}
        type="text"
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <button className={styles.button} onClick={handleInscricao}>
        Inscrever-se
      </button>
      {mensagem && <p className={styles.message}>{mensagem}</p>}
    </div>
  );
}

export default Registration;