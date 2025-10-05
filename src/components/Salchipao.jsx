import { memo } from "react";
import styles from "../componentsStyles/Salchipao.module.css";

const Salchipao = memo(() => {
  console.log("Renderizando componente Salchipao...");

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Salchipão do ADS</h1>
      <h3 className={styles.text}>
        Não perca o encerramento da nossa jornada com o famoso Salchipão no dia
        31/10 às 12h00.
      </h3>
    </div>
  );
});

export default Salchipao;