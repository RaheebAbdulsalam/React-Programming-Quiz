import { createContext, useReducer } from "react";
import questions from "../data";
<<<<<<< HEAD
=======
import { shuffleAnswers } from "../helpers";
>>>>>>> feature/rendering-answers

const initialState = {
  currentQuestionIndex: 0,
  questions,
<<<<<<< HEAD
=======
  showResults: false,
  answers: shuffleAnswers(questions[0]),
>>>>>>> feature/rendering-answers
};

const reducer = (state, action) => {
  if (action.type === "NEXT_QUESTION") {
    const showResults =
      state.currentQuestionIndex === state.questions.length - 1;
    const currentQuestionIndex = showResults
      ? state.currentQuestionIndex
      : state.currentQuestionIndex + 1;
    const answers = showResults
      ? []
      : shuffleAnswers(state.questions[currentQuestionIndex]);
    return {
      ...state,
      currentQuestionIndex,
      showResults,
      answers,
    };
  }

  if (action.type === "RESTART") {
    return initialState;
  }
  return state;
};

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const value = useReducer(reducer, initialState);
  console.log("state", value);
  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
