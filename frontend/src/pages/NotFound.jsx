import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container-page py-32 text-center">
    <h1 className="font-display text-5xl mb-4">404</h1>
    <p className="text-ink/60 mb-8">We couldn't find that page.</p>
    <Link to="/" className="btn-primary">Back to Home</Link>
  </div>
);

export default NotFound;
