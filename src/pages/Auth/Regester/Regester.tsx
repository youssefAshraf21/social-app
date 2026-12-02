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
    <div className="bg-gray-50 p-5 rounded-2xl space-y-5">
      <div className="register-header">
        <h2 className="text-3xl font-bold">Creat new account</h2>
        <p className="text-lg text-gray-400">It is quick and easy.</p>
      </div>
      <form className="space-y-5" onSubmit={handleSubmit(submitData)}>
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
    </>
  )
}
