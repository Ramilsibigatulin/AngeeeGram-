import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "../../store/auth";
import { Card } from "../../ui/Card";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const nav = useNavigate();
  const login = useAuthStore((s) => s.login);
  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    login({ id: "1", username: "angeee", name: "Angeee Milli" });
    nav({ to: "/" });
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">Вход</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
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
            Войти
          </Button>
        </form>
        <div className="mt-4 text-sm text-white/70">
          Нет аккаунта?{" "}
          <Link to="/auth/register" className="text-accent hover:underline">
            Регистрация
          </Link>
        </div>
      </Card>
    </div>
  );
}
