import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-slate-100">
      <div className="text-center space-y-4">
        <h1 className="text-8xl font-extrabold tracking-tight text-sky-400">
          404
        </h1>

        <p className="text-lg text-slate-300">
          صفحه‌ای که دنبالش بودی پیدا نشد
        </p>

        <Link
          to="/"
          className="inline-block mt-4 rounded-lg bg-sky-400 px-6 py-2 text-slate-900 font-semibold hover:bg-sky-300 transition"
        >
          برگشت به خانه
        </Link>
      </div>
    </div>
  );
}
