import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center section-padding text-center">
      <div>
        <p className="font-serif text-8xl text-sand font-light">404</p>
        <h1 className="font-serif text-2xl text-charcoal mt-4 mb-3">Page not found</h1>
        <p className="text-sm text-warmgray mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
