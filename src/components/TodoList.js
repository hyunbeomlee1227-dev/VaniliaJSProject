import { getItem } from "../Storage.js";
import TodoItem from "./TodoItem.js";

function TodoList({ $target, initalState, onDelete, onToggle }) {
  const $list = document.createElement("div");
  $target.appendChild($list);

  this.state = getItem("todos", initalState);

  this.setState = (nextState) => {
    this.state = nextState;
    this.render();
  };

  this.render = () => {
    this.setState = (nextState) => {
      this.state = nextState;
      this.render();
    };

    $list.addEventListener("click", (e) => {
      if (e.target.classList.contains("del_btn")) {
        const id = e.target.getAttribute("data-id");
        onDelete(parseInt(id));
      } else if (e.target.classList.contains("toggle_btn")) {
        const id = parseInt(e.target.getAttribute("data-id"));
        onToggle(id);
      }
    });

    this.render = () => {
      $list.innerHTML = ``;
      const $ul = document.createElement("ul");

      console.log(this.state);
      this.state.forEach((item) => {
        new TodoItem({ $target: $ul, item });
      });

      $list.appendChild($ul);
    };

    this.render();
  };

  this.render();
}

export default TodoList;
