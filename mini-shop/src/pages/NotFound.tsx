import { Link } from "react-router";

export default function NotFound() {
    return (
        <div className="mt-20 flex flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
            <p className="mt-2">The page you are looking for does not exist.</p>
            <Link to={'/'} className="bg-blue-500 text-white rounded-md px-4 py-2 cursor-pointer">
                Go Back to Shop
            </Link>
        </div>
    );
};