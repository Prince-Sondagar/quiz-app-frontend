import { createContext, useContext, useEffect, useState, type JSX } from "react"
import { type IQuestions, type QuestionContextType } from "../types/common";
import { getStore } from "../services";


const QuestionContext = createContext<QuestionContextType>({} as QuestionContextType);

export const QuestionContextProvider = ({ children }: { children: JSX.Element }) => {
    const [questions, setQuestions] = useState<IQuestions[]>([]);


    useEffect(() => {
        loadQuestions();
    }, [])

    const loadQuestions = () => {
        const data: IQuestions[] = getStore("questions") || [];
        setQuestions(data);
    };


    return (
        <QuestionContext.Provider
            value={{
                questions,
                loadQuestions,
                setQuestions
            }}
        >
            {children}
        </QuestionContext.Provider>
    )
}




export const useQuestion = () => useContext(QuestionContext);
