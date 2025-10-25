import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [count, setCount] = useState(0)
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  // ✅ Load from localStorage once on mount
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      settodos(JSON.parse(saved));
    }
  }, []);

  // ✅ Runs whenever todos changes (after initial load) and updates the todos on LocalStorage
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    console.log(todos)
  }

const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  const handleEdit = (e, id) => {
    let t = todos.filter(item => {
      return item.id == id
    })
    console.log(t[0])
    settodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    settodos(newTodos)
  }

  const handleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    settodos(newTodos)
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleCheckBox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    settodos(newTodos);
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto my-4 rounded-4xl p-5 bg-slate-500 w-[86%] min-h-[85vh]">
        <div className="addTodo">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='bg-slate-300 rounded-md w-1/3' />
          <button onClick={handleAdd} disabled={todo.length<3} className='bg-slate-400 disabled:bg-slate-700 py-1 p-3 mx-4 rounded-md font-bold cursor-pointer hover:bg-slate-600 my-5'>Save</button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} name="" id="" /> Show Finished
        <h2 className='text-xl font-bold'>Your Todos</h2>

      {/* React takes the array returned from .map() and displays it as a list of <div> elements in your component.
Every time you update todos with setTodos, React re-runs the component function, calls .map() again, and updates the UI. Therefore, the .map() is the reason you see all todos — it goes through every item in your state array and creates a corresponding UI element. */}

        <div className="todos">
          {todos.length == 0 && <div className='m-5'>No todos to display!</div>}
          {todos.map((item) => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between w-1/3 my-2">
              <input name={item.id} onChange={handleCheckBox} type="checkbox" checked={item.isCompleted} id="" />
              <div className={`break-words w-1/2 ${item.isCompleted ? "line-through" : ""}`}>{item.todo}</div>
              <div className="buttons flex h-full">
                <button onClick={(e) => handleEdit(e, item.id)} className='bg-slate-400 py-1 p-3 mx-1 rounded-md font-bold cursor-pointer hover:bg-slate-600'>Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-slate-400 py-1 p-3 mx-1 rounded-md font-bold cursor-pointer hover:bg-slate-600'>Delete</button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
