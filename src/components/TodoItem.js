function TodoItem({ $target, item }) {
  const $li = document.createElement("li");
  $target.appendChild($li);

  this.render = () => {
    $li.style.textDecoration = item.checked ? "line-through" : "none";
    $li.innerHTML = `
                <input type="checkbox" ${item.checked ? "checked" : ""}
                    data-id="${item.id}" class="toggle_btn"/>
                     <span>${item.text}</span>
            <button data-id="${item.id}" class="del_btn">❌</button>`;
  };

  this.render();
}

export default TodoItem;
