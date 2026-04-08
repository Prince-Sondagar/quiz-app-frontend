import * as yup from 'yup';


export const loginSchema = yup.object({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
})

export const signUpSchema = yup.object({
    name: yup.string().required("Name is required").min(3, "Name must be at least 3 characters"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup.string().required("Password is required").min(6, "Password must be at least 6 characters"),
    confirmPassword: yup.string().required("Confirm Password is required").oneOf([yup.ref("password")], "Passwords and confirm password must match "),
})


export const questionSchema = yup.object({
    question: yup.string().required("Question is required"),
    options: yup
        .array()
        .of(yup.string().required("Option is required"))
        .min(4)
        .test("no-duplicates", "Options must be unique", (options) => {
            if (!options) return true;
            const uniqueOptions = new Set(options.map((opt) => opt?.trim().toLowerCase()));
            return uniqueOptions.size === options.length;
        }),
    correctAnswer: yup
        .number()
        .min(0, "Please select the correct answer")
        .required("Required"),
});




export type SignUpFormData = yup.InferType<typeof signUpSchema>