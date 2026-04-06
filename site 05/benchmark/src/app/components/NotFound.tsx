import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-[#c0ff6b] text-9xl font-bold mb-8">404</div>
        <h1 className="text-4xl md:text-5xl font-bold text-[#d5d5d5] mb-6">
          Page Not Found
        </h1>
        <p className="text-xl text-[#d5d5d5] mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-[#c0ff6b] text-black px-8 py-4 rounded-lg hover:bg-[#a8e055] transition-colors"
          >
            <Home size={20} />
            Go to Homepage
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 border-2 border-[#c0ff6b] text-[#c0ff6b] px-8 py-4 rounded-lg hover:bg-[#c0ff6b] hover:text-black transition-colors"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
