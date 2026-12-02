
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import loginSchema from "./schemas/login-schemas";
import { useState } from "react";

const Login = () => {
  const [isSubmit, setIsSubmit] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);

    try {
      console.log(data);

      await new Promise((resolve) => setTimeout(resolve, 5000));
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang Kembali</h2>
          <p>Silahkan Login ke Akun Kamu</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <label className="floating-label flex flex-col">
              <span>Email</span>
              <input
                type="email"
                placeholder="Masukkan Email Kamu"
                className="input input-md"
                {...register("email")}
              />

              {errors.email && (
                <p className="text-rose-300">
                  {errors.email.message}
                </p>
              )}
            </label>

            {/* Password */}
            <label className="floating-label flex flex-col">
              <span>Password</span>
              <input
                type="password"
                placeholder="Masukkan Password Kamu"
                className="input input-md"
                {...register("password")}
              />

              {errors.password && (
                <p className="text-rose-300">
                  {errors.password.message}
                </p>
              )}
            </label>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Login"
              )}
            </button>
          </form>

          
        </div>
      </div>
    </div>
  );
};

export default Login;
