import { useQuestion } from "@/contexts/QuenstionContext";
import type { IQuestions } from "@/types/common";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/Radio-group";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";
import { Delete, Edit } from "lucide-react";
import { useState } from "react";
import { setStore } from "@/services";
import toastify from "../Toastify";
import ConfirmDialog from "../ConfirmDialog";


type Props = {
    handleEdit: (index: number) => void

}
const QuestionList = ({ handleEdit }: Props) => {
    const { questions, setQuestions, } = useQuestion();
    const [deleteQuestionIndex, setDeleteQuestionIndex] = useState<number | null>(null);


    const handleDelete = (index: number) => {
        const updated = questions.filter((_, i) => i !== index);
        setQuestions(updated);
        setStore("questions", JSON.stringify(updated));
        setDeleteQuestionIndex(null);
        toastify.success("Question deleted successfully");
    };


    return (
        <>
            {questions.map((q: IQuestions, index: number) => (
                <Card key={index} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-start justify-between space-y-0">
                        <CardTitle>
                            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                                Q {index + 1}.
                            </span>
                            <span className="text-sm font-bold tracking-wider px-1">
                                {q.question}
                            </span>
                        </CardTitle>
                        <CardAction>
                            <div className="flex gap-2">
                                <Button size="sm" onClick={() => handleEdit(index)}>
                                    <Edit />
                                </Button>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => { setDeleteQuestionIndex(index); }}
                                >
                                    <Delete />
                                </Button>
                            </div>
                        </CardAction>
                    </CardHeader>
                    <CardContent className="p-6">
                        <RadioGroup
                            value={String(q?.correctAnswer)}
                            disabled
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 pointer-events-none"
                        >
                            {q?.options?.map((option: string, index: number) => {
                                const id = `option-${index}}`;
                                const isCorrect = index === Number(q.correctAnswer);
                                return (
                                    <div>
                                        <div key={index}
                                            className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${isCorrect
                                                ? "bg-green-50 border-green-200 ring-green-200"
                                                : "bg-white border-gray-100"
                                                }`}

                                        >
                                            <RadioGroupItem
                                                value={option}
                                                id={id}
                                                className={`${isCorrect ? "text-green-600 border-green-600" : ""}`}
                                            />
                                            <Label
                                                htmlFor={id}
                                                className={`text-sm flex-1 ${isCorrect && "text-green-800 font-semibold"}`}
                                            >
                                                {option}
                                            </Label>
                                        </div>
                                    </div>
                                );
                            })}
                        </RadioGroup>
                    </CardContent>
                </Card>
            ))}

            {deleteQuestionIndex !== null && (
                <ConfirmDialog
                    open={deleteQuestionIndex !== null}
                    setOpen={() => setDeleteQuestionIndex(null)}
                    title="Delete Question"
                    description="Are you sure you want to delete this question?"
                    onConfirm={() => handleDelete(deleteQuestionIndex)}
                    onCancel={() => setDeleteQuestionIndex(null)}
                />
            )}
        </>
    )
}

export default QuestionList;