import EventList from "./components/EventList";
import Registration from "./components/Registration";
import Salchipao from "./components/Salchipao";

function App() {
  const palestras = [
    {
      id: 1,
      titulo: "Palestra 1: Desenvolvimento Web",
      data: "28/10",
      horario: "10h00",
      local: "Online",
    },
    {
      id: 2,
      titulo: "Palestra 2: Segurança da Informação",
      data: "29/10",
      horario: "14h00",
      local: "Presencial",
    },
    {
      id: 3,
      titulo: "Palestra 3: Inteligência Artificial",
      data: "30/10",
      horario: "16h00",
      local: "Online",
    },
    {
      id: 4,
      titulo: "Salchipão do ADS",
      data: "31/10",
      horario: "12h00",
      local: "Presencial",
    },
  ];

  return (
    <div>
      <h1>XV Jornada Acadêmica</h1>
      <p>
        Participe da nossa XV jornada Acadêmica que ocorrerá de 28 a 31 de
        Outubro.
      </p>

      <Registration />
      <EventList palestras={palestras} />
      <Salchipao />
    </div>
  );
}

export default App;
