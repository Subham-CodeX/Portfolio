import { ArrowLeft } from "lucide-react";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-96 flex-col items-center justify-center gap-5 text-center">

      <h1 className="gold-gradient-text font-heading text-8xl font-bold">
        404
      </h1>

      <h2 className="text-2xl font-semibold">
        Page Not Found
      </h2>

      <p className="max-w-sm text-sm leading-relaxed text-muted">
        The page you are looking for does not
        exist or may have been moved.
      </p>

      <Button
        to="/"
        icon={ArrowLeft}
      >
        Back to Home
      </Button>

    </section>
  );
}