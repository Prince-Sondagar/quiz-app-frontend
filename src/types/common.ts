import type { Dispatch, SetStateAction } from "react"

export interface IUser {
    // id: number,
    name?: string,
    email: string,
    password: string,
    // role: string
}


export type ILoginPayload = {
    email: string,
    password: string
}

export interface AuthContextType {
    user: IUser | null
    login: (userData: ILoginPayload) => void,
    logOut: () => void,
    allUsersList: IUser[],
    setAllUsersList: Dispatch<SetStateAction<IUser[]>>
}

export interface IQuestions {
    question: string
    options: string[],
    correctAnswer: number
}

export interface QuestionContextType {
    questions: IQuestions[] | [],
    loadQuestions: () => void,
    setQuestions: Dispatch<SetStateAction<IQuestions[]>>

}
 
