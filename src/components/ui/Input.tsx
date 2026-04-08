import { type InputHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
    type?: string,
    label?: string,
    name: string,
    register?: any
    className?: string
    error?: any,
}

const Input = ({ type = "text", label, name, error, register, className, ...inputProps }: IInputProps) => {

    return (
        <div className="flex flex-col gap-1">
            {label && <label className="font-medium">{label}</label>}

            <input
                type={type}
                className={cn('border p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-primary', className)}
                {...register}
                {...inputProps}
            />
            {error && <span className="text-red-500 text-[14px]">{error}</span>}
        </div>

    )
}

export default Input;