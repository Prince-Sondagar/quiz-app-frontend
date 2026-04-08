import { Link, useNavigate } from "react-router";
import { getStore, setStore } from "../../services";
import Input from "@/components/ui/Input";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import { signUpSchema, type SignUpFormData } from "../../utils/schema";
import type { IUser } from "../../types/common";
import toastify from "@/components/Toastify";


const SigUp = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, } = useForm({
        mode: "onChange",
        resolver: yupResolver(signUpSchema),
    });


    const handleSignUp = (data: SignUpFormData) => {
        const users: IUser[] = getStore("users") || [];
        const foundUser = users.find((u) => u.email === data.email);

        if (foundUser) {
            toastify.error("User already exists");
            return;
        } else {
            setStore('users', JSON.stringify([...users, data]))
            toastify.success("Sign Up successful");
            navigate('/signin')
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[90vh]">
            <div className="w-full max-w-md rounded-xl p-6 shadow-md">
                <form
                    onSubmit={handleSubmit(handleSignUp)}
                    className="space-y-4"
                >
                    <h2 className="text-2xl font-bold text-center">Sign Up</h2>

                    <Input
                        type="text"
                        label="Name"
                        name="name"
                        register={register("name")}
                        error={errors?.name?.message}
                    />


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

                    <Input
                        type="password"
                        label="ConfirmPassword"
                        name="confirmPassword"
                        register={register("confirmPassword")}
                        error={errors.confirmPassword?.message}
                    />

                    <div>
                        <span className="text-sm">Already have an account? <Link to="/signin" className="text-link">SignIn</Link></span>
                    </div>


                    <Button type="submit"  size="lg" className="w-full px-1">
                        Submit
                    </Button>
                </form>
            </div>
        </div>


    );
};

export default SigUp;