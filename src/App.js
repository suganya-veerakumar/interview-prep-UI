import logo from "./logo.svg";
import "./App.css";
import { useState, useEffect } from "react";
import {
  getQuestions,
  deleteQuestion,
  addQuestion,
  updateQuestion,
} from "./api";

import Api from "./api";

function App() {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");

  useEffect(() => {
    Api.getQuestions()
      .then((res) => setQuestions(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleAdd = () => {
    Api.addQuestion(newQuestion)
      .then((res) => setQuestions([...questions, res.data]))
      .catch((err) => console.error(err));
    setNewQuestion("");
  };

  const handleDelete = (id) => {
    Api.ydeleteQuestion(id)
      .then(() => setQuestions(questions.filter((q) => q.id !== id)))
      .catch((err) => console.error(err));
  };

  return (
    <div className="App">
      <div style={{ padding: "20px" }}>
        <h1>Interview Questions App</h1>
        <input
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder="Enter a new question"
        />
        <button onClick={handleAdd}>Add Question</button>

        <ul>
          {questions.map((q) => (
            <li key={q.id}>
              {q.text}
              <button onClick={() => handleDelete(q.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
