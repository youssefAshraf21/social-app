import {Button, FieldError, Input, Spinner, TextField} from "@heroui/react";
import {  useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, type loginSchemaType } from "../../../schemas/auth.schema";
import { loginUser } from "../../../services/auth.services";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { useContext } from "react";
import { tokenContext } from "../../../context/AuthContext";
export default function Login() {

  const navigate = useNavigate();
  const { setToken } = useContext(tokenContext);

  const {register , handleSubmit ,  formState:{errors,isSubmitting} } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "all",
    defaultValues: {
    email: "",
    password: "",
}
  })

async function submitData(formData: loginSchemaType) {
  try {
    const response = await loginUser(formData);

    toast.success(
      response.data.message || "Login successful!"
    );
    setTimeout(() => {
          navigate("/home")

    },2500)
    const token = response.data.data.token;
    localStorage.setItem("userToken", token);
    setToken(token);
  } catch (error) {
    if (isAxiosError(error)) {
      toast.error(
        error.response?.data?.message || "Login failed!"
      );
    } else {
      toast.error("Something went wrong!");
    }
  }
}
  
  return (
    <>
    <div className="w-full rounded-2xl bg-gray-50 p-4 shadow-sm sm:p-6 lg:p-5 xl:p-6">
      <div className="space-y-5">
      <div className="register-header">
        <h2 className="text-2xl font-bold sm:text-3xl">Login to your account</h2>
        <p className="mt-1 text-base text-gray-400 sm:text-lg">Please enter your details.</p>
      </div>
      <form className="mt-5 space-y-3 sm:space-y-4" onSubmit={handleSubmit(submitData)}>

        <TextField isInvalid={!!errors.email} aria-label="Email">
          <Input {...register("email")}  type="email" autoComplete="email" fullWidth placeholder="Email address" />
          <FieldError>{errors.email?.message}</FieldError>
        </TextField>



        <TextField isInvalid={!!errors.password} aria-label="Password">
          <Input {...register("password")}  autoComplete="new-password" type="password" fullWidth placeholder="Password" />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        <Button type="submit" fullWidth className="bg-main rounded-xl font-bold">
          {isSubmitting ? <Spinner /> : "Login"}
        </Button>
        <p className="text-center text-gray-400">
            don't have an account? <Link to="/auth/register" className="text-main font-bold">Register</Link>
          </p>

      </form>
      </div>
    </div>
    </>
  )
}
