// src/router.tsx
import {
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from "@tanstack/react-router";
import { Navbar } from "./widgets/Navbar";
import { useAuthStore } from "./store/auth";
import FeedPage from "./pages/Feed";
import ProfilePage from "./pages/Profile";
import PostPage from "./pages/Post";
import SearchPage from "./pages/Search";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";

type Ctx = { requireAuth: () => void };

const RootRoute = createRootRouteWithContext<Ctx>()({
  component: () => (
    <div className="min-h-screen bg-ink text-white">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Outlet />
      </div>
    </div>
  ),
});

const IndexRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/",
  beforeLoad: ({ context }) => context.requireAuth(),
  component: FeedPage,
});

const ProfileRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/u/$username",
  beforeLoad: ({ context }) => context.requireAuth(),
  component: ProfilePage,
});

const PostRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/post/$postId",
  beforeLoad: ({ context }) => context.requireAuth(),
  component: PostPage,
});

const SearchRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/search",
  beforeLoad: ({ context }) => context.requireAuth(),
  component: SearchPage,
});

const LoginRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/auth/login",
  component: LoginPage,
});

const RegisterRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/auth/register",
  component: RegisterPage,
});

const routeTree = RootRoute.addChildren([
  IndexRoute,
  ProfileRoute,
  PostRoute,
  SearchRoute,
  LoginRoute,
  RegisterRoute,
]);

export const router = createRouter({
  routeTree,
  context: {
    requireAuth: () => {
      const { isAuthed } = useAuthStore.getState();
      if (!isAuthed) throw redirect({ to: "/auth/login" });
    },
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
