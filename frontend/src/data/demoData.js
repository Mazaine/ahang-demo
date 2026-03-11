export const demoUser = {
  id: 1,
  nickname: "Ági, 34",
  planned_vote_time: "Vasárnap 10:30",
  pledge_completed: true,
  created_at: "2026-03-11T08:30:00.000Z"
};

export const demoContacts = [
  {
    id: 1,
    user_id: 1,
    first_name: "Nóri",
    relation_type: "barát",
    status: "emlékeztetve",
    created_at: "2026-03-11T09:00:00.000Z"
  },
  {
    id: 2,
    user_id: 1,
    first_name: "Gábor",
    relation_type: "testvér",
    status: "ígérte",
    created_at: "2026-03-11T09:10:00.000Z"
  },
  {
    id: 3,
    user_id: 1,
    first_name: "Kata",
    relation_type: "munkatárs",
    status: "tervezett",
    created_at: "2026-03-11T09:20:00.000Z"
  }
];

export const demoMessageTemplates = [
  {
    id: 1,
    title: "Baráti emlékeztető",
    channel: "Messenger",
    text: "Szia! Én vasárnap 10:30-kor megyek szavazni. Te mikor tudsz elindulni?"
  },
  {
    id: 2,
    title: "Családi üzenet",
    channel: "SMS",
    text: "Szia! Már beírtam a naptáramba a szavazást. Kérlek te is tervezz vele, és szólj még három embernek."
  },
  {
    id: 3,
    title: "Gyors mozgósító",
    channel: "Viber",
    text: "Egy gyors emlékeztető: most hétvégén szavazás. Én már vállaltam, remélem te is jössz."
  }
];
