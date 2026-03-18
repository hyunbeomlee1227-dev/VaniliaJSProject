import TodoForm from "./components/TodoForm.js";
import TodoHeader from "./components/TodoHeader.js";
import TodoList from "./components/TodoList.js";

function App({ $target }) {
  const intialState = [
    { id: 1, text: "할일1", checked: false },
    { id: 2, text: "할일2", checked: false },
    { id: 3, text: "할일3", checked: false },
  ];
  let lastID = 4;

  const onDelete = (id) => {
    const nextState = list.state.filter((todo) => todo.id !== id);
    console.log(nextState, id);
    list.setState(nextState);
  };

  const onToggle = (id) => {
    console.log(id);
  };

  const $page = document.createElement("div");
  $target.appendChild($page);

  const header = new TodoHeader({ $target: $page });
  header.setState("!!오늘 할일!!");

  const onSubmit = (text) => {
    list.setState([
      ...list.state,
      { id: lastID++, text: text, checked: false },
    ]);
  };

  new TodoForm({ $target: $page, onSubmit });
  const list = new TodoList({
    $target: $page,
    intialState,
    onDelete,
    onToggle,
  });
}

export default App;
