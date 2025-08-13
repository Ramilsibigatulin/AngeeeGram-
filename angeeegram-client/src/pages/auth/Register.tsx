import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "../../store/auth";
import { Card } from "../../ui/Card";

const schema = z.object({
  username: z
    .string()
    .min(3)
    .regex(/^[a-z0-9_]+$/i, "Только латиница/цифры/подчёрки"),
  email: z.string().email(),
  password: z.string().min(6),
});
type Form = z.infer<typeof schema>;

export default function RegisterPage() {
  const nav = useNavigate();
  const login = useAuthStore((s) => s.login);
  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: Form) => {
    login({ id: "1", username: data.username, name: data.username });
    nav({ to: "/" });
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">Регистрация</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input placeholder="Username" {...register("username")} />
          {formState.errors.username && (
            <p className="text-red-400 text-sm">
              {formState.errors.username.message}
            </p>
          )}
          <Input placeholder="Email" type="email" {...register("email")} />
          {formState.errors.email && (
            <p className="text-red-400 text-sm">
              {formState.errors.email.message}
            </p>
          )}
          <Input
            placeholder="Пароль"
            type="password"
            {...register("password")}
          />
          {formState.errors.password && (
            <p className="text-red-400 text-sm">
              {formState.errors.password.message}
            </p>
          )}
          <Button className="w-full" type="submit">
            Создать аккаунт
          </Button>
        </form>
        <div className="mt-4 text-sm text-white/70">
          Уже есть аккаунт?{" "}
          <Link to="/auth/login" className="text-accent hover:underline">
            Войти
          </Link>
        </div>
      </Card>
    </div>
  );
}
