// import { useState } from "react";
// import {useForm} from "react-hook-form"

// type FormData = {   
//     name: string;
//     email: string;
//     password: string;
// };
// function Registartion() {   

//     const { register, handleSubmit, formState: {  errors } } = useForm<FormData>();

//     // const [name, setName] = useState('');
//     // const [email, setEmail] = useState('');
//     // const [password, setPassword] = useState('');

//     // const handleSubmit = (e: React.FormEvent) => {
//     //     e.preventDefault();
//     //     // Handle form submission logic here
//     //     console.log('Name:', name);
//     //     console.log('Email:', email);
//     //     console.log('Password:', password);
//     // };
//           const onSubmit = (data: FormValues) => {
//                 console.log(data);
//          };

// return (
//     <div>
//         <h1>Registration</h1>
//         {/* <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} />
//         <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//         <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//         <button type="submit" onClick={handleSubmit}>
//             Register
//         </button> */}
   
//         <form onSubmit={handleSubmit(onSubmit)}>
//             <input type="text"  {...register("name",{required: "Name is required",minLength: { value: 2, message: "Name must be at least 2 characters" }})} />
//             {errors.name && <span>{errors.name.message}</span>}
            
//             <input type="email" {...register("email",{required: "Email is required"})} />
//             {errors.email && <span>{errors.email.message}</span>}

//             <input type="password" {...register("password",{required: "Password is required", minLength: { value: 6, message: "Password must be at least 6 characters" } })} />
//             {errors.password && <span>{errors?.password?.message}</span>} 
//             <button {...register("name")} type="submit">
//                 Register
//             </button>
//         </form>
//     </div>


//   )


// }

// export default Registartion;

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Confirm Password must be at least 6 characters"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",    
});

type FormValues = z.infer<typeof schema>;
const Registration = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data:FormValues) => {
    console.log(data);
  };

  return (
    <div>
      <h1>Registration</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="Name" {...register("name")} />
        {errors.name && <span>{errors.name.message}</span>}

        <input type="email" placeholder="Email" {...register("email")} />
        {errors.email && <span>{errors.email.message}</span>}

        <input type="password" placeholder="Password" {...register("password")} />
        {errors.password && <span>{errors.password.message}</span>} 
        <input type="password" placeholder="Confirm Password" {...register("confirmPassword")} />
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Registration;