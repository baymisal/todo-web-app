import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Filters from './components/Filters'
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <div className="container">
        <Header />
        <TodoInput />
        <TodoList />
        <Filters/>
        <Footer />
      </div>
    </div>
  );
}

