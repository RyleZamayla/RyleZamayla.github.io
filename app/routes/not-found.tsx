import { Link } from "react-router";

export function meta() {
  return [{ title: "Page not found" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  return (
    <div className="wrap page-pad not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lede">There&rsquo;s nothing at this address. It may have moved, or the link has a typo.</p>
      <p className="actions">
        <Link viewTransition className="btn" to="/projects">
          See all projects
        </Link>
        <Link viewTransition className="btn btn--quiet" to="/">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
