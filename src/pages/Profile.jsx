// src/pages/Profile.jsx

import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Shield,
  Users,
  Crown,
  Loader2,
  Sparkles,
} from "lucide-react";

import { auth, db, storage } from "../firebase/config";
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function ProfilePage() {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    position: "",
    bio: "",
    photoURL: "",
    role: "player",
  });

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!currentUser) return;

    const fetchProfile = async () => {
      try {
        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data();

          setUserData({
            fullName: data.fullName || "",
            email: data.email || currentUser.email || "",
            phone: data.phone || "",
            city: data.city || "",
            position: data.position || "",
            bio: data.bio || "",
            photoURL: data.photoURL || "",
            role: data.role || "player",
          });
        }

        await fetchUserTeams(currentUser.uid);
      } catch (error) {
        console.error("Profil yüklənmədi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [currentUser]);

  const fetchUserTeams = async (uid) => {
    try {
      const q = query(
        collection(db, "teams"),
        where("membersUids", "array-contains", uid)
      );

      const snapshot = await getDocs(q);

      const teamList = snapshot.docs.map((docSnap) => {
        const team = docSnap.data();

        const myMemberInfo = team.members?.find(
          (member) => member.uid === uid
        );

        return {
          id: docSnap.id,
          ...team,
          myRole: myMemberInfo?.role || "player",
          joinedAt: myMemberInfo?.joinedAt || null,
        };
      });

      setTeams(teamList);
    } catch (error) {
      console.error("Komandalar yüklənmədi:", error);
    }
  };

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    if (!currentUser) return;

    setSaving(true);

    try {
      await updateDoc(doc(db, "users", currentUser.uid), {
        fullName: userData.fullName,
        phone: userData.phone,
        city: userData.city,
        position: userData.position,
        bio: userData.bio,
      });

      alert("Profil məlumatları yadda saxlanıldı!");
    } catch (error) {
      console.error("Profil yadda saxlanılmadı:", error);
      alert("Xəta baş verdi!");
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file || !currentUser) return;

    setUploading(true);

    try {
      const imageRef = ref(
        storage,
        `users/${currentUser.uid}/profile-${Date.now()}`
      );

      await uploadBytes(imageRef, file);

      const imageUrl = await getDownloadURL(imageRef);

      await updateDoc(doc(db, "users", currentUser.uid), {
        photoURL: imageUrl,
      });

      setUserData({
        ...userData,
        photoURL: imageUrl,
      });
    } catch (error) {
      console.error("Şəkil yüklənmədi:", error);
      alert("Şəkil yüklənərkən xəta baş verdi!");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <Loader2 className="animate-spin text-lime-400" size={46} />
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-black pt-24 text-white md:pt-28">
      <section className="relative px-4 py-10 sm:px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-5 py-2 text-sm font-bold text-lime-400">
              <Sparkles size={16} />
              Player hesabı
            </div>

            <h1 className="text-4xl font-black tracking-[-0.06em] sm:text-5xl md:text-6xl">
              Mənim{" "}
              <span className="bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
                Profilim
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-white/55">
              Profil məlumatlarını, komandanı və oyunçu hesabını idarə et.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-2xl">
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime-400/20 blur-[90px]" />
              <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-white/10 blur-[90px]" />

              <div className="relative flex flex-col items-center text-center">
                <div className="relative">
                  <img
                    src={
                      userData.photoURL ||
                      `https://ui-avatars.com/api/?name=${
                        userData.fullName || "User"
                      }&background=a3e635&color=000`
                    }
                    alt="Profile"
                    className="h-36 w-36 rounded-full border-4 border-lime-400 object-cover shadow-xl shadow-lime-400/20"
                  />

                  <label className="absolute bottom-2 right-2 cursor-pointer rounded-full bg-lime-400 p-3 text-black shadow-lg transition hover:scale-110">
                    {uploading ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Camera size={18} />
                    )}

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <h2 className="mt-5 text-2xl font-black tracking-[-0.04em]">
                  {userData.fullName || "İstifadəçi"}
                </h2>

                <p className="text-white/45">{userData.email}</p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime-400 px-5 py-2 font-black text-black shadow-[0_0_35px_rgba(163,230,53,0.25)]">
                  <Crown size={18} />
                  Premium Player
                </div>

                <div className="mt-8 w-full space-y-4 text-sm">
                  <InfoRow label="Rol" value={userData.role || "player"} />
                  <InfoRow label="Şəhər" value={userData.city || "Əlavə edilməyib"} />
                  <InfoRow label="Mövqe" value={userData.position || "Əlavə edilməyib"} />
                  <InfoRow label="Komanda sayı" value={teams.length} />
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-2">
              <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
                <h3 className="mb-6 text-2xl font-black tracking-[-0.04em]">
                  Profil məlumatlarını dəyiş
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                  <InputBox icon={<User />} label="Ad və Soyad" name="fullName" value={userData.fullName} onChange={handleChange} />
                  <InputBox icon={<Mail />} label="Email" name="email" value={userData.email} disabled />
                  <InputBox icon={<Phone />} label="Telefon" name="phone" value={userData.phone} onChange={handleChange} />
                  <InputBox icon={<MapPin />} label="Şəhər" name="city" value={userData.city} onChange={handleChange} />
                  <InputBox icon={<Shield />} label="Oyunçu mövqeyi" name="position" value={userData.position} onChange={handleChange} placeholder="Məsələn: Hücumçu" />

                  <div>
                    <label className="mb-2 block text-white/45">Bio</label>
                    <textarea
                      name="bio"
                      value={userData.bio}
                      onChange={handleChange}
                      placeholder="Özün haqqında qısa məlumat yaz..."
                      className="h-[112px] w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-lime-400"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 rounded-2xl bg-lime-400 px-7 py-4 font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)] disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <Save size={20} />
                    )}
                    Yadda saxla
                  </button>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black tracking-[-0.04em]">
                      Mənim komandalarım
                    </h3>
                    <p className="mt-1 text-sm text-white/45">
                      Sənə aid komandalar uid vasitəsilə göstərilir.
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400 text-black">
                    <Users />
                  </div>
                </div>

                {teams.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-white/40">
                    Hələ heç bir komandaya qoşulmamısan.
                  </div>
                ) : (
                  <div className="grid gap-5 md:grid-cols-2">
                    {teams.map((team) => (
                      <TeamCard key={team.id} team={team} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InputBox({ icon, label, name, value, onChange, disabled = false, placeholder = "" }) {
  return (
    <div>
      <label className="mb-2 block text-white/45">{label}</label>

      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 transition focus-within:border-lime-400">
        <span className="text-lime-400">{icon}</span>

        <input
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className="w-full bg-transparent text-white outline-none placeholder:text-white/30 disabled:text-white/35"
        />
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-3">
      <span className="text-white/40">{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
}

function TeamCard({ team }) {
  return (
    <div className="group rounded-[28px] border border-white/10 bg-black/40 p-6 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-lime-400/60">
      <div className="flex items-center gap-4">
        <img
          src={
            team.logoUrl ||
            `https://ui-avatars.com/api/?name=${team.name}&background=a3e635&color=000`
          }
          alt={team.name}
          className="h-16 w-16 rounded-2xl border border-white/10 object-cover"
        />

        <div>
          <h4 className="text-xl font-black tracking-[-0.04em] transition group-hover:text-lime-400">
            {team.name}
          </h4>

          <p className="text-sm text-white/45">
            Rolun: <span className="text-white">{team.myRole}</span>
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white/[0.04] p-4">
          <p className="text-xs text-white/40">Üzv sayı</p>
          <h5 className="mt-1 text-2xl font-black text-lime-400">
            {team.members?.length || 0}
          </h5>
        </div>

        <div className="rounded-2xl bg-white/[0.04] p-4">
          <p className="text-xs text-white/40">Komanda limiti</p>
          <h5 className="mt-1 text-2xl font-black text-lime-400">
            {team.size || 0}
          </h5>
        </div>
      </div>
    </div>
  );
}