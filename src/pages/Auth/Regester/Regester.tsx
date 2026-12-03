import {Button, FieldError, Input, ListBox, Select, TextField} from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { registerSchema } from "../../../schemas/auth.schema";

export default function Regester() {

  const {register , handleSubmit , control, formState:{errors}} = useForm({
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

  function submitData(formData: any) {
    console.log(formData)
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

        <TextField isInvalid={!!errors.name}>
          <Input {...register("name")} aria-label="Name" autoComplete="name" fullWidth placeholder="Full name" />
          <FieldError>{errors.name?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.username}>
          <Input {...register("username")} aria-label="Username" autoComplete="username" fullWidth placeholder="Username" />
          <FieldError>{errors.username?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.email}>
          <Input {...register("email")} aria-label="Email" type="email" autoComplete="email" fullWidth placeholder="Email address" />
          <FieldError>{errors.email?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.gender}>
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
                    <ListBox.Item id="Male" textValue="Male">
                      Male
                      <ListBox.ItemIndicator />
                    </ListBox.Item>

                    <ListBox.Item id="Female" textValue="Female">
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

        <TextField isInvalid={!!errors.dateOfBirth}>
          <Input {...register("dateOfBirth")} aria-label="Date of birth" type="date" fullWidth />
          <FieldError>{errors.dateOfBirth?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.password}>
          <Input {...register("password")} aria-label="Password" autoComplete="new-password" type="password" fullWidth placeholder="Password" />
          <FieldError>{errors.password?.message}</FieldError>
        </TextField>

        <TextField isInvalid={!!errors.rePassword}>
          <Input {...register("rePassword")} aria-label="Confirm password" autoComplete="new-password" type="password" fullWidth placeholder="Confirm password" />
          <FieldError>{errors.rePassword?.message}</FieldError>
        </TextField>

        <Button type="submit" fullWidth className="bg-main rounded-xl font-bold">
          Create New Account
        </Button>

      </form>
      </div>
    </div>
    </>
  )
}
