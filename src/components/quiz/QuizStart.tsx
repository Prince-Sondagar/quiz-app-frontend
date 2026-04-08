import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { useQuestion } from "@/contexts/QuenstionContext";
import { capatilize } from "@/utils";


const QuizStart = ({ onStart }: { onStart: () => void }) => {
    const { questions } = useQuestion();
    const { user } = useAuth();

    return (
        <div className="h-screen flex flex-col items-center justify-center gap-4">
            <h2 className="text-3xl font-bold">
                Welcome, {capatilize(user?.name as string)}
            </h2>

            {questions.length === 0 && (
                <p className="text-lg font-bold text-slate-500 text-gray-500">No questions found to start the quiz</p>
            )}

            {questions.length > 0 &&
                <p className="text-lg">You have {questions.length} questions to answer</p>
            }

            <Button onClick={onStart} size="lg" className="cursor-pointer flex items-center" disabled={questions.length === 0}>
                Start Quiz
                <ArrowRight />
            </Button>
        </div>
    );
};

export default React.memo(QuizStart);