import {Button, Input, ListBox, Select} from "@heroui/react";
import { Controller, useForm } from "react-hook-form";

export default function Regester() {

  const {register , handleSubmit , control} = useForm({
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

  function submitData(obj : any){
    console.log(obj)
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
        <Input {...register("name")}  aria-label="Name" autoComplete="name" fullWidth placeholder="Full name" />
        <Input {...register("username")} aria-label="User name" autoComplete="username" fullWidth placeholder="User name" />
        <Input {...register("email")} aria-label="Email" type="email" autoComplete="email" fullWidth placeholder="Email address" />
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onChange={field.onChange}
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
        <Input {...register("dateOfBirth")} aria-label="Date" type="date" fullWidth />
        <Input {...register("password")} aria-label="Password" autoComplete="new-password" type="password" fullWidth placeholder="Password" />
        <Input {...register("rePassword")} aria-label="ConfirmPassword" autoComplete="new-password"  type="password" fullWidth placeholder="Confirm password" />
        <Button type="submit" fullWidth className={"bg-main rounded-xl font-bold"}>Creat New Account</Button>
      </form>
      </div>
    </div>
    </>
  )
}
