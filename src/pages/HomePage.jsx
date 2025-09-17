import { useEffect, useState } from "react";
import NewTask from "../components/NewTask";
import TodoItem from "../components/TodoItem";
import Spinner from "../components/Spinner";
import { toast } from "react-toastify";

function HomePage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const addTaskH = async (task) => {
    setLoading(true);
    setTodos((prevTodos) => [...prevTodos, task]);
    await delay();
    setLoading(false);
    toast.success("Successfully Added!");
  };

  function delay() {
    return new Promise((resolve) => setTimeout(resolve, 300));
  }

  const deleteTaskH = (id) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== id));
    toast.success("Successfully Deleted!");
  };

  const updateTaskH = (id, task) => {
    setTodos((prevTodos) => prevTodos.map((t, i) => (i === id ? task : t)));
    toast.success("Successfully Updated!");
  };
  // const [users, setUsers] = useState([]);
  // useEffect(() => {
  //   const getData = async () => {
  //     try {
  //       setLoading(true);
  //       const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  //       const data = await res.json();
  //       setUsers(data);
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   getData();
  // }, []);

  return (
    <>
      {/* {users.map((user, i) => (
        <h3 key={i}>
          {user.id}. {user.title}
        </h3>
      ))} */}
      <NewTask addTask={addTaskH} />
      {loading ? (
        <Spinner />
      ) : (
        todos.length > 0 && (
          <ul className="bg-gray-200 rounded-md shadow-sm p-4">
            {todos.map((todo, i) => (
              <TodoItem
                key={i}
                id={i}
                todo={todo}
                deleteTask={deleteTaskH}
                updateTask={updateTaskH}
              />
            ))}
          </ul>
        )
      )}
    </>
  );
}

export default HomePage;
