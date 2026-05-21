import { render, screen } from '@testing-library/react'
import TodoItem from './TodoItem'

describe('TodoItem', () => {
  it('text が画面に表示される', () => {
    const todo = { id: 1, text: '牛乳を買う', completed: false }
    render(<TodoItem todo={todo} onDelete={() => {}} />)
    expect(screen.getByText('牛乳を買う')).toBeInTheDocument()
  })

  it('削除ボタンが存在する', () => {
    const todo = { id: 1, text: 'テスト', completed: false }
    render(<TodoItem todo={todo} onDelete={() => {}} />)
    expect(screen.getByRole('button', { name: '削除' })).toBeInTheDocument()
  })

  it('completed が true なら打ち消し線スタイルが当たる', () => {
    const todo = { id: 1, text: 'done', completed: true }
    render(<TodoItem todo={todo} onDelete={() => {}} />)
    const text = screen.getByText('done')
    expect(text).toHaveStyle({ textDecoration: 'line-through' })
  })

  it('completed が false なら打ち消し線は当たらない', () => {
    const todo = { id: 1, text: 'todo', completed: false }
    render(<TodoItem todo={todo} onDelete={() => {}} />)
    const text = screen.getByText('todo')
    expect(text).toHaveStyle({ textDecoration: 'none' })
  })
})
