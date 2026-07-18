import { api } from "../lib/api";

export async function quickDemoAuth(): Promise<{ user: any; token: string }> {
  try {
    const { data } = await api.post("/auth/login", {
      email: "demo@angeeegram.dev",
      password: "demo123",
    });
    return data;
  } catch {
    const id = Math.random().toString(36).slice(2, 8);
    const email = `demo+${id}@angeeegram.dev`;
    const username = `demo_${id}`;
    const password = "demo123";

    try {
      await api.post("/auth/register", {
        username,
        email,
        password,
        name: "Demo User",
      });
    } catch {
      const id2 = Math.random().toString(36).slice(2, 8);
      await api.post("/auth/register", {
        username: `demo_${id2}`,
        email: `demo+${id2}@angeeegram.dev`,
        password,
        name: "Demo User",
      });
      return (
        await api.post("/auth/login", {
          email: `demo+${id2}@angeeegram.dev`,
          password,
        })
      ).data;
    }

    const { data } = await api.post("/auth/login", { email, password });
    return data;
  }
}
