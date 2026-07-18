import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import { Link, useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "../../store/auth";
import { Card } from "../../ui/Card";
import { api } from "../../lib/api";
import { quickDemoAuth } from "../../services/quickLogin";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const nav = useNavigate();
  const loginLocal = useAuthStore((s) => s.loginLocal);
  const { register, handleSubmit, formState } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    const res = await api.post("/auth/login", data);
    const { token, user } = res.data;
    loginLocal(user, token);
    nav({ to: "/" });
  };

  const handleQuickLogin = async () => {
    try {
      const { user, token } = await quickDemoAuth();
      loginLocal(user, token);
      nav({ to: "/" });
    } catch (e) {
      console.error(e);
      alert("Не удалось выполнить быстрый вход. Проверь, что сервер запущен.");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="p-6">
        <h1 className="text-xl font-semibold mb-4">Вход</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <Input placeholder="Email" type="email" {...register("email")} />
          {formState.errors.email && (
            <p className="text-red-400 text-sm">{formState.errors.email.message}</p>
          )}
          <Input placeholder="Пароль" type="password" {...register("password")} />
          {formState.errors.password && (
            <p className="text-red-400 text-sm">{formState.errors.password.message}</p>
          )}
          <Button className="w-full" type="submit">Войти</Button>
        </form>

        <Button className="w-full mt-3" variant="glass" type="button" onClick={handleQuickLogin}>
          Быстрый вход (demo)
        </Button>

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
