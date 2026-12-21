import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:slug", "routes/project.tsx"),
  route("resume", "routes/resume.tsx"),
  route("r/:id", "routes/short-link.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
