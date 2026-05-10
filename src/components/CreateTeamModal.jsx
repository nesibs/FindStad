import { useState } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { createTeam } from "../services/teamService";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  User,
  Users,
  X,
  AtSign,
} from "lucide-react";

const COLORS = [
  "#a3e635",
  "#60a5fa",
  "#f87171",
  "#f59e0b",
  "#a78bfa",
  "#f472b6",
];

const CreateTeamModal = ({ isOpen, onClose, onSuccess }) => {
  const [user, authLoading] = useAuthState(auth);
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    captain: "",
    size: "5",
    color: "#a3e635",
    whatsapp: "",
    instagram: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const resetModal = () => {
    setStep(1);
    setError("");
    onClose();
  };

  if (authLoading) {
    return (
      <ModalShell onClose={onClose}>
        <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
          <Loader2 className="mb-4 animate-spin text-lime-400" size={34} />
          <p className="text-sm text-white/50">Yüklənir...</p>
        </div>
      </ModalShell>
    );
  }

  if (!user) {
    return (
      <ModalShell onClose={onClose}>
        <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500/10 text-red-400">
            <Shield size={36} />
          </div>

          <h2 className="text-3xl font-black tracking-[-0.05em] text-white">
            Giriş lazımdır
          </h2>

          <p className="mt-3 max-w-xs text-sm leading-6 text-white/45">
            Komanda yaratmaq üçün əvvəlcə hesabınıza daxil olmalısınız.
          </p>

          <button
            onClick={onClose}
            className="mt-7 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-black text-white/60 transition hover:border-lime-400 hover:text-lime-400"
          >
            Bağla
          </button>
        </div>
      </ModalShell>
    );
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (!form.name.trim() || !form.captain.trim()) {
      setError("Komanda adı və kapitan doldurulmalıdır.");
      return;
    }

    setError("");
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await createTeam(form, user);

      onSuccess();

      setForm({
        name: "",
        captain: "",
        size: "5",
        color: "#a3e635",
        whatsapp: "",
        instagram: "",
        phone: "",
      });

      setStep(1);
    } catch (err) {
      console.error(err);
      setError(err.message || "Xəta baş verdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalShell onClose={resetModal}>
      <div className="relative z-10">
        <div className="mb-7 flex items-start justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.25em] text-lime-400">
              <Sparkles size={14} />
              FindStad
            </div>

            <h2 className="text-4xl font-black tracking-[-0.06em] text-white">
              {step === 1 ? "Yeni komanda" : "Əlaqə məlumatları"}
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/45">
              {step === 1
                ? "Komandanın əsas məlumatlarını əlavə et."
                : "Rəqiblər səninlə bu məlumatlarla əlaqə saxlayacaq."}
            </p>
          </div>

          <button
            onClick={resetModal}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:border-lime-400 hover:text-lime-400"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-7 grid grid-cols-2 gap-3">
          <StepPill active={step >= 1} number="01" title="Komanda" />
          <StepPill active={step >= 2} number="02" title="Əlaqə" />
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <InputGroup
              label="Komanda adı"
              icon={<Users size={18} />}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="məs. Qarabağ FK"
            />

            <InputGroup
              label="Kapitan"
              icon={<User size={18} />}
              name="captain"
              value={form.captain}
              onChange={handleChange}
              placeholder="Kapitan adı"
            />

            <div>
              <label className="mb-2 block text-xs font-black uppercase tracking-[0.25em] text-white/35">
                Format
              </label>

              <select
                name="size"
                value={form.size}
                onChange={handleChange}
                className="h-14 w-full rounded-2xl border border-white/10 bg-black/50 px-4 text-sm font-bold text-white outline-none transition focus:border-lime-400"
              >
                {["5", "6", "7", "8", "9", "10", "11"].map((n) => (
                  <option key={n} value={n} className="bg-zinc-950">
                    {n}v{n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-3 block text-xs font-black uppercase tracking-[0.25em] text-white/35">
                Komanda rəngi
              </label>

              <div className="flex flex-wrap gap-3">
                {COLORS.map((color) => (
                  <button
                    type="button"
                    key={color}
                    onClick={() =>
                      setForm((prev) => ({ ...prev, color }))
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-110"
                    style={{
                      backgroundColor: color,
                      boxShadow:
                        form.color === color
                          ? `0 0 0 3px #09090b, 0 0 0 5px ${color}, 0 0 28px ${color}80`
                          : "none",
                    }}
                  >
                    {form.color === color && (
                      <Check size={17} className="text-black" strokeWidth={4} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-lime-400">
                Preview
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-3xl text-2xl font-black text-black shadow-xl"
                  style={{ backgroundColor: form.color }}
                >
                  {form.name?.charAt(0)?.toUpperCase() || "?"}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xl font-black text-white">
                    {form.name || "Komanda adı"}
                  </p>
                  <p className="mt-1 text-sm text-white/40">
                    {form.captain || "Kapitan"} · {form.size}v{form.size}
                  </p>
                </div>
              </div>
            </div>

            {error && <ErrorBox error={error} />}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={resetModal}
                className="rounded-2xl border border-white/10 bg-white/5 py-4 text-sm font-black text-white/60 transition hover:border-white/20 hover:text-white"
              >
                Ləğv et
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="group flex items-center justify-center gap-2 rounded-2xl bg-lime-400 py-4 text-sm font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)]"
              >
                Növbəti
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <InputGroup
              label="WhatsApp"
              icon={<MessageCircle size={18} />}
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              placeholder="50 123 45 67"
              prefix="+994"
            />

            <InputGroup
              label="Instagram"
              icon={<AtSign size={18} />}
              name="instagram"
              value={form.instagram}
              onChange={handleChange}
              placeholder="komanda_adi"
              prefix="@"
            />

            <InputGroup
              label="Telefon"
              icon={<Phone size={18} />}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="50 123 45 67"
              prefix="+994"
            />

            <div className="rounded-3xl border border-lime-400/20 bg-lime-400/10 p-5">
              <p className="text-sm leading-6 text-lime-100/70">
                Ən azı bir əlaqə məlumatı əlavə etməyin tövsiyə olunur ki,
                rəqib komandalar sənə rahat çata bilsin.
              </p>
            </div>

            {error && <ErrorBox error={error} />}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-4 text-sm font-black text-white/60 transition hover:border-white/20 hover:text-white"
              >
                <ArrowLeft size={18} />
                Geri
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-2xl bg-lime-400 py-4 text-sm font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Yaradılır...
                  </>
                ) : (
                  <>
                    <Check size={18} />
                    Komanda yarat
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </ModalShell>
  );
};

const ModalShell = ({ children, onClose }) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[34px] border border-white/10 bg-zinc-950 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.7)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime-400/20 blur-[95px]"></div>
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-[100px]"></div>
        {children}
      </div>
    </div>
  );
};

const StepPill = ({ active, number, title }) => {
  return (
    <div
      className={`rounded-2xl border px-4 py-3 transition ${
        active
          ? "border-lime-400/40 bg-lime-400/10 text-lime-400"
          : "border-white/10 bg-white/[0.03] text-white/30"
      }`}
    >
      <p className="text-xs font-black">{number}</p>
      <p className="mt-1 text-sm font-black">{title}</p>
    </div>
  );
};

const InputGroup = ({
  label,
  icon,
  name,
  value,
  onChange,
  placeholder,
  prefix,
}) => {
  return (
    <div>
      <label className="mb-2 block text-xs font-black uppercase tracking-[0.25em] text-white/35">
        {label}
      </label>

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-lime-400">
          {icon}
        </div>

        {prefix && (
          <span className="absolute left-12 top-1/2 -translate-y-1/2 text-sm font-bold text-white/35">
            {prefix}
          </span>
        )}

        <input
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`h-14 w-full rounded-2xl border border-white/10 bg-black/50 pr-4 text-sm font-bold text-white outline-none transition placeholder:text-white/20 focus:border-lime-400 ${
            prefix ? "pl-24" : "pl-12"
          }`}
        />
      </div>
    </div>
  );
};

const ErrorBox = ({ error }) => {
  return (
    <p className="rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm font-bold text-red-300">
      {error}
    </p>
  );
};

export default CreateTeamModal;