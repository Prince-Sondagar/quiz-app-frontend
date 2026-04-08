import { Link, useNavigate } from "react-router";
import { getStore } from "../../services";
import Input from "../../components/ui/Input";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../utils/schema";
import type { ILoginPayload, IUser } from "../../types/common";
import { useAuth } from "../../contexts/AuthContext";
import toastify from "@/components/Toastify";

const Login = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(loginSchema),
    });
    const { login } = useAuth();


    const handleLogin = (data: ILoginPayload) => {
        const users: IUser[] = getStore("users") || [];
        console.log("data ===>", data)

        const foundUser = users.find((u) => u.email === data.email && u.password === data.password);

        if (foundUser) {
            login(foundUser);
            toastify.success("Login successful");
            navigate('/quiz')
        } else {
            toastify.error("User not found")
        }
    };



    return (
        <div className="flex justify-center items-center min-h-[70vh]">
            <div className="w-full max-w-md rounded-xl p-6 shadow-md">
                <form
                    onSubmit={handleSubmit(handleLogin)}
                    className="space-y-4"
                >
                    <h2 className="text-2xl font-bold text-center">Login</h2>

                    <Input
                        type="email"
                        label="Email"
                        name="email"
                        register={register("email")}
                        error={errors?.email?.message}
                    />

                    <Input
                        type="password"
                        label="Password"
                        name="password"
                        register={register("password")}
                        error={errors.password?.message}
                    />
                    <div>
                        <span className="text-sm">Don't have an account? <Link to="/signup" className="text-link">SignUp</Link> </span>
                    </div>

                    <Button size="lg" type="submit" className="w-full px-1">
                        Login
                    </Button>
                </form>
            </div>
        </div>


    );
};

export default Login;