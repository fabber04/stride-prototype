// Hardcoded sample catalogue from the fabber04 fork: clubs, mentors and lessons. It lives in the app,
// not in Firestore. remote.js merges it into every snapshot; real rows from the server win.
// Bios and counts are sample copy.
export const demoClubs = [
  {
    "id": "football",
    "mentorId": "farai",
    "name": "Football Academy",
    "type": "Sport",
    "day": 6,
    "time": "9:00 am",
    "when": "Saturdays, 9:00 am",
    "short": "Sat, 9:00 am",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Farai M.",
    "session": "Training session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Weekly training with a checked coach. Your guardian approves before you join, and sees every session the coach confirms.",
    "cost": {
      "price": "Free to join",
      "note": "Boots and kit covered by the Stride youth fund"
    },
    "spots": null
  },
  {
    "id": "coders",
    "mentorId": "fabulous",
    "name": "Junior Coders",
    "type": "Tech",
    "day": 3,
    "time": "4:30 pm",
    "when": "Wednesdays, 4:30 pm",
    "short": "Wed, 4:30 pm",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "lead": "Mentor · Fabulous L.",
    "session": "Coding session",
    "confirmer": "Mentor",
    "note": "Led by checked student mentors.",
    "about": "Build small apps and games with student mentors who have passed ID and safeguarding checks.",
    "cost": {
      "price": "Free to join",
      "note": "Laptops provided at every session"
    },
    "spots": 4
  },
  {
    "id": "robotics",
    "mentorId": "ruvimbo",
    "name": "Robotics & AI",
    "type": "STEM",
    "day": 5,
    "time": "4:00 pm",
    "when": "Fridays, 4:00 pm",
    "short": "Fri, 4:00 pm",
    "ages": "Ages 12 to 16",
    "range": "12–16",
    "lead": "Mentor · Ruvimbo K.",
    "session": "Build session",
    "confirmer": "Mentor",
    "note": "Hands-on projects and real AI ideas.",
    "about": "Hands-on robot builds and simple AI projects in small groups, led by checked mentors.",
    "cost": {
      "price": "Free to join",
      "note": "Robot kits covered by a local sponsor"
    },
    "spots": 2
  },
  {
    "id": "vocational",
    "mentorId": "blessing",
    "name": "Vocational Training",
    "type": "Career",
    "day": 6,
    "time": "10:00 am",
    "when": "Saturdays, 10:00 am",
    "short": "Sat, 10:00 am",
    "ages": "Ages 13 to 17",
    "range": "13–17",
    "lead": "Trainer · Blessing T.",
    "session": "Workshop",
    "confirmer": "Trainer",
    "note": "Practical skills for future work readiness.",
    "about": "Practical skills like basic carpentry, tailoring and repairs, taught by checked trainers.",
    "cost": {
      "price": "Free to join",
      "note": "Tools and materials covered by a local sponsor"
    },
    "spots": 1
  },
  {
    "id": "chess",
    "mentorId": "simba",
    "name": "Chess and Debate Club",
    "shortName": "Chess and Debate",
    "type": "Study",
    "day": 2,
    "time": "4:00 pm",
    "when": "Tuesdays, 4:00 pm",
    "short": "Tue, 4:00 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Simba D.",
    "session": "Club session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Chess games and friendly debates that build focus and confidence. Coaches confirm every session.",
    "cost": {
      "price": "Free to join",
      "note": "Boards and clocks provided"
    },
    "spots": null
  },
  {
    "id": "choir",
    "mentorId": "nyasha",
    "name": "Community Choir",
    "type": "Arts",
    "day": 4,
    "time": "4:30 pm",
    "when": "Thursdays, 4:30 pm",
    "short": "Thu, 4:30 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Leader · Nyasha P.",
    "session": "Rehearsal",
    "confirmer": "Leader",
    "note": "Leaders confirm attendance.",
    "about": "Weekly rehearsals and local performances with a checked choir leader.",
    "cost": {
      "price": "Free to join",
      "note": "Transport to performances covered"
    },
    "spots": null
  },
  {
    "id": "netball",
    "mentorId": "chipo",
    "name": "Netball Club",
    "type": "Sport",
    "day": 1,
    "time": "4:00 pm",
    "when": "Mondays, 4:00 pm",
    "short": "Mon, 4:00 pm",
    "ages": "Ages 12 to 17",
    "range": "12–17",
    "lead": "Coach · Chipo G.",
    "session": "Training session",
    "confirmer": "Coach",
    "note": "Coaches confirm attendance.",
    "about": "Weekly netball training and friendly matches with a checked coach.",
    "cost": {
      "price": "$2 a term",
      "note": "Waived for any family who asks"
    },
    "spots": null
  }
];

export const demoMentors = [
  {
    "id": "fabulous",
    "name": "Fabulous Lashid",
    "short": "Fabulous L.",
    "first": "Fabulous",
    "initials": "FL",
    "photo": "mentors/fabulous.jpg",
    "avatar": "mentors/fabulous-face.jpg",
    "role": "Mentor at Junior Coders",
    "badge": "Stride Verified Mentor",
    "since": "Mentoring with Stride since 2025",
    "stats": [
      {
        "value": "4",
        "label": "checks passed"
      },
      {
        "value": "40+",
        "label": "sessions led"
      },
      {
        "value": "25",
        "label": "teens mentored"
      }
    ],
    "bio": "Fabulous leads Junior Coders every Wednesday, where 13 to 17 year olds build their first apps and games in small groups. He believes every young person can make something real with a laptop and a little patience, and he keeps sessions practical, friendly and on time.",
    "parentNote": "I treat every session the way I would want my own family treated: on time, in a safe space, and with a short update for parents on what we built.",
    "teaches": [
      "Python basics",
      "Building small games",
      "Problem solving",
      "Confidence to present"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "Approved by the Junior Coders club",
      "References checked"
    ],
    "listed": true
  },
  {
    "id": "charlene",
    "name": "Charlene Mtetwa",
    "short": "Charlene M.",
    "first": "Charlene",
    "initials": "CM",
    "photo": "mentors/charlene.jpg",
    "avatar": "mentors/charlene-face.jpg",
    "role": "Secretary General at Enactus NUST",
    "badge": "Stride Verified Mentor",
    "since": "Harare, Zimbabwe",
    "stats": [
      {
        "value": "NUST",
        "label": "studies at"
      },
      {
        "value": "Enactus",
        "label": "chapter"
      },
      {
        "value": "Harare",
        "label": "based in"
      }
    ],
    "bio": "Charlene is Secretary General of Enactus NUST, the student entrepreneurship chapter at the National University of Science and Technology in Harare. She works with students on community projects and new ventures, and on Stride she mentors teens who want to try entrepreneurship and technology.",
    "parentNote": "I keep sessions practical and on time, and guardians can see what we worked on.",
    "teaches": [
      "Entrepreneurship",
      "Community projects",
      "Presenting an idea",
      "Teamwork"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "Approved by Enactus NUST",
      "References checked"
    ],
    "listed": true
  },
  {
    "id": "eric",
    "name": "Eric Khumalo",
    "short": "Eric K.",
    "first": "Eric",
    "initials": "EK",
    "photo": "mentors/eric.jpg",
    "avatar": "mentors/eric-face.jpg",
    "role": "Data science, education and software engineering",
    "badge": "Stride Verified Mentor",
    "since": "Berkeley, California",
    "stats": [
      {
        "value": "EIT",
        "label": "works at"
      },
      {
        "value": "Berkeley",
        "label": "based in"
      },
      {
        "value": "Data",
        "label": "science"
      }
    ],
    "bio": "Eric works across data science, education and software engineering. He is with the Ellison Institute of Technology in Oxford, and studied at the University of California, Berkeley. On Stride he mentors teens who want to try data and software, and he keeps sessions practical and easy to follow.",
    "parentNote": "I keep sessions practical and on time, and guardians can see what we worked on.",
    "teaches": [
      "Data science",
      "Software engineering",
      "Learning how to learn",
      "Problem solving"
    ],
    "checks": [
      "ID verified",
      "Safeguarding training complete",
      "References checked",
      "Approved for Stride mentoring"
    ],
    "listed": true
  },
  {
    "id": "farai",
    "name": "Farai Mapfumo",
    "short": "Farai M.",
    "first": "Farai",
    "initials": "FM",
    "photo": null,
    "avatar": null,
    "role": "Coach at Football Academy",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Farai leads Football Academy every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Football Academy"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "ruvimbo",
    "name": "Ruvimbo Kanengoni",
    "short": "Ruvimbo K.",
    "first": "Ruvimbo",
    "initials": "RK",
    "photo": null,
    "avatar": null,
    "role": "Mentor at Robotics & AI",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Ruvimbo leads Robotics & AI every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Robotics & AI"
    ],
    "checks": [
      "Mentor ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "blessing",
    "name": "Blessing Tendai",
    "short": "Blessing T.",
    "first": "Blessing",
    "initials": "BT",
    "photo": null,
    "avatar": null,
    "role": "Trainer at Vocational Training",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Blessing leads Vocational Training every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Vocational Training"
    ],
    "checks": [
      "Trainer ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "simba",
    "name": "Simba Dube",
    "short": "Simba D.",
    "first": "Simba",
    "initials": "SD",
    "photo": null,
    "avatar": null,
    "role": "Coach at Chess and Debate Club",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Simba leads Chess and Debate Club every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Chess and Debate Club"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "nyasha",
    "name": "Nyasha Phiri",
    "short": "Nyasha P.",
    "first": "Nyasha",
    "initials": "NP",
    "photo": null,
    "avatar": null,
    "role": "Leader at Community Choir",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Nyasha leads Community Choir every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Community Choir"
    ],
    "checks": [
      "Leader ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  },
  {
    "id": "chipo",
    "name": "Chipo Gumbo",
    "short": "Chipo G.",
    "first": "Chipo",
    "initials": "CG",
    "photo": null,
    "avatar": null,
    "role": "Coach at Netball Club",
    "badge": "Stride Verified Leader",
    "since": "Leading a club on Stride",
    "stats": [
      {
        "value": "3",
        "label": "checks passed"
      },
      {
        "value": "1",
        "label": "club led"
      },
      {
        "value": "Weekly",
        "label": "sessions"
      }
    ],
    "bio": "Chipo leads Netball Club every week and confirms each session on Stride.",
    "parentNote": "I confirm every session on Stride, so you always know your teen was there.",
    "teaches": [
      "Netball Club"
    ],
    "checks": [
      "Coach ID checked",
      "Safeguarding training complete",
      "Venue and first aid checked"
    ],
    "listed": true
  }
];

export const demoLessons = [
  {
    "id": "python",
    "mentorId": "fabulous",
    "type": "Tech",
    "club": "coders",
    "title": "Build a quiz in 20 lines of Python",
    "minutes": 6,
    "size": "14 MB",
    "by": "Fabulous L.",
    "from": "from your mentor Fabulous L.",
    "badge": "Builder",
    "confirmer": "mentor",
    "watched": 0,
    "task": "Write a 5 question quiz and show it at Junior Coders.",
    "steps": [
      "Watch the lesson to the end",
      "Write five questions with answers",
      "Run it for a friend at Junior Coders"
    ],
    "image": "lessons/python.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "chess",
    "mentorId": "simba",
    "type": "Study",
    "club": "chess",
    "title": "Three opening traps to know",
    "minutes": 8,
    "size": "22 MB",
    "by": "Simba D.",
    "from": "from your Chess and Debate coach",
    "badge": "Strategist",
    "confirmer": "coach",
    "watched": 3,
    "task": "Play each trap once against a friend and note what happened.",
    "steps": [
      "Set up each trap on a board",
      "Play each one against a friend",
      "Write one line on what happened"
    ],
    "image": "lessons/chess.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "voice",
    "mentorId": "nyasha",
    "type": "Arts",
    "club": "choir",
    "title": "Warm up your voice in 60 seconds",
    "minutes": 5,
    "size": "9 MB",
    "by": "Nyasha P.",
    "from": "from your choir leader",
    "badge": "Steady Voice",
    "confirmer": "leader",
    "watched": 0,
    "task": "Do the warm up before each rehearsal this week.",
    "steps": [
      "Learn the four warm up sounds",
      "Do it before Thursday rehearsal",
      "Do it before the next one too"
    ],
    "image": "lessons/voice.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "linebot",
    "mentorId": "ruvimbo",
    "type": "STEM",
    "club": "robotics",
    "title": "Make a robot follow a line",
    "minutes": 9,
    "size": "24 MB",
    "by": "Ruvimbo K.",
    "from": "from your Robotics mentor",
    "badge": "Maker",
    "confirmer": "mentor",
    "watched": 0,
    "task": "Sketch how the two sensors steer the robot and bring it to Robotics & AI.",
    "steps": [
      "Watch how the sensors see the line",
      "Sketch the left and right turns",
      "Explain it to your group on Friday"
    ],
    "image": "lessons/linebot.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "stool",
    "mentorId": "blessing",
    "type": "Career",
    "club": "vocational",
    "title": "Measure twice, cut once",
    "minutes": 7,
    "size": "18 MB",
    "by": "Blessing T.",
    "from": "from your Vocational trainer",
    "badge": "Craftsperson",
    "confirmer": "trainer",
    "watched": 0,
    "task": "Measure and mark the four legs of a stool on scrap wood.",
    "steps": [
      "Watch the marking method",
      "Mark four equal legs on scrap wood",
      "Show your marks to the trainer"
    ],
    "image": "lessons/stool.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "warmup",
    "mentorId": "farai",
    "type": "Sport",
    "club": "football",
    "title": "A five minute warm up that prevents injury",
    "minutes": 5,
    "size": "11 MB",
    "by": "Farai M.",
    "from": "from your Football coach",
    "badge": "Ready to Play",
    "confirmer": "coach",
    "watched": 0,
    "task": "Lead the warm up for your team before Saturday training.",
    "steps": [
      "Learn the five moves in order",
      "Practise them at home once",
      "Lead your team on Saturday"
    ],
    "image": "lessons/warmup.webp",
    "videoUrl": "",
    "createdAt": "2026-10-01T10:00:00.000Z"
  }
];

export function withDemo(db) {
  if (!db) return db;
  const out = { ...db, users: { ...db.users }, mentors: { ...db.mentors }, clubs: { ...db.clubs }, lessons: { ...db.lessons } };
  for (const c of demoClubs) out.clubs[c.id] ||= c;
  for (const m of demoMentors) {
    if (out.mentors[m.id]) continue;
    const userId = `u_demo_${m.id}`;
    out.mentors[m.id] = { ...m, userId };
    out.users[userId] ||= { id: userId, role: 'mentor', name: m.name, mentorId: m.id, approved: true, demo: true };
  }
  for (const l of demoLessons) out.lessons[l.id] ||= l;
  return out;
}

// A look-around session that never touches the server: a sample teen with two clubs.
export const DEMO_TEEN_ID = 'u_demo_teen';
export function demoSnapshot() {
  const base = withDemo({ version: 5, users: {}, mentors: {}, clubs: {}, lessons: {}, memberships: {}, requests: {}, attendance: {}, tasks: {}, badges: {}, messages: {}, reports: {}, ledger: {} });
  const created = new Date().toISOString();
  base.users.u_demo_guardian = { id: 'u_demo_guardian', role: 'guardian', name: 'Chiedza Moyo', contact: '', relation: 'Mother', createdAt: created };
  base.users[DEMO_TEEN_ID] = {
    id: DEMO_TEEN_ID, role: 'teen', name: 'Tino', surname: 'Moyo', nickname: 'Tino', dob: '2012-03-10', guardianId: 'u_demo_guardian',
    mentorId: 'fabulous', color: '#2f6f63', interests: ['Sport', 'Study', 'Tech'], goal: 2, routine: { Sun: { label: 'Family', icon: 'home' } },
    paused: false, quietHours: true, consent: { account: true, clubs: true, mentor: true, messages: true, record: false }, consentLog: [], createdAt: created, demo: true
  };
  for (const clubId of ['football', 'chess']) base.memberships[`m_demo_${clubId}`] = { id: `m_demo_${clubId}`, teenId: DEMO_TEEN_ID, clubId, since: '2026-09-01' };
  return { db: base, session: { userId: DEMO_TEEN_ID }, identity: null, ready: true, error: null };
}
