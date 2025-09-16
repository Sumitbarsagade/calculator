"use client";
import React, { useState } from 'react';
import { Label } from "@/components/ui/label"; 
import { Input } from "@/components/ui/input";
import { toast } from "react-toastify";
import { cn } from "@/lib/utils";


const SignupPage: React.FC = () =>  {
    const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [msg, setMsg] = useState("");
  const [data, setData] = useState("");
  
   
  

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted successfully")
  const res = await fetch('/api/auth/register',{
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(form)
    })


    const data = await res.json();
    setMsg(data.message);
    if (data.status =="200"){
      toast.success("Signup successfully");

    }
    else{
      toast.error("Email exist already");
    }
  };
  
  return (

    <div className="flex w-7xl h-8/12 m-10 items-center justify-around bg-gradient-to-br p-10  dark:bg-black ">

      <div className='w-1/2 m-h-full  pink:to-zinc-900 flex items-center justify-end '>
        <img src="Picture2.png" alt="" className='w-[50%] '  />
      </div>

 <div className="shadow-input mx-auto w-1/2  rounded-none bg-white p-10 md:rounded-2xl md:p-8 dark:bg-black">
      <h2 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
        Welcome to LifeTrack
      </h2>
      <p className="mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
        Login to LifeTracke if you can because we don&apos;t have a login flow
        yet
      </p>

      <form className="my-8"  onSubmit={(e) => {
    handleSubmit(e);
    
  }} >
        <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
          <LabelInputContainer>
            <Label htmlFor="username" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Username</Label>
            <Input name="username" id="firstname" onChange={handleChange} value={form.username} placeholder="Tyler" type="text" />
          </LabelInputContainer>
        
        </div>
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input name="email" value={form.email} onChange={handleChange} id="email" placeholder="projectmayhem@fc.com" type="email" />
        </LabelInputContainer>


        <LabelInputContainer className="mb-4">
          <Label htmlFor="password">Password</Label>
          <Input name="password" id="password" onChange={handleChange} placeholder="••••••••" type="password" />
        </LabelInputContainer>
      
          

           <div className=' text-red-600' ><p>{msg}</p></div> 
        



        <button
          className="group/btn relative block h-10 w-full rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
          type="submit"
        >
          Sign up &rarr;
          <BottomGradient />
        </button>

        <div className="my-8 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-700" />
 
       
      </form>
       
    </div>
      
    </div>
   
  );
}

const BottomGradient = () => {
  return (
    <>
      <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};


export default SignupPage;