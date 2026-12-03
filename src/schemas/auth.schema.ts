import * as z from "zod";

export const registerSchema = z.object({
    name: z.string().nonempty("Name is required").min(4, "Name must be at least 4 characters long").max(15, "Name must be at most 15 characters long"),
    username: z.string().nonempty("Username is required").min(6, "Username must be at least 6 characters long").max(14, "Username must be at most 14 characters long"),
    email: z.email(),
    gender: z.string().nonempty("Gender is required"),
    dateOfBirth: z.string().nonempty("Date of birth is required").refine((date)=> {
        const currentYear = new Date().getFullYear();
        const birthYear = new Date(date).getFullYear();
        const age = currentYear - birthYear;
        return age >= 16;
    },{message: "You must be at least 16 years old"}),
    password: z.string().nonempty("password is required").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password must contain at least 8 characters, an uppercase letter, a lowercase letter, a number, and a special character."),
    rePassword: z.string().nonempty("Please confirm your password")
    }).refine((data)=> {
        return data.password === data.rePassword;
    }, {message: "Passwords do not match", path: ["rePassword"]}
);