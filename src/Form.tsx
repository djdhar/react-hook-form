import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useRef } from "react"

// ✅ Define schema with Zod
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  otp: z.string().length(6, "OTP must be exactly 6 digits").regex(/^\d+$/, "OTP must be numeric"),
})

// ✅ Infer TypeScript type from schema
type FormData = z.infer<typeof formSchema>

export default function Form() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })
  const passwordRef = useRef<HTMLInputElement | null>(null)

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data)
    alert(`Hello ${data.name}, your form ${JSON.stringify(data)} is valid!`)
  }

  const otpValue = watch("otp")
    // ✅ Auto-focus password field when OTP is valid
    useEffect(() => {
        if (otpValue && otpValue.length === 6 && !errors.otp) {
          passwordRef.current?.focus()
        }
      }, [otpValue, errors.otp])


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            {...register("name")}
            className="mt-1 block w-full p-2 border rounded-md"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            {...register("email")}
            className="mt-1 block w-full p-2 border rounded-md"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* OTP Field */}
        <div>
          <label className="block text-sm font-medium">OTP</label>
          <input
            type="text"
            maxLength={6}
            inputMode="numeric"
            pattern="[0-9]*"
            {...register("otp")}
            onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "")
            }}
            className="mt-1 block w-full p-2 border rounded-md"
          />
          {errors.otp && (
            <p className="text-red-500 text-sm">{errors.otp.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            {...register("password")}
            ref={(el) => {
                register("password").ref(el) // hook form binding
                passwordRef.current = el // store ref for focus
              }}
            className="mt-1 block w-full p-2 border rounded-md"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  )
}
