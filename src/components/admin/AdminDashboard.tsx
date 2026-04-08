import { useNavigate } from "react-router";
import { Settings } from "lucide-react";
import { Card } from "@/components/ui/Card";
import React, { useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useQuestion } from "@/contexts/QuenstionContext";



const AdminDashboard = () => {
    const navigate = useNavigate();
    const { allUsersList } = useAuth();
    const { questions } = useQuestion();

    const totalCount = useMemo(() => {
        const totalUser = allUsersList.length;
        const totalQuestion = questions.length;
        return {
            totalUser,
            totalQuestion
        }
    }, [questions, allUsersList]);

    return (
        <div className="p-8 space-y-6 max-w-7xl mx-auto min-h-screen">

            <div>
                <h2 className="text-3xl font-bold tracking-tighter">Admin Dashboard</h2>
                <p className="text-chart-2 text-sm">Overview & Management</p>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="p-6 flex flex-col justify-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-chart-2 mb-1">Total Users</p>
                    <h3 className="text-3xl text-chart-5 font-bold">{totalCount.totalUser || 0} </h3>
                </Card>

                <Card className="p-6 flex flex-col justify-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-chart-2 mb-1">Total Questions</p>
                    <h3 className="text-3xl text-chart-5 font-bold">{totalCount?.totalQuestion || 0}</h3>
                </Card>
            </div>


            <div className="space-y-4 border-t border-chart-1 pt-4">
                <div className="flex items-center gap-2 ">
                    <p className="text-sm font-black tracking-widest text-chart-3 ">
                        Quick Actions
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                        onClick={() => navigate('/admin/manage-questions')}
                        className="p-6 border-2 border-chart-2 transition-all duration-200 group text-left rounded-md cursor-pointer  hover:opacity-80 "
                    >
                        <Settings className="mb-4 text-chart-2" />
                        <h4 className="font-bold uppercase text-xs tracking-widest">
                            Manage Questions
                        </h4>
                        <p className="text-chart-2 text-[12px] mt-1">
                            Add, Edit, Delete Questions
                        </p>
                    </button>
                </div>
            </div>
        </div>
    )

}

export default React.memo(AdminDashboard)
