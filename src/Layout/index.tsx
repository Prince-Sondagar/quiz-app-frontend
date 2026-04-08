import type React from "react";
import NavBar from "./Navbar";



const Layout = ({ children }: { children?: React.ReactNode }) => {

    return (
        <div className="flex flex-col min-h-screen">
            <NavBar />

            <main className="flex-grow">
                {children}
            </main>
        </div>
    )
}

export default Layout;