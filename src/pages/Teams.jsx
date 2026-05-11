import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase/config";
import CreateTeamModal from "../components/CreateTeamModal";
import {
  ArrowUpRight,
  Swords,
  Users,
  Trophy,
  Phone,
  AtSign,
  MessageCircle,
  Plus,
  X,
} from "lucide-react";
import Footer from "../components/Footer";

const normalizeAzPhone = (value = "") => {
  const digits = String(value).replace(/\D/g, "");

  if (!digits) return "";

  if (digits.startsWith("994")) return digits;
  if (digits.startsWith("0")) return `994${digits.slice(1)}`;

  return `994${digits}`;
};

const getInstagramUsername = (value = "") => {
  return String(value).replace("@", "").trim();
};

const ChallengeModal = ({ myTeam, opponent, onClose }) => {
  const [showContact, setShowContact] = useState(false);

  const whatsappNumber = normalizeAzPhone(opponent?.contact?.whatsapp);
  const phoneNumber = normalizeAzPhone(opponent?.contact?.phone);
  const instagramUsername = getInstagramUsername(opponent?.contact?.instagram);

  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}`
    : null;

  const instagramLink = instagramUsername
    ? `https://instagram.com/${instagramUsername}`
    : null;

  const phoneLink = phoneNumber ? `tel:+${phoneNumber}` : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-[32px] border border-white/10 bg-zinc-950 p-6 shadow-[0_30px_120px_rgba(0,0,0,0.65)]"
      >
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime-400/20 blur-[90px]" />

        <div className="relative z-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.35em] text-lime-400">
                FindStad
              </p>
              <h2 className="text-3xl font-black tracking-[-0.05em] text-white">
                Oyun təyin et
              </h2>
            </div>

            <button
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition hover:border-lime-400 hover:text-lime-400"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mb-8 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <TeamVsCard team={myTeam} isMine />
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-lime-400/30 bg-lime-400/10">
              <Swords className="text-lime-400" size={22} />
            </div>
            <TeamVsCard team={opponent} />
          </div>

          {!myTeam && (
            <div className="mb-4 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-center text-sm text-red-300">
              Oyun təyin etmək üçün əvvəlcə öz komandanı yaratmalısan.
            </div>
          )}

          {!showContact ? (
            <button
              onClick={() => setShowContact(true)}
              disabled={!myTeam}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-400 py-4 font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Əlaqə yarat
              <ArrowUpRight size={18} />
            </button>
          ) : (
            <div className="space-y-3">
              <p className="mb-4 text-center text-sm text-white/40">
                {opponent?.name} komandası ilə əlaqə qur
              </p>

              {whatsappLink && (
                <ContactLink
                  href={whatsappLink}
                  icon={<MessageCircle size={22} />}
                  title="WhatsApp"
                  text={`+${whatsappNumber}`}
                />
              )}

              {instagramLink && (
                <ContactLink
                  href={instagramLink}
                  icon={<AtSign size={22} />}
                  title="Instagram"
                  text={`@${instagramUsername}`}
                />
              )}

              {phoneLink && (
                <ContactLink
                  href={phoneLink}
                  icon={<Phone size={22} />}
                  title="Telefon"
                  text={`+${phoneNumber}`}
                />
              )}

              {!whatsappLink && !instagramLink && !phoneLink && (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-white/40">
                  Bu komanda əlaqə məlumatı əlavə etməyib.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TeamVsCard = ({ team, isMine }) => {
  return (
    <div
      className={`rounded-3xl border p-5 text-center ${
        isMine
          ? "border-white/10 bg-white/[0.04]"
          : "border-lime-400/20 bg-lime-400/[0.06]"
      }`}
    >
      {team ? (
        <>
          <div
            className="mx-auto mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl text-2xl font-black text-black shadow-xl"
            style={{ backgroundColor: team.color || "#a3e635" }}
          >
            {team.logoUrl ? (
              <img
                src={team.logoUrl}
                alt={team.name}
                className="h-full w-full object-cover"
              />
            ) : (
              team.name?.charAt(0).toUpperCase()
            )}
          </div>

          <p className="truncate text-sm font-black text-white">{team.name}</p>
          <p className="mt-1 text-xs text-white/40">
            {team.size}v{team.size}
          </p>
        </>
      ) : (
        <>
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/5 text-2xl text-white/20">
            ?
          </div>
          <p className="text-xs text-white/35">Komandanız yoxdur</p>
        </>
      )}
    </div>
  );
};

const ContactLink = ({ href, icon, title, text }) => {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:-translate-y-1 hover:border-lime-400/60 hover:bg-lime-400/10"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400 text-black">
        {icon}
      </div>
      <div>
        <p className="font-black text-white">{title}</p>
        <p className="text-sm text-white/40">{text}</p>
      </div>
    </a>
  );
};

const Teams = () => {
  const [user] = useAuthState(auth);
  const [teams, setTeams] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [challengeTeam, setChallengeTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTeams = async () => {
    setLoading(true);

    try {
      const snapshot = await getDocs(collection(db, "teams"));

      const data = snapshot.docs.map((docSnap) => {
        const team = docSnap.data();

        return {
          id: docSnap.id,
          name: team.name || "Adsız komanda",
          captain: team.captain || "Qeyd edilməyib",
          color: team.color || "#a3e635",
          size: Number(team.size) || 0,
          logoUrl: team.logoUrl || null,
          contact: {
            phone: team.contact?.phone || "",
            whatsapp: team.contact?.whatsapp || "",
            instagram: team.contact?.instagram || "",
          },
          members: team.members || [],
          membersUids: team.membersUids || [],
          stats: {
            gamesPlayed: team.stats?.gamesPlayed || 0,
            wins: team.stats?.wins || 0,
            losses: team.stats?.losses || 0,
            goalsScored: team.stats?.goalsScored || 0,
          },
          status: team.status || "active",
          homeStadiumId: team.homeStadiumId || null,
          createdBy: team.createdBy || null,
          createdAt: team.createdAt || null,
          updatedAt: team.updatedAt || null,
        };
      });

      setTeams(data);
    } catch (err) {
      console.error("Komandalar yüklənmədi:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const myTeam = teams.find((team) => {
    return (
      team.createdBy === user?.uid ||
      team.membersUids?.includes(user?.uid) ||
      team.members?.some((member) => member.uid === user?.uid)
    );
  });

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative px-6 pb-14 pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(163,230,53,0.18),transparent_35%),radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_30%)]" />
        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime-400/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm font-bold text-lime-400">
                <Swords size={16} />
                Komanda sistemi
              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-7xl">
                Rəqibini tap,
                <span className="block bg-gradient-to-r from-lime-300 via-white to-white bg-clip-text text-transparent">
                  oyunu başlat
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
                Komandaları kəşf et, rəqib seç və bir kliklə əlaqə qur.
              </p>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-2xl">
              <div className="grid grid-cols-3 gap-4">
                <StatBox icon={<Users size={22} />} label="Komanda" value={teams.length} />
                <StatBox
                  icon={<Trophy size={22} />}
                  label="Aktiv"
                  value={teams.filter((t) => t.status === "active").length}
                />
                <StatBox icon={<Swords size={22} />} label="Mənim" value={myTeam ? 1 : 0} />
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-400 py-4 font-black text-black transition hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(163,230,53,0.35)]"
              >
                <Plus size={20} />
                Yeni komanda yarat
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-28">
        <div className="mx-auto max-w-7xl">
          {loading && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-[310px] animate-pulse rounded-[32px] border border-white/10 bg-white/10"
                />
              ))}
            </div>
          )}

          {!loading && teams.length === 0 && (
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-14 text-center backdrop-blur-xl">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-lime-400 text-black">
                <Users size={36} />
              </div>
              <h2 className="text-4xl font-black tracking-[-0.05em]">
                Hələ komanda yoxdur
              </h2>
              <p className="mt-3 text-white/45">
                İlk komandanı sən yarat və rəqibləri dəvət et.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-8 rounded-2xl bg-lime-400 px-7 py-4 font-black text-black"
              >
                Komanda yarat
              </button>
            </div>
          )}

          {!loading && teams.length > 0 && (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {teams.map((team, index) => {
                const isMyTeam =
                  team.createdBy === user?.uid ||
                  team.membersUids?.includes(user?.uid) ||
                  team.members?.some((member) => member.uid === user?.uid);

                return (
                  <article
                    key={team.id}
                    className={`group relative overflow-hidden rounded-[32px] border bg-zinc-950 shadow-2xl transition duration-500 hover:-translate-y-3 ${
                      isMyTeam
                        ? "border-lime-400/50 shadow-[0_0_70px_rgba(163,230,53,0.12)]"
                        : "border-white/10 hover:border-lime-400/60 hover:shadow-[0_25px_80px_rgba(163,230,53,0.12)]"
                    }`}
                    style={{
                      animation: "teamFadeUp 0.7s ease forwards",
                      animationDelay: `${index * 0.08}s`,
                      opacity: 0,
                    }}
                  >
                    <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-lime-400/10 blur-[85px] transition group-hover:bg-lime-400/20" />

                    <div className="relative p-6">
                      <div className="mb-6 flex items-start justify-between">
                        <div
                          className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-3xl text-2xl font-black text-black shadow-xl"
                          style={{ backgroundColor: team.color || "#a3e635" }}
                        >
                          {team.logoUrl ? (
                            <img
                              src={team.logoUrl}
                              alt={team.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            team.name?.charAt(0).toUpperCase()
                          )}
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-black ${
                            isMyTeam
                              ? "bg-lime-400 text-black"
                              : "border border-white/10 bg-white/5 text-white/50"
                          }`}
                        >
                          {isMyTeam ? "Mənim komandam" : "Rəqib"}
                        </span>
                      </div>

                      <h2 className="truncate text-2xl font-black tracking-[-0.04em] text-white">
                        {team.name}
                      </h2>

                      <p className="mt-2 text-sm text-white/45">
                        Kapitan: {team.captain}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-3">
                        <MiniStat label="Üzv" value={team.members?.length || 0} />
                        <MiniStat label="Format" value={`${team.size}v${team.size}`} />
                        <MiniStat label="Oyun" value={team.stats?.gamesPlayed || 0} />
                      </div>

                      <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                        <span
                          className="rounded-full px-3 py-1 text-xs font-black"
                          style={{
                            backgroundColor: `${team.color || "#a3e635"}20`,
                            color: team.color || "#a3e635",
                          }}
                        >
                          {team.status === "active" ? "Aktiv" : "Deaktiv"}
                        </span>

                        <span className="text-sm font-bold text-white/40">
                          {team.stats?.wins || 0}W — {team.stats?.losses || 0}L
                        </span>
                      </div>

                      <div className="mt-4 flex gap-2 text-white/40">
                        {team.contact?.whatsapp && <MessageCircle size={17} />}
                        {team.contact?.instagram && <AtSign size={17} />}
                        {team.contact?.phone && <Phone size={17} />}
                      </div>

                      {!isMyTeam && (
                        <button
                          onClick={() => setChallengeTeam(team)}
                          className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-black transition hover:bg-lime-400"
                        >
                          Oyun təyin et
                          <ArrowUpRight size={18} />
                        </button>
                      )}
                    </div>

                    <div className="absolute bottom-0 left-0 h-[4px] w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CreateTeamModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setIsModalOpen(false);
          fetchTeams();
        }}
      />

      {challengeTeam && (
        <ChallengeModal
          myTeam={myTeam}
          opponent={challengeTeam}
          onClose={() => setChallengeTeam(null)}
        />
      )}

      <style>
        {`
          @keyframes teamFadeUp {
            from {
              opacity: 0;
              transform: translateY(35px) scale(0.96);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>
      <Footer />
    </main>
  );
};

const StatBox = ({ icon, label, value }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/40 p-4">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-400 text-black">
        {icon}
      </div>
      <p className="text-xs text-white/40">{label}</p>
      <h3 className="mt-1 text-3xl font-black">{value}</h3>
    </div>
  );
};

const MiniStat = ({ label, value }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <p className="text-xs text-white/35">{label}</p>
      <p className="mt-1 text-sm font-black text-white">{value}</p>
    </div>
  );
};

export default Teams;