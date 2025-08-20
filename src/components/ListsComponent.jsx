const ListsComponent = () => {
  return (
    <div>
      <h2>Списки</h2>

      <h3>Нумерованный список</h3>
      <ol>
        <li>
          Первый элемент
          <ol>
            <li>Вложенный элемент</li>
          </ol>
        </li>
        <li>Второй элемент</li>
      </ol>

      <h3>Маркированный список</h3>
      <ul>
        <li>
          Элемент A
          <ul>
            <li>Вложенный A1</li>
          </ul>
        </li>
        <li>Элемент B</li>
      </ul>
    </div>
  );
};

export default ListsComponent;
