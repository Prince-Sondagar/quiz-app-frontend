import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/Dialog";

import Input from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/Radio-group";
import { useQuestion } from "@/contexts/QuenstionContext";
import { getStore, setStore } from "@/services";
import { questionSchema } from "@/utils/schema";
import toastify from "../Toastify";


type Props = {
    open: boolean,
    setOpen: any,
    editIndex: any,
}

const QuestionDialog = ({ open, setOpen, editIndex }: Props) => {
    const { setQuestions } = useQuestion();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
        reset
    } = useForm({
        resolver: yupResolver(questionSchema),
        defaultValues: {
            question: "",
            options: [],
            correctAnswer: -1,
        },
        mode: "onChange",
    });

    useEffect(() => {
        if (editIndex !== null) {
            const questions: any = getStore("questions") || [];
            const q = questions[editIndex];

            setValue("question", q.question);

            q.options.forEach((opt: string, i: number) => {
                setValue(`options.${i}`, opt);
            });

            setValue("correctAnswer", q.correctAnswer);
        } else {
            reset();
        }
    }, [open, editIndex]);

    const onSubmit = (data: any) => {
        console.log("data ===>", data)
        let questions: any = getStore("questions") || [];

        const newQ = {
            question: data.question,
            options: data.options,
            correctAnswer: data.correctAnswer,
        };

        if (editIndex !== null) {
            questions[editIndex] = newQ;
        } else {
            if (questions.length >= 10) {
                toastify.error("Max 10 questions allowed");
                return;
            }
            questions.push(newQ);
        }

        setStore("questions", JSON.stringify(questions));
        setQuestions(questions);
        onClose();
        const msg = editIndex !== null ? "Question updated successfully" : "Question added successfully";
        toastify.success(msg);
    };

    const selectedAnswer = watch("correctAnswer");

    const onClose = () => {
        reset();
        setOpen(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen} >
            <DialogContent className="sm:max-w-[700px] lg:max-w-[850px]">
                <DialogHeader>
                    <DialogTitle>
                        {editIndex !== null ? "Edit" : "Add"} Question
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-3"
                >
                    <div className="space-y-2">
                        <Input
                            label="Question"
                            placeholder="Enter question"
                            name="question"
                            register={register("question")}
                            error={errors?.question?.message as string}
                            multiple
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Options & Correct Answer
                        </label>

                        <RadioGroup
                            value={selectedAnswer?.toString()}
                            onValueChange={(val) => {
                                setValue("correctAnswer", Number(val), {
                                    shouldValidate: true
                                });                            
                            }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 mt-2"
                        >
                            {[0, 1, 2, 3].map((index) => (
                                <div key={index} className="flex items-center gap-3 group">
                                    <RadioGroupItem value={String(index)} className="border-2 border-slate-200 text-slate-900" />
                                    <div className="flex-1 space-y-1">
                                        <Input
                                            name={`options.${index}`}
                                            placeholder={`Enter option ${index + 1}`}
                                            register={register(`options.${index}`)}
                                            error={errors.options?.[index] && (
                                                <p className="text-red-500 text-[12px]">
                                                    {errors.options[index]?.message}
                                                </p>
                                            )}
                                            className="h-10 w-full rounded-sm focus:border-slate-900"
                                        />
                                    </div>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>


                    {errors?.options?.root?.message && (
                        <p className="text-red-500 text-[12px]">{errors?.options?.root?.message}</p>
                    )}

                    {errors.correctAnswer && (
                        <p className="text-red-500 text-[12px]">{errors.correctAnswer.message}</p>
                    )}

                    <Button type="submit" className="w-full" size='lg'>
                        Save
                    </Button>
                </form>
            </DialogContent>
        </Dialog >
    );
};

export default React.memo(QuestionDialog);