import { Route, Routes } from "react-router";
import { ROUTE_LIST } from "./RoutesConfig";
import ProtectedRoutes from "../components/auth/ProtectedRoute";
import UnProtectedRoutes from "../components/auth/UnProtectedRoute";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/Spinner";


const Routers = () => {
    return (
        <Suspense
            fallback={
                <div className="h-screen w-full flex justify-center items-center">
                    <Spinner className="w-10 h-10"/>
                </div>
            }
        >
            <Routes>
                {ROUTE_LIST.map((route, index) => {

                    if (route.subRoutes?.length) {
                        console.log("called the subroutes")
                        return (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    route.isProtected ? (
                                        <ProtectedRoutes>
                                            {route.component}
                                        </ProtectedRoutes>
                                    ) : (
                                        <UnProtectedRoutes>
                                            {route.component}
                                        </UnProtectedRoutes>
                                    )
                                }
                            >
                                {route.subRoutes.map((subRoute, subIndex) => {
                                    return (
                                        <Route
                                            key={subIndex}
                                            path={subRoute.path}
                                            element={
                                                subRoute.isProtected ? (
                                                    <ProtectedRoutes>
                                                        {subRoute.component}
                                                    </ProtectedRoutes>
                                                ) : (
                                                    <UnProtectedRoutes>
                                                        {subRoute.component}
                                                    </UnProtectedRoutes>
                                                )
                                            }
                                        />
                                    )
                                })

                                }
                            </Route>
                        )
                    } else {
                        return (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    route.isProtected ? (
                                        <ProtectedRoutes>
                                            {route.component}
                                        </ProtectedRoutes>
                                    ) : (
                                        <UnProtectedRoutes>
                                            {route.component}
                                        </UnProtectedRoutes>
                                    )
                                }
                            />
                        )
                    }
                })}
            </Routes >
        </Suspense >
    )
}

export default Routers;