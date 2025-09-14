import './App.css';
import Todo from './components/Todo.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>My Todos</h1>
      <Todo />
    </>
  );
}

export default App;
 // 