import styles from "../componentsStyles/EventList.module.css";

function EventList({ palestras }) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Lista de Palestras</h2>
      <ul className={styles.list}>
        {palestras.map((palestra) => (
          <li key={palestra.id} className={styles.item}>
            <h3>{palestra.titulo}</h3>
            <p className={styles.details}>Data: {palestra.data}</p>
            <p className={styles.details}>Horário: {palestra.horario}</p>
            <p className={styles.details}>Local: {palestra.local}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventList;