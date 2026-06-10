import { useRecoilState } from "recoil";
import { filterState } from "../state/filterState";

function Filter() {
  const [filter, setFilter] = useRecoilState(filterState);

  return (
    <div>
      <button onClick={() => setFilter("all")}>Todos</button>
      <button onClick={() => setFilter("completed")}>Concluídos</button>
      <button onClick={() => setFilter("pending")}>Pendentes</button>
    </div>
  );
}

export default Filter;