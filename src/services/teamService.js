import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export const createTeam = async (team, currentUser) => {
  if (!currentUser?.uid) {
    throw new Error("İstifadəçi tapılmadı");
  }

  if (!team?.name?.trim()) {
    throw new Error("Komanda adı boş ola bilməz");
  }

  const now = new Date().toISOString();

  const newTeam = {
    name: team.name.trim(),
    captain: team.captain?.trim() || currentUser.displayName || "Captain",
    color: team.color || "#a3e635",
    size: Number(team.size) || 0,
    logoUrl: team.logoUrl || null,

    contact: {
      phone: team.phone?.trim() || "",
      whatsapp: team.whatsapp?.trim() || "",
      instagram: team.instagram?.trim() || "",
    },

    membersUids: [currentUser.uid],

    members: [
      {
        uid: currentUser.uid,
        name: currentUser.displayName || team.captain || "Captain",
        role: "captain",
        joinedAt: now,
      },
    ],

    stats: {
      gamesPlayed: 0,
      wins: 0,
      losses: 0,
      goalsScored: 0,
    },

    status: "active",
    homeStadiumId: null,
    createdBy: currentUser.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, "teams"), newTeam);
  return docRef.id;
};