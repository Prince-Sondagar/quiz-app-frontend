import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";
import React, { useCallback, useEffect, useState } from "react";
import QuestionCard from "@/components/quiz/QuestionCard";
import QuizResult from "@/components/quiz/QuizResult";
import QuizStart from "@/components/quiz/QuizStart";
import TimerDisplay from "@/components/quiz/TimerDisplay";
import { Button } from "@/components/ui/Button";
import { useQuestion } from "@/contexts/QuenstionContext";
import { formatTime } from "@/utils";


const Quiz = () => {
    const { questions } = useQuestion();
    const [mode, setMode] = useState('initial');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
    const [timeLeft, setTimeLeft] = useState<number>(300);
    const [answers, setAnswers] = useState<number[]>([]);

    const startQuiz = () => {
        setCurrentQuestionIndex(0);
        setTimeLeft(300);
        setAnswers([]);
        setMode('quiz')
    }

    const handleNext = useCallback(() => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else {
            setMode('submit');
        }
    }, [currentQuestionIndex, questions.length]);

    const handlePrevious = useCallback(() => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1);
        }
    }, [currentQuestionIndex]);

    const handleSelect = useCallback((index: number) => {
        setAnswers((prev) => {
            const updated = [...prev];
            updated[currentQuestionIndex] = index;
            return updated;
        })
    }, [currentQuestionIndex]);


    useEffect(() => {
        if (mode !== "quiz") return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setMode("submit");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [mode]);



    return (
        <div>
            {mode === 'initial' && (
                <QuizStart onStart={startQuiz} />
            )}

            {mode === 'quiz' && (
                <div className="space-y-6">
                    <div className="flex items-center justify-center py-4">
                        <TimerDisplay time={formatTime(timeLeft)} />
                    </div>

                    <QuestionCard
                        question={questions[currentQuestionIndex]}
                        selected={answers[currentQuestionIndex]}
                        onSelect={handleSelect}
                        currentIndex={currentQuestionIndex}
                        total={questions?.length}
                    />

                    <div className="max-w-xl mx-auto flex justify-between">
                        <Button
                            onClick={handlePrevious}
                            disabled={currentQuestionIndex === 0}
                        >
                            <ArrowLeft /> Previous
                        </Button>

                        <Button
                            onClick={handleNext}
                            disabled={answers[currentQuestionIndex] === undefined}
                        >
                            {currentQuestionIndex === questions?.length - 1 ? (
                                <>
                                    Submit <CheckCircle className="w-4 h-4" />
                                </>
                            ) : (
                                <>
                                    Next <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            )}

            {mode === 'submit' && (
                <>
                    <QuizResult
                        answers={answers}
                        onRestart={startQuiz}
                    />
                </>
            )}

        </div>

    );
};

export default React.memo(Quiz);