import TodoForm from "./components/TodoForm.js";
import TodoHeader from "./components/TodoHeader.js";
import TodoList from "./components/TodoList.js";
import { getSize, setItem } from "./Storage.js";

function App({ $target }) {
  const initalState = [{ id: 0, text: "기본 세팅", checked: false }];
  const onDelete = (id) => {
    const nextState = todoList.state.filter((todo) => todo.id !== id);
    todoList.setState(nextState);
    setItem("todos", JSON.stringify(nextState));
  };

  const onToggle = (id) => {
    const nextState = todoList.state.map((todo) =>
      todo.id == id ? { ...todo, checked: !todo.checked } : todo,
    );
    todoList.setState(nextState);
    setItem("todos", JSON.stringify(nextState));
  };

  const $page = document.createElement("div");
  $target.appendChild($page);

  const header = new TodoHeader({ $target: $page });
  header.setState("오늘의 해야할 일");

  const onSubmit = (text) => {
    const nextState = [
      ...todoList.state,
      { id: lastID++, text, checked: false },
    ];
    todoList.setState(nextState);
    setItem("todos", JSON.stringify(nextState));
  };

  new TodoForm({ $target: $page, onSubmit });

  const todoList = new TodoList({
    $target: $page,
    initalState,
    onDelete,
    onToggle,
  });

  let lastID = getSize() + 1;
}

export default App;
