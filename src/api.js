import axios from "axios";

const apiUrl = "https://interview-prep-service.onrender.com";

const questionData = {
  text: String,
  category: String,
  difficulty: String,
  answer: String,
};

export const Api = {
  getQuestions: () => axios.get(`${apiUrl}/api/questions`),
  deleteQuestion: (id) => axios.delete(`${apiUrl}/api/questions/${id}`),
  addQuestion: (questionData) =>
    axios.post(`${apiUrl}/api/questions`, questionData),
  updateQuestion: (id, questionData) =>
    axios.put(`${apiUrl}/api/questions/${id}`, questionData),
};

// export const { getQuestions, deleteQuestion, addQuestion, updateQuestion } =
// Api;
export default Api;
