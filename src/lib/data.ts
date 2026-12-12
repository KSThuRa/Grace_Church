export type Sermon = { id: number; title: string; speaker: string; series: string; date: string; duration: string; verse: string; hue: number };
export type ChurchEvent = { id: number; title: string; date: string; time: string; location: string; category: string; description: string; spots: number };
export type Member = { id: number; name: string; email: string; phone: string; role: "Member" | "Volunteer" | "Leader" | "Visitor"; status: "Active" | "Inactive"; joined: string };
export type Donation = { id: number; donor: string; amount: number; fund: string; date: string; method: string };
export type Prayer = { id: number; name: string; request: string; date: string; status: "Open" | "Praying" | "Answered" };
export type Announcement = { id: number; title: string; body: string; date: string; audience: "Everyone" | "Members" | "Leaders" };

export const church = {
  name: "Grace Community Church",
  tagline: "Come as you are. Leave transformed.",
  address: "123 Hope Street, Springfield",
  phone: "(555) 012-3456",
  email: "hello@grace.church",
  services: [
    { name: "Sunday Worship", time: "9:00 AM & 11:00 AM" },
    { name: "Midweek Bible Study", time: "Wed · 7:00 PM" },
    { name: "Youth Night", time: "Fri · 6:30 PM" },
  ],
};

export const sermons: Sermon[] = [
  { id: 1, title: "Anchored in Hope", speaker: "Pastor David Moore", series: "Unshakable", date: "2026-12-07", duration: "42 min", verse: "Hebrews 6:19", hue: 245 },
  { id: 2, title: "The Light Has Come", speaker: "Pastor Ruth Allen", series: "Advent", date: "2026-11-30", duration: "38 min", verse: "John 1:5", hue: 40 },
  { id: 3, title: "Grace Upon Grace", speaker: "Pastor David Moore", series: "Unshakable", date: "2026-11-23", duration: "45 min", verse: "John 1:16", hue: 280 },
  { id: 4, title: "A Heart of Gratitude", speaker: "Elder James Carter", series: "Thankful", date: "2026-11-16", duration: "36 min", verse: "Psalm 100:4", hue: 20 },
  { id: 5, title: "Faith in the Storm", speaker: "Pastor Ruth Allen", series: "Unshakable", date: "2026-11-09", duration: "41 min", verse: "Mark 4:39", hue: 200 },
  { id: 6, title: "Love Without Limits", speaker: "Pastor David Moore", series: "Thankful", date: "2026-11-02", duration: "40 min", verse: "1 John 4:19", hue: 330 },
];

export const events: ChurchEvent[] = [
  { id: 1, title: "Christmas Eve Candlelight Service", date: "2026-12-24", time: "6:00 PM", location: "Main Sanctuary", category: "Worship", description: "An evening of carols, scripture and candlelight for the whole family.", spots: 400 },
  { id: 2, title: "Community Food Drive", date: "2026-12-19", time: "10:00 AM", location: "Fellowship Hall", category: "Outreach", description: "Help us pack 1,000 meals for neighbors in need this holiday season.", spots: 60 },
  { id: 3, title: "Youth Winter Retreat", date: "2026-12-28", time: "9:00 AM", location: "Pine Ridge Camp", category: "Youth", description: "Three days of worship, games and growth for grades 6–12.", spots: 45 },
  { id: 4, title: "Women's Prayer Breakfast", date: "2026-12-20", time: "8:30 AM", location: "Garden Room", category: "Fellowship", description: "Breakfast, encouragement and prayer with women of all ages.", spots: 80 },
  { id: 5, title: "New Year Prayer & Fasting", date: "2027-01-02", time: "7:00 PM", location: "Main Sanctuary", category: "Worship", description: "Start the year seeking God together with worship and prayer.", spots: 300 },
  { id: 6, title: "Newcomers Lunch", date: "2026-12-14", time: "12:30 PM", location: "Fellowship Hall", category: "Fellowship", description: "New to Grace? Join the pastors for a free lunch and a warm welcome.", spots: 40 },
];

export const ministries = [
  { name: "Kids Ministry", icon: "Baby", desc: "Safe, joyful, Bible-centered fun for ages 0–11.", leader: "Sarah Bennett" },
  { name: "Youth Ministry", icon: "Zap", desc: "Real talk and real community for grades 6–12.", leader: "Marcus Lee" },
  { name: "Worship & Arts", icon: "Music", desc: "Using music, media and creativity to honor God.", leader: "Hannah Cole" },
  { name: "Outreach & Missions", icon: "Globe", desc: "Serving our city and the world with the love of Christ.", leader: "Daniel Ortiz" },
  { name: "Small Groups", icon: "Users", desc: "Life-giving circles that meet weekly in homes.", leader: "Ruth Allen" },
  { name: "Prayer Ministry", icon: "HandHeart", desc: "A team that stands with you in every season.", leader: "Elder James Carter" },
];

export const groups = [
  { id: 1, name: "Young Adults Connect", day: "Tuesdays · 7:30 PM", leader: "Marcus Lee", members: 18 },
  { id: 2, name: "Couples Growing Together", day: "Thursdays · 7:00 PM", leader: "David & Ruth", members: 12 },
  { id: 3, name: "Men of Valor", day: "Saturdays · 7:00 AM", leader: "James Carter", members: 22 },
  { id: 4, name: "Women of Grace", day: "Mondays · 10:00 AM", leader: "Hannah Cole", members: 26 },
  { id: 5, name: "Seniors Fellowship", day: "Wednesdays · 2:00 PM", leader: "Margaret Hill", members: 15 },
];

export const members: Member[] = [
  { id: 1, name: "Mary Johnson", email: "mary@example.com", phone: "555-0101", role: "Leader", status: "Active", joined: "2019-03-12" },
  { id: 2, name: "John Smith", email: "john@example.com", phone: "555-0102", role: "Member", status: "Active", joined: "2020-07-01" },
  { id: 3, name: "Grace Kim", email: "grace@example.com", phone: "555-0103", role: "Volunteer", status: "Active", joined: "2021-01-18" },
  { id: 4, name: "Peter Adams", email: "peter@example.com", phone: "555-0104", role: "Member", status: "Inactive", joined: "2018-09-23" },
  { id: 5, name: "Esther Brown", email: "esther@example.com", phone: "555-0105", role: "Volunteer", status: "Active", joined: "2022-05-06" },
  { id: 6, name: "Samuel Wright", email: "samuel@example.com", phone: "555-0106", role: "Visitor", status: "Active", joined: "2026-11-29" },
];

export const donations: Donation[] = [
  { id: 1, donor: "Mary Johnson", amount: 250, fund: "Tithe", date: "2026-12-07", method: "Card" },
  { id: 2, donor: "John Smith", amount: 100, fund: "Missions", date: "2026-12-07", method: "Bank" },
  { id: 3, donor: "Anonymous", amount: 500, fund: "Building", date: "2026-12-01", method: "Card" },
  { id: 4, donor: "Grace Kim", amount: 75, fund: "Offering", date: "2026-11-30", method: "Cash" },
  { id: 5, donor: "Esther Brown", amount: 150, fund: "Tithe", date: "2026-11-23", method: "Card" },
  { id: 6, donor: "Peter Adams", amount: 60, fund: "Benevolence", date: "2026-11-16", method: "Bank" },
];

export const prayers: Prayer[] = [
  { id: 1, name: "Mary Johnson", request: "Please pray for my mother's recovery after surgery.", date: "2026-12-10", status: "Praying" },
  { id: 2, name: "Anonymous", request: "Wisdom for a big career decision this month.", date: "2026-12-09", status: "Open" },
  { id: 3, name: "Grace Kim", request: "Thankful for a new job! Praise God for His provision.", date: "2026-12-05", status: "Answered" },
  { id: 4, name: "Samuel Wright", request: "Peace and unity in our family this Christmas.", date: "2026-12-04", status: "Open" },
];

export const announcements: Announcement[] = [
  { id: 1, title: "Christmas Service Times", body: "Join us on Dec 24 at 6:00 PM for candlelight worship.", date: "2026-12-08", audience: "Everyone" },
  { id: 2, title: "Volunteer Training", body: "Greeter & kids team training this Saturday at 9 AM.", date: "2026-12-06", audience: "Members" },
];

export const testimonials = [
  { name: "Rachel T.", text: "We walked in as strangers and left feeling like family. Grace has become our home.", role: "Member since 2022" },
  { name: "Michael O.", text: "The small group changed my faith. I found friends who pray with me and push me closer to God.", role: "Small Group Leader" },
  { name: "Aisha & Ben", text: "Our kids love Sunday mornings. The teaching is real, relevant, and rooted in scripture.", role: "Parents of three" },
];

export const team = [
  { name: "David Moore", title: "Senior Pastor" },
  { name: "Ruth Allen", title: "Pastor of Care" },
  { name: "Marcus Lee", title: "Youth Pastor" },
  { name: "Hannah Cole", title: "Worship Director" },
];

export const attendance = [
  { m: "Jul", v: 420 }, { m: "Aug", v: 455 }, { m: "Sep", v: 510 }, { m: "Oct", v: 548 }, { m: "Nov", v: 590 }, { m: "Dec", v: 640 },
];

export const verses = [
  { text: "For God so loved the world that he gave his one and only Son.", ref: "John 3:16" },
  { text: "The Lord is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13" },
  { text: "Be strong and courageous. The Lord your God is with you.", ref: "Joshua 1:9" },
];

export const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
export const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
