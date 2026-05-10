import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";

export const createTeam = async (team, currentUser) => {
  const now = new Date().toISOString(); // serverTimestamp() əvəzinə

  const docRef = await addDoc(collection(db, "teams"), {
    name: team.name,
    captain: team.captain,
    color: team.color || "#a3e635",
    size: Number(team.size),
    logoUrl: null,

    members: [
      {
        uid: currentUser.uid,
        name: currentUser.displayName || team.captain,
        role: "captain",
        joinedAt: now, // ✅ array içində ISO string işləyir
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
    createdAt: serverTimestamp(), // ✅ document səviyyəsində işləyir
    updatedAt: serverTimestamp(), // ✅ document səviyyəsində işləyir
  });

  return docRef.id;
};