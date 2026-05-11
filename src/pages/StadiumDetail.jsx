import { useEffect, useMemo, useState } from "react";
import {
  Link,
  useParams,
  Navigate,
  useLocation,
} from "react-router-dom";

import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";

import {
  ArrowLeft,
  CalendarDays,
  CheckCircle,
  Clock, 
  MapPin,  
} from "lucide-react";

import { db } from "../firebase/config";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";

const sportNames = {
  football: "Futbol",
  tennis: "Tennis",
  volleyball: "Voleybol",
  basketball: "Basketbol",
};

function getNext30Days() {
  const days = [];

  for (let i = 0; i < 30; i++) {
    const date = new Date();

    date.setDate(date.getDate() + i);

    days.push({
      value: date.toISOString().split("T")[0],
      day: date.toLocaleDateString("az-AZ", {
        day: "2-digit",
      }),
      month: date.toLocaleDateString("az-AZ", {
        month: "short",
      }),
      weekday: date.toLocaleDateString("az-AZ", {
        weekday: "short",
      }),
    });
  }

  return days;
}

export default function StadiumDetail() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const { id } = useParams();

  // LOGIN YOXDURSA LOGIN PAGE-E ATSIN
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const [stadium, setStadium] = useState(null);
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedHour, setSelectedHour] = useState(null);

  const [bookedHours, setBookedHours] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const [paymentType, setPaymentType] = useState("cash");

  const [success, setSuccess] = useState(false);

  const days = useMemo(() => getNext30Days(), []);

  useEffect(() => {
    const getStadium = async () => {
      try {
        const ref = doc(db, "stadiums", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setStadium({
            id: snap.id,
            ...snap.data(),
          });
        }
      } catch (error) {
        console.error("Stadion gətirilə bilmədi:", error);
      } finally {
        setLoading(false);
      }
    };

    getStadium();
  }, [id]);

  useEffect(() => {
    if (!selectedDate) return;

    const getBookedHours = async () => {
      try {
        const q = query(
          collection(db, "bookings"),
          where("stadiumId", "==", id),
          where("date", "==", selectedDate)
        );

        const snapshot = await getDocs(q);

        setBookedHours(
          snapshot.docs.map((doc) => doc.data().startHour)
        );
      } catch (error) {
        console.error("Booked saatlar gətirilmədi:", error);
      }
    };

    getBookedHours();
  }, [selectedDate, id]);

  const hours = useMemo(() => {
    if (!stadium) return [];

    const result = [];

    for (
      let hour = stadium.openHour;
      hour < stadium.closeHour;
      hour++
    ) {
      result.push(hour);
    }

    return result;
  }, [stadium]);

  const handleBooking = async () => {
    if (
      !selectedDate ||
      !selectedHour ||
      !customerName ||
      !customerPhone
    ) {
      alert("Zəhmət olmasa bütün xanaları doldur.");
      return;
    }

    try {
      await addDoc(collection(db, "bookings"), {
        stadiumId: stadium.id,
        stadiumName: stadium.name,
        stadiumType: stadium.type,

        date: selectedDate,

        startHour: selectedHour,
        endHour: selectedHour + 1,

        totalPrice: stadium.pricePerHour,

        customerName,
        customerPhone,

        paymentType,

        status: "pending",

        userId: currentUser.uid,
        userEmail: currentUser.email || "",

        createdAt: serverTimestamp(),
      });

      setSuccess(true);
    } catch (error) {
      console.error("Rezervasiya xətası:", error);
      alert("Rezervasiya zamanı xəta baş verdi.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        Yüklənir...
      </div>
    );
  }

  if (!stadium) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        Stadion tapılmadı.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black pt-24 text-white md:pt-28">
      <section className="relative overflow-hidden px-4 py-8 sm:px-6 sm:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.18),transparent_35%)]" />

        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-lime-400/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <Link
            to="/stadiums"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70 backdrop-blur-xl transition hover:border-lime-400 hover:text-lime-400"
          >
            <ArrowLeft size={18} />
            Stadionlara qayıt
          </Link>

          <div className="grid gap-8 xl:grid-cols-[1fr_520px]">
            {/* LEFT */}
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur-2xl">
              <div className="relative h-[320px] overflow-hidden sm:h-[430px]">
                <img
                  src={stadium.imageUrl}
                  alt={stadium.name}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
                  <span className="mb-4 inline-flex rounded-full bg-lime-400 px-4 py-2 text-xs font-black uppercase tracking-wider text-black">
                    {sportNames[stadium.type] || stadium.type}
                  </span>

                  <h1 className="text-3xl font-black tracking-[-0.06em] sm:text-5xl">
                    {stadium.name}
                  </h1>

                  <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/70 sm:text-base">
                    <p className="flex items-center gap-2">
                      <MapPin
                        size={18}
                        className="text-lime-400"
                      />
                      {stadium.city}, {stadium.address}
                    </p>

                    <p className="flex items-center gap-2">
                      <Clock
                        size={18}
                        className="text-lime-400"
                      />
                      {stadium.openHour}:00 -{" "}
                      {stadium.closeHour}:00
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-8">
                <div className="grid gap-5 md:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-black/40 p-5">
                    <p className="text-sm text-white/40">
                      Saatlıq qiymət
                    </p>

                    <h3 className="mt-2 text-3xl font-black text-lime-400">
                      {stadium.pricePerHour} AZN
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-black/40 p-5">
                    <p className="text-sm text-white/40">
                      İdman növü
                    </p>

                    <h3 className="mt-2 text-2xl font-black">
                      {sportNames[stadium.type]}
                    </h3>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-black/40 p-5">
                    <p className="text-sm text-white/40">Status</p>

                    <h3 className="mt-2 text-2xl font-black text-lime-400">
                      Aktiv
                    </h3>
                  </div>
                </div>

                <div className="mt-8">
                  <h2 className="text-2xl font-black">
                    Stadion haqqında
                  </h2>

                  <p className="mt-4 leading-8 text-white/60">
                    {stadium.description}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-5 shadow-2xl backdrop-blur-2xl sm:p-6">
              {success ? (
                <div className="flex min-h-[560px] flex-col items-center justify-center text-center">
                  <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-lime-400 text-black">
                    <CheckCircle size={48} />
                  </div>

                  <h2 className="text-4xl font-black">
                    Rezervasiya göndərildi
                  </h2>

                  <p className="mt-4 max-w-sm text-white/50">
                    Rezervasiya müraciətiniz qeydə alındı.
                  </p>

                  <Link
                    to="/stadiums"
                    className="mt-8 rounded-2xl bg-lime-400 px-6 py-4 font-black text-black"
                  >
                    Digər meydançalara bax
                  </Link>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-lime-400">
                      3 mərhələli rezervasiya
                    </p>

                    <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                      Vaxtını seç
                    </h2>
                  </div>

                  {/* steps */}
                  <div className="mb-8 flex gap-3">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className={`h-2 flex-1 rounded-full ${
                          step >= item
                            ? "bg-lime-400"
                            : "bg-white/10"
                        }`}
                      />
                    ))}
                  </div>

                  {/* STEP 1 */}
                  {step === 1 && (
                    <div>
                      <div className="mb-4 flex items-center gap-2">
                        <CalendarDays
                          size={20}
                          className="text-lime-400"
                        />

                        <h3 className="text-xl font-black">
                          1. Gün seç
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {days.map((day) => (
                          <button
                            key={day.value}
                            onClick={() => {
                              setSelectedDate(day.value);
                              setSelectedHour(null);
                            }}
                            className={`rounded-2xl border p-4 text-left transition hover:-translate-y-1 ${
                              selectedDate === day.value
                                ? "border-lime-400 bg-lime-400 text-black"
                                : "border-white/10 bg-black/40 text-white hover:border-lime-400"
                            }`}
                          >
                            <p className="text-xs font-bold uppercase opacity-70">
                              {day.weekday}
                            </p>

                            <p className="mt-1 text-2xl font-black">
                              {day.day}
                            </p>

                            <p className="text-xs font-bold uppercase opacity-70">
                              {day.month}
                            </p>
                          </button>
                        ))}
                      </div>

                      <button
                        disabled={!selectedDate}
                        onClick={() => setStep(2)}
                        className="mt-6 w-full rounded-2xl bg-lime-400 py-5 text-lg font-black text-black transition hover:scale-[1.02] disabled:bg-white/10 disabled:text-white/30"
                      >
                        Növbəti
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}