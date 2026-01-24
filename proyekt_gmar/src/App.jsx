import './App.css'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'

function App() {
  return (
    <div className="app-container">
      <Header />
      <TaskInput />
      <FilterBar />
      <TaskCounter />
      <TaskList />
    </div>
  )
}

export default App
