import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/Button";
import { Lock, LogIn, LogOut, Puzzle, User, User2Icon } from "lucide-react";
import { capatilize } from "@/utils";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logOut } = useAuth();

    const isHome = location.pathname === "/";
    const isUserPage = location.pathname === "/user";
    const isAdminPage = location.pathname === "/admin";

    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-purple-600 text-white">
            <h1
                className="text-xl font-bold cursor-pointer flex items-center gap-2"
                onClick={() => navigate("/")}
            >
                <Puzzle className="h-6 w-6" />
                <span className="hidden sm:inline md:inline"> Quiz App</span>
            </h1>

            <div className="space-x-4">
                {(isHome || !user && !isUserPage) && (
                    <div className="flex gap-4">
                        <Button
                            onClick={() => navigate("/user")}
                        >
                            <User className="w-5 h-5" />
                            User
                        </Button>
                        {!isAdminPage &&
                            <Button onClick={() => navigate("/admin")}>
                                <Lock className="w-4 h-4" />
                                Admin
                            </Button>}
                    </div>
                )}

                {isUserPage && !user && (
                    <div className="flex gap-4">
                        <Button onClick={() => navigate("/signin")}>
                            <LogIn /> Login
                        </Button>
                        <Button onClick={() => navigate("/signup")}>
                            <User2Icon /> Signup
                        </Button>
                    </div>
                )}

                {user && (
                    <>
                        <span>Hello, <span className="font-bold">{capatilize(user?.name as string)}</span></span>
                        <Button
                            type="button"
                            onClick={() => {
                                logOut();
                                navigate("/");
                            }}
                            className="px-2 py-1 rounded"
                        >
                            <LogOut /> Logout
                        </Button>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;