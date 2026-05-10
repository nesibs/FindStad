import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase/config";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError("Email və ya şifrə yanlışdır.");
      console.log(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-no-repeat px-4"
      style={{
        backgroundImage: "url('/images/login-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/35"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/40"></div>

      <div className="relative z-10 w-full max-w-[430px] rounded-2xl border border-white/10 bg-black/50 px-8 py-10 shadow-2xl backdrop-blur-[2px] sm:px-10">
        <div className="mb-8 text-center">
          <h1 className="text-[28px] font-bold tracking-wide text-white">
            Xoş Gəlmisiniz!
          </h1>
          <p className="mt-2 text-sm text-white/65">
            Stadion rezerv etmək üçün hesabınıza daxil olun
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-[12px] font-semibold text-white">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="h-[43px] w-full rounded-lg border border-white/90 bg-black/15 px-4 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-lime-400 focus:bg-black/25"
            />
          </div>

          <div>
            <label className="mb-2 block text-[12px] font-semibold text-white">
              Şifrə
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="h-[43px] w-full rounded-lg border border-white/90 bg-black/15 px-4 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-lime-400 focus:bg-black/25"
            />

            <button
              type="button"
              className="mt-2 text-[11px] text-white/75 transition hover:text-lime-400"
            >
              Şifrənizi unutmusunuz?
            </button>
          </div>

          <button
            disabled={loading}
            className="h-[43px] w-full rounded-lg bg-lime-500 font-bold text-white shadow-lg shadow-lime-500/20 transition hover:bg-lime-600 disabled:opacity-60"
          >
            {loading ? "Daxil olunur..." : "Giriş et"}
          </button>
        </form>

        <p className="mt-8 text-center text-[15px] font-semibold text-white">
          Hesabın yoxdur?{" "}
          <Link to="/register" className="text-lime-400 hover:text-lime-300">
            Qeydiyyatdan keç
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;