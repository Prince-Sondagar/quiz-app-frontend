import { useState } from "react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/Button";
import QuestionDialog from "./QuestionDialog";
import { useQuestion } from "@/contexts/QuenstionContext";
import { ArrowLeft, Plus } from "lucide-react";
import QuestionList from "./QuestionList";

const ManageQuestions = () => {
    const navigate = useNavigate();
    const { questions } = useQuestion();
    const [open, setOpen] = useState(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);


    const handleEdit = (index: number) => {
        setEditIndex(index);
        setOpen(true);
    };

    const handleAdd = () => {
        setEditIndex(null);
        setOpen(true);
    };


    return (
        <div className="max-w-6xl mx-auto p-4 space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center pb-6 border-b border-gray-3">
                <Button onClick={() => navigate("/admin")}>
                    <ArrowLeft />
                    Back to Dashboard
                </Button>

                <div className="text-center">
                    <h1 className="text-2xl font-bold">Manage Questions</h1>
                    <p className="text-sm">{questions.length} Questions Total</p>
                </div>

                <Button onClick={handleAdd}>
                    <Plus />
                    Add Question
                </Button>
            </div>

            <div className="grid gap-6">
                {/* ====== No Question Fallback UI ====== */}
                {questions.length == 0 && (
                    <div className="flex flex-col items-center gap-4 py-10">
                        <p className="text-gray-400">No questions found. Click "Add Question" to start.</p>

                        <Button variant="outline" onClick={handleAdd} className="mt-4 hover:bg-primary">
                            <Plus />
                            Add Question
                        </Button>
                    </div>
                )}

                {/* ===== Question List ====== */}
                <QuestionList handleEdit={handleEdit} />
            </div>

            <QuestionDialog
                open={open}
                setOpen={setOpen}
                editIndex={editIndex}
            />
        </div>
    );
};

export default ManageQuestions;