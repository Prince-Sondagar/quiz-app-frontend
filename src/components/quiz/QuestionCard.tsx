
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/Radio-group";
import { Label } from "@/components/ui/Label";
import type { IQuestions } from "@/types/common";


type IQuestionCardProps = {
    question: IQuestions;
    selected: number;
    onSelect: (value: number) => void;
    currentIndex: number;
    total: number;
};

const QuestionCard = ({ question, selected, onSelect, currentIndex, total }: IQuestionCardProps) => {
    const progress = ((currentIndex + 1) / total) * 100;

    return (
        <div className="max-w-xl mx-auto px-4 mt-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold text-gray-400 tracking-tighter">
                    {currentIndex + 1} / {total}
                </span>
            </div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mb-8">
                <div
                    className="bg-purple-600 h-full rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="flex flex-row items-start justify-between space-y-0">
                    <CardTitle>
                        <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                            Q {currentIndex + 1}.
                        </span>
                        <span className="text-sm  font-bold  tracking-wider p-1">
                            {question?.question}
                        </span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <RadioGroup
                        value={selected !== undefined ? String(selected) : ""}
                        onValueChange={(val) => onSelect(Number(val))}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 cursor-pointer"
                    >
                        {question?.options?.map((option: string, index: number) => {
                            const isSelected = selected === index;
                            const id = `option-${index}`;
                            return (
                                <div
                                    key={index}
                                    className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors cursor-pointer ${isSelected ? "bg-purple-100 border-purple-500" : "border-purple-200"}`}
                                    onClick={() => onSelect(index)}
                                >
                                    <RadioGroupItem
                                        value={String(index)}
                                        id={id}
                                        className="disabled:opacity-100 disabled:cursor-default border-purple-500 text-purple-600 cursor-pointer"
                                    />
                                    <Label
                                        htmlFor={id}
                                        className="text-sm font-medium leading-none peer-disabled:cursor-default peer-disabled:opacity-100 cursor-pointer"
                                    >
                                        {option}
                                    </Label>
                                </div>
                            );
                        })}
                    </RadioGroup>
                </CardContent>
            </Card>
        </div>
    );
};

export default React.memo(QuestionCard);