import type { JSX } from "react"

export type RoutesType = {
    path: string,
    component: JSX.Element,
    isProtected: boolean
    subRoutes?: RoutesType[]
}
