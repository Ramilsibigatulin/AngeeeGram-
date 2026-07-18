import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { Navbar } from "./widgets/Navbar";
import FeedPage from "./pages/Feed";
import ProfilePage from "./pages/Profile";
import PostPage from "./pages/Post";
import SearchPage from "./pages/Search";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";
import Protected from "./layouts/Protected";

const RootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen text-white">
      <Navbar />
      <div className="container mx-auto px-4 py-6">
        <Outlet />
      </div>
    </div>
  ),
});

const ProtectedRoute = createRoute({
  getParentRoute: () => RootRoute,
  id: "protected",
  component: () => (
    <Protected>
      <Outlet />
    </Protected>
  ),
});

const IndexRoute   = createRoute({ getParentRoute: () => ProtectedRoute, path: "/",               component: FeedPage });
const ProfileRoute = createRoute({ getParentRoute: () => ProtectedRoute, path: "/u/$username",    component: ProfilePage });
const PostRoute    = createRoute({ getParentRoute: () => ProtectedRoute, path: "/post/$postId",   component: PostPage });
const SearchRoute  = createRoute({ getParentRoute: () => ProtectedRoute, path: "/search",         component: SearchPage });

const LoginRoute    = createRoute({ getParentRoute: () => RootRoute, path: "/auth/login",    component: LoginPage });
const RegisterRoute = createRoute({ getParentRoute: () => RootRoute, path: "/auth/register", component: RegisterPage });

const routeTree = RootRoute.addChildren([
  ProtectedRoute.addChildren([IndexRoute, ProfileRoute, PostRoute, SearchRoute]),
  LoginRoute,
  RegisterRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
