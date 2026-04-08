import React from "react";
import { useQuestion } from "@/contexts/QuenstionContext";
import { getFeedBack } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";


type IQuizResultProps = {
    answers: number[],
    onRestart: () => void
}

const QuizResult = ({ answers, onRestart }: IQuizResultProps) => {
    const { questions } = useQuestion();

    const total = questions.length;
    const correct = questions.filter((q, i) => q.correctAnswer === answers[i]).length;
    const inCorrect = total - correct;
    const score = Math.floor((correct / total) * 100);

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <Card className="max-w-md w-full  rounded-md">
                <CardHeader className="">
                    <CardTitle className="text-xl font-bold text-center">
                        Quiz Results
                    </CardTitle>
                </CardHeader>


                <CardContent className="p-8">
                    <div className="text-center mb-8">
                        <div className="bg-secondary rounded-full  w-24 h-24 mx-auto flex items-center justify-center mb-4">
                            <h3 className="text-2xl font-bold text-center text-primary">
                                {score}%
                            </h3>
                        </div>

                        <p className="text-xl font-medium text-slate-500 italic">
                            {getFeedBack(correct)}
                        </p>
                    </div>

                    <div className="space-y-3 mb-8">
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-slate-600 font-medium">Total Questions</span>
                            <span className="font-bold">{total}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-green-600 font-medium">Correct</span>
                            <span className="font-bold text-green-600">{correct}</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-slate-100">
                            <span className="text-red-600 font-medium">Incorrect</span>
                            <span className="font-bold text-red-600">{inCorrect}</span>
                        </div>
                    </div>

                    <Button
                        onClick={onRestart}
                        className="w-full h-10 cursor-pointer"
                    >
                        Try Again
                    </Button>
                </CardContent>

            </Card>

        </div>
    )

}

export default React.memo(QuizResult);