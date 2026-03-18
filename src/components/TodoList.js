function TodoList({ $target, intialState, onDelete, onToggle }) {
  const $list = document.createElement("div");
  $target.appendChild($list);
  this.state = intialState;

  this.setState = (nextState) => {
    this.state = nextState;
    this.render();
  };

  this.render = () => {
    this.state = intialState;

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
      $list.innerHTML = `
        <ul>
            ${this.state
              .map(
                (item) => `<li><input 
                    type="checkbox" 
                    data-id="${item.id}" 
                    class="toggle_btn"
                />${item.id} / 
                <span>${item.text}</span>
            <button data-id="${item.id}" class="del_btn">❌</button></li>`,
              )
              .join("")}
        </ul>
    `;
    };

    this.render();
  };

  this.render();
}

export default TodoList;
