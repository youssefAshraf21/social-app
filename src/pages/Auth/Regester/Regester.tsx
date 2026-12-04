import {Button, FieldError, Input, ListBox, Select, Spinner, TextField} from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema, type registerSchemaType } from "../../../schemas/auth.schema";
import { registerUser } from "../../../services/auth.services";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
export default function Regester() {

  const navigate = useNavigate();
  const {register , handleSubmit , control, formState:{errors,isSubmitting} } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
    name: "",
    username: "",
    email: "",
    dateOfBirth: "",
    gender: "",
    password: "",
    rePassword: ""
}
  })

async function submitData(formData: registerSchemaType) {
  try {
    const response = await registerUser(formData);

    toast.success(
      response.data.message || "Registration successful!"
    );

    setTimeout(()=> {
      navigate("/auth/login");

    },2500)
  } catch (error) {
    if (isAxiosError(error)) {
      toast.error(
        error.response?.data?.message || "Registration failed!"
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
        <h2 className="text-2xl font-bold sm:text-3xl">Creat new account</h2>
        <p className="mt-1 text-base text-gray-400 sm:text-lg">It is quick and easy.</p>
      </div>
      <form className="mt-5 space-y-3 sm:space-y-4" onSubmit={handleSubmit(submitData)}>

        <TextField isInvalid={!!errors.name} aria-label="Name">
          <Input {...register("name")} autoComplete="name" fullWidth placeholder="Full name" />
          <FieldError>{errors.name?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.username} aria-label="Username">
          <Input {...register("username")}autoComplete="username" fullWidth placeholder="Username" />
          <FieldError>{errors.username?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.email} aria-label="Email">
          <Input {...register("email")}  type="email" autoComplete="email" fullWidth placeholder="Email address" />
          <FieldError>{errors.email?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.gender} aria-label="Gender">
          <Controller
            name="gender"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                aria-label="Gender"
                fullWidth
                placeholder="Select gender"
              >
                <Select.Trigger>
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    <ListBox.Item id="male" textValue="Male">
                      Male
                      <ListBox.ItemIndicator />
                    </ListBox.Item>

                    <ListBox.Item id="female" textValue="Female">
                      Female
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  </ListBox>
                </Select.Popover>
              </Select>
            )}
          />
          <FieldError>{errors.gender?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.dateOfBirth} aria-label="Date of birth">
          <Input {...register("dateOfBirth")}  type="date" fullWidth />
          <FieldError>{errors.dateOfBirth?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.password} aria-label="Password">
          <Input {...register("password")}  autoComplete="new-password" type="password" fullWidth placeholder="Password" />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.rePassword} aria-label="Confirm password">
          <Input {...register("rePassword")}  autoComplete="new-password" type="password" fullWidth placeholder="Confirm password" />
          <FieldError>{errors.rePassword?.message}</FieldError>
        </TextField>

        <Button type="submit" fullWidth className="bg-main rounded-xl font-bold">
          {isSubmitting ? <Spinner /> : "Create account"}
        </Button>

      </form>
      </div>
    </div>
    </>
  )
}
