function TodoItem({ todo, onDelete }) {
  const style = {
    textDecoration: todo.completed ? 'line-through' : 'none',
  }

  return (
    <li>
      <span style={style}>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)} style={{ marginLeft: '8px' }}>
        削除
      </button>
    </li>
  )
}

export default TodoItem