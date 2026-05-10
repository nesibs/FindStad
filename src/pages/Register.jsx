import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import { auth, db } from "../firebase/config";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      await updateProfile(userCredential.user, {
        displayName: form.fullName,
      });

      await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        fullName: form.fullName,
        email: form.email,
        role: "player",
        createdAt: serverTimestamp(),
      });

      navigate("/");
    } catch (err) {
      setError("Qeydiyyat zamanı xəta baş verdi.");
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

      <div className="relative z-10 w-full max-w-[430px] rounded-2xl border border-white/10 bg-black/50 px-8 py-9 shadow-2xl backdrop-blur-[2px] sm:px-10">
        <div className="mb-7 text-center">
          <h1 className="text-[28px] font-bold tracking-wide text-white">
            Hesab yarat
          </h1>
          <p className="mt-2 text-sm text-white/65">
            Stadion rezerv etmək üçün qeydiyyatdan keç
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="mb-2 block text-[12px] font-semibold text-white">
              Ad, Soyad
            </label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
              className="h-[43px] w-full rounded-lg border border-white/90 bg-black/15 px-4 text-sm text-white outline-none transition focus:border-lime-400 focus:bg-black/25"
            />
          </div>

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
              className="h-[43px] w-full rounded-lg border border-white/90 bg-black/15 px-4 text-sm text-white outline-none transition focus:border-lime-400 focus:bg-black/25"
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
              minLength={6}
              className="h-[43px] w-full rounded-lg border border-white/90 bg-black/15 px-4 text-sm text-white outline-none transition focus:border-lime-400 focus:bg-black/25"
            />
          </div>

          <div className="flex items-center justify-center gap-3 py-2 text-sm font-bold text-white/90">
            <span className="h-px w-14 bg-white/50"></span>
            və ya
            <span className="h-px w-14 bg-white/50"></span>
          </div>

          <div className="flex justify-center gap-6">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-2xl font-bold text-white transition hover:scale-105"
            >
              f
            </button>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold transition hover:scale-105"
            >
              <span className="text-blue-500">G</span>
            </button>
          </div>

          <button
            disabled={loading}
            className="mt-2 h-[43px] w-full rounded-lg bg-lime-500 font-bold text-white shadow-lg shadow-lime-500/20 transition hover:bg-lime-600 disabled:opacity-60"
          >
            {loading ? "Yaradılır..." : "Qeydiyyatdan keç"}
          </button>
        </form>

        <p className="mt-7 text-center text-[15px] font-semibold text-white">
          Hesabın var?{" "}
          <Link to="/login" className="text-lime-400 hover:text-lime-300">
            Giriş et
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;