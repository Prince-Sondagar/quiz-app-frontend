import type { JSX } from "react";
import { AuthProvider } from "@/contexts/AuthContext";
import { QuestionContextProvider } from "@/contexts/QuenstionContext";

const Provider = ({ children }: { children: JSX.Element }) => {

    return (
        <AuthProvider>
            <QuestionContextProvider>
                {children}
            </QuestionContextProvider>
        </AuthProvider>
    )

}

export default Provider;