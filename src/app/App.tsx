import { useState, useEffect } from "react";
import { toast, Toaster } from "sonner";
import {
  MapPin, Search, Heart, Star, ChevronLeft, ChevronRight,
  Plus, X, Share2, Users, User, MessageCircle, ThumbsUp,
  Clock, Bookmark, CheckCircle, Home, Navigation,
} from "lucide-react";

// ─── Design tokens ────────────────────────────────────────────────────────────
const D = "'Bricolage Grotesque', sans-serif";
const B = "'DM Sans', sans-serif";

const G   = "#22C55E";
const GL  = "#DCFCE7";
const GD  = "#16A34A";
const O   = "#F97316";
const OL  = "#FFF7ED";
const Y   = "#FACC15";
const YL  = "#FEFCE8";
const SK  = "#38BDF8";
const SL  = "#E0F2FE";
const LA  = "#A78BFA";
const LL  = "#EDE9FE";
const PK  = "#F472B6";
const PL  = "#FCE7F3";
const BG  = "#F5F7F2";
const DK  = "#1A1F1B";
const MD  = "#5C6B5E";
const LT  = "#9BA8A0";

// ─── Photos ───────────────────────────────────────────────────────────────────
const IMG: Record<string, string> = {
  "1": "https://images.unsplash.com/photo-1623967680551-3e4694e2c9ad?w=800&h=600&fit=crop&auto=format",
  "2": "https://images.unsplash.com/photo-1666471191763-11ec20d6743c?w=800&h=600&fit=crop&auto=format",
  "3": "https://images.unsplash.com/photo-1735477174992-4478a3b952ea?w=800&h=600&fit=crop&auto=format",
  "4": "https://images.unsplash.com/photo-1534387094193-c7511d80ccfe?w=800&h=600&fit=crop&auto=format",
  "5": "https://images.unsplash.com/photo-1629230686521-04d02b458350?w=800&h=600&fit=crop&auto=format",
  "6": "https://images.unsplash.com/photo-1784439199357-8da7b7a2afbf?w=800&h=600&fit=crop&auto=format",
  "7": "https://images.unsplash.com/photo-1701723993214-3ba384e2cddc?w=800&h=600&fit=crop&auto=format",
  "8": "https://images.unsplash.com/photo-1594269488498-af3a2a2db95a?w=800&h=600&fit=crop&auto=format",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const DESTS = [
  {
    id: "1", name: "Bicentennial Park Loop", sub: "EASY FAMILY OUTING",
    loc: "Provo, UT", dist: "0.8 mi away", score: 94,
    minAge: "6 months", ageRange: "6 months–4 yrs",
    tags: ["STROLLER FRIENDLY", "PLAYGROUND", "SHADED"],
    walkDist: "1.2 mi", duration: "35 min", surface: "Paved", stroller: "Excellent",
    desc: "A smooth paved loop around Bicentennial Park with a shaded playground, picnic tables, and restrooms. Perfect for stroller naps and toddler exploration.",
    amenities: [
      { e: "restroom", n: "Restrooms", d: "On Route" }, { e: "playground", n: "Playground", d: "0.1 Miles" },
      { e: "coffee", n: "Coffee", d: "0.3 Miles" }, { e: "parking", n: "Parking", d: "At Trailhead" },
      { e: "tree", n: "Shade", d: "70% of Route" }, { e: "changing", n: "Changing Table", d: "Available" },
      { e: "splash", n: "Splash Pad", d: "0.2 Miles" }, { e: "icecream", n: "Ice Cream", d: "0.4 Miles" },
    ],
    food: [
      { name: "Little Bear Café", dist: "0.2 mi", tags: ["Coffee", "Pastries", "Highchairs"] },
      { name: "Rockwell Ice Cream", dist: "0.4 mi", tags: ["Ice Cream", "Kid Friendly"] },
      { name: "Guru's Café", dist: "0.6 mi", tags: ["Lunch", "Outdoor Seating"] },
    ],
    loves: ["Great stroller nap route", "My toddler loved the ducks", "Bathroom halfway through", "Lots of shade", "Perfect with a newborn", "Easy parking"],
    reviews: [
      { name: "Jessica M.", kids: "8 months + 2 years", stroller: "UPPAbaby Vista", date: "July 2025", ratings: { Stroller: 5, "Toddler Fun": 4, Shade: 4, Parking: 5, Bathroom: 3 }, text: "We go here at least twice a week. The path is so smooth and there's always something for my toddler to look at." },
      { name: "Amanda T.", kids: "4 months", stroller: "Nuna PIPA", date: "June 2025", ratings: { Stroller: 5, "Toddler Fun": 4, Shade: 5, Parking: 5, Bathroom: 4 }, text: "Perfect for a newborn walk. Very shaded, smooth path, and I got my coffee fix at Little Bear after." },
    ],
    ages: [
      { age: "0–3 mo", label: "GOOD", level: 2 }, { age: "3–6 mo", label: "GREAT", level: 3 },
      { age: "6–12 mo", label: "EXCELLENT", level: 4 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "GREAT", level: 3 }, { age: "5+", label: "GOOD", level: 2 },
    ],
  },
  {
    id: "2", name: "Riverside Greenway", sub: "EASY FAMILY OUTING",
    loc: "Provo, UT", dist: "1.2 mi away", score: 91,
    minAge: "Newborn", ageRange: "Newborn–all ages",
    tags: ["STROLLER FRIENDLY", "WATER VIEW", "SHADE"],
    walkDist: "2.4 mi", duration: "45 min", surface: "Paved", stroller: "Excellent",
    desc: "A beautiful flat paved path along the Provo River with mature shade trees, wildlife, and multiple access points. Perfect for stroller nap walks.",
    amenities: [
      { e: "restroom", n: "Restrooms", d: "At Both Ends" }, { e: "waves", n: "Water Views", d: "Entire Route" },
      { e: "tree", n: "Shade", d: "80% of Route" }, { e: "parking", n: "Parking", d: "Free Lots" },
      { e: "bird", n: "Wildlife", d: "Ducks & Birds" }, { e: "changing", n: "Changing Table", d: "Available" },
      { e: "food", n: "Food", d: "0.3 Miles" }, { e: "coffee", n: "Coffee", d: "0.5 Miles" },
    ],
    food: [
      { name: "Station 22", dist: "0.3 mi", tags: ["Brunch", "Patio", "Family Friendly"] },
      { name: "Cubby's", dist: "0.5 mi", tags: ["Burgers", "Kids Menu", "Outdoor"] },
    ],
    loves: ["Smooth stroller nap route", "Ducks everywhere — toddlers love it", "So much shade in summer", "Good parking at Freedom Park", "Multiple exit points"],
    reviews: [
      { name: "Rachel K.", kids: "14 months", stroller: "Bugaboo Fox", date: "Aug 2025", ratings: { Stroller: 5, "Toddler Fun": 5, Shade: 5, Parking: 4, Bathroom: 4 }, text: "This is our go-to. My daughter falls asleep every single time. The river sounds are so calming." },
    ],
    ages: [
      { age: "0–3 mo", label: "GREAT", level: 3 }, { age: "3–6 mo", label: "EXCELLENT", level: 4 },
      { age: "6–12 mo", label: "EXCELLENT", level: 4 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "GREAT", level: 3 }, { age: "5+", label: "GOOD", level: 2 },
    ],
  },
  {
    id: "3", name: "Provo River Parkway", sub: "ADVENTURE WALK",
    loc: "Provo, UT", dist: "0.5 mi away", score: 88,
    minAge: "3 months", ageRange: "3 months–6 yrs",
    tags: ["PAVED", "WATER VIEW", "LONG ROUTE"],
    walkDist: "3.1 mi", duration: "60 min", surface: "Paved", stroller: "Excellent",
    desc: "One of Utah's best urban trails following the Provo River with mountain views. Great for longer adventures and jogging strollers.",
    amenities: [
      { e: "waves", n: "River", d: "Entire Route" }, { e: "parking", n: "Parking", d: "Multiple" },
      { e: "tree", n: "Shade", d: "60% of Route" }, { e: "restroom", n: "Restrooms", d: "Multiple Stops" },
      { e: "fish", n: "Fishing", d: "Designated Areas" }, { e: "changing", n: "Changing Table", d: "At Main Lot" },
    ],
    food: [{ name: "Black Sheep Café", dist: "0.4 mi", tags: ["Upscale", "Patio", "Family"] }],
    loves: ["Best views of Mount Timpanogos", "Can go as long or short as you want", "Great for jogging strollers", "Multiple playgrounds along route"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "GOOD", level: 2 }, { age: "3–6 mo", label: "GREAT", level: 3 },
      { age: "6–12 mo", label: "EXCELLENT", level: 4 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "EXCELLENT", level: 4 }, { age: "5+", label: "GREAT", level: 3 },
    ],
  },
  {
    id: "4", name: "Rock Canyon Park", sub: "NATURE EXPLORE",
    loc: "Provo, UT", dist: "2.1 mi away", score: 82,
    minAge: "12 months", ageRange: "1–6 yrs",
    tags: ["SCENIC", "PLAYGROUND", "PICNIC AREA"],
    walkDist: "1.5 mi", duration: "40 min", surface: "Packed Dirt", stroller: "Good",
    desc: "Nestled at the mouth of Rock Canyon with dramatic views. Large playground, open grass, and a seasonal creek. Best for confident walkers.",
    amenities: [
      { e: "playground", n: "Playground", d: "Large Play Area" }, { e: "picnic", n: "Picnic Tables", d: "Multiple" },
      { e: "waves", n: "Creek", d: "Seasonal" }, { e: "parking", n: "Parking", d: "Free Lot" },
      { e: "tree", n: "Shade", d: "50% of Route" }, { e: "restroom", n: "Restrooms", d: "At Park" },
    ],
    food: [],
    loves: ["Incredible mountain views", "Big open grass for running toddlers", "Creek is a hit in summer"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "GOOD", level: 2 }, { age: "3–6 mo", label: "GOOD", level: 2 },
      { age: "6–12 mo", label: "GREAT", level: 3 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "EXCELLENT", level: 4 }, { age: "5+", label: "GREAT", level: 3 },
    ],
  },
  {
    id: "5", name: "Nunley's Pond Trail", sub: "HIDDEN GEM",
    loc: "Springville, UT", dist: "3.2 mi away", score: 96,
    minAge: "Newborn", ageRange: "Newborn–5 yrs",
    tags: ["NEWBORN FRIENDLY", "PAVED", "WILDLIFE"],
    walkDist: "0.6 mi", duration: "20 min", surface: "Paved", stroller: "Excellent",
    desc: "A magical short loop around a peaceful pond with ducks, cattails, and smooth pavement. Benches every 100 feet. Perfect for the tiniest adventurers.",
    amenities: [
      { e: "duck", n: "Ducks", d: "Year Round" }, { e: "tree", n: "Shade", d: "90% of Route" },
      { e: "parking", n: "Parking", d: "Small Lot" }, { e: "flower", n: "Flowers", d: "Spring Bloom" },
      { e: "restroom", n: "Restrooms", d: "At Parking" },
    ],
    food: [],
    loves: ["Perfect for newborns — super smooth", "My baby stares at ducks the whole time", "Very short, great for a quick outing", "Benches everywhere for nursing breaks"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "EXCELLENT", level: 4 }, { age: "3–6 mo", label: "EXCELLENT", level: 4 },
      { age: "6–12 mo", label: "EXCELLENT", level: 4 }, { age: "1–3 yrs", label: "GREAT", level: 3 },
      { age: "3–5 yrs", label: "GOOD", level: 2 }, { age: "5+", label: "GOOD", level: 2 },
    ],
  },
  {
    id: "6", name: "Carterville Park", sub: "TODDLER PARADISE",
    loc: "Orem, UT", dist: "1.8 mi away", score: 93,
    minAge: "6 months", ageRange: "6 months–5 yrs",
    tags: ["SPLASH PAD", "PLAYGROUND", "STROLLER PATH"],
    walkDist: "0.4 mi", duration: "15 min", surface: "Paved", stroller: "Excellent",
    desc: "A community park with a splash pad, large playground, and smooth paths. Splash pad runs May through September. A toddler's dream destination.",
    amenities: [
      { e: "splash", n: "Splash Pad", d: "May–Sept" }, { e: "playground", n: "Playground", d: "All Ages" },
      { e: "restroom", n: "Restrooms", d: "At Splash Pad" }, { e: "changing", n: "Changing Table", d: "Available" },
      { e: "tree", n: "Shade", d: "60% of Route" }, { e: "parking", n: "Parking", d: "Large Lot" },
      { e: "food", n: "Food Trucks", d: "Weekends" },
    ],
    food: [{ name: "Swig", dist: "0.3 mi", tags: ["Drinks", "Cookies", "Kid Friendly"] }],
    loves: ["Toddler meltdown? Splash pad fixes it", "Great shade trees around playground", "Changing tables are actually nice", "Food trucks on Saturdays!"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "GOOD", level: 2 }, { age: "3–6 mo", label: "GREAT", level: 3 },
      { age: "6–12 mo", label: "GREAT", level: 3 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "EXCELLENT", level: 4 }, { age: "5+", label: "GREAT", level: 3 },
    ],
  },
  {
    id: "7", name: "Utah Lake State Park", sub: "WEEKEND ADVENTURE",
    loc: "Provo, UT", dist: "4.5 mi away", score: 79,
    minAge: "3 months", ageRange: "3 months–6 yrs",
    tags: ["BEACH", "WATER", "OPEN SPACE"],
    walkDist: "1.2 mi", duration: "35 min", surface: "Sand/Gravel", stroller: "Good",
    desc: "Utah Lake's accessible beach with sweeping views of the Wasatch Range. Great for a special weekend outing with toddlers.",
    amenities: [
      { e: "beach", n: "Beach", d: "Accessible" }, { e: "waves", n: "Lake", d: "Swimming Area" },
      { e: "restroom", n: "Restrooms", d: "At Entrance" }, { e: "parking", n: "Parking", d: "$5 Day Use" },
      { e: "picnic", n: "Picnic Tables", d: "Covered Pavilion" },
    ],
    food: [],
    loves: ["Views of the mountains are unbeatable", "Great for a special weekend outing", "Toddlers love throwing rocks in the lake"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "GOOD", level: 2 }, { age: "3–6 mo", label: "GOOD", level: 2 },
      { age: "6–12 mo", label: "GREAT", level: 3 }, { age: "1–3 yrs", label: "GREAT", level: 3 },
      { age: "3–5 yrs", label: "EXCELLENT", level: 4 }, { age: "5+", label: "EXCELLENT", level: 4 },
    ],
  },
  {
    id: "8", name: "Highland Glen Park", sub: "HIDDEN GEM",
    loc: "Highland, UT", dist: "8.2 mi away", score: 90,
    minAge: "Newborn", ageRange: "Newborn–6 yrs",
    tags: ["HIDDEN GEM", "PAVED", "FAMILY FRIENDLY"],
    walkDist: "1.0 mi", duration: "30 min", surface: "Paved", stroller: "Excellent",
    desc: "A quietly beautiful park with a paved loop, creek, sensory garden, and magical feel. Often uncrowded. Worth the short drive from Provo.",
    amenities: [
      { e: "leaf", n: "Sensory Garden", d: "On Route" }, { e: "waves", n: "Creek", d: "Wading Area" },
      { e: "playground", n: "Playground", d: "All Ages" }, { e: "parking", n: "Parking", d: "Free" },
      { e: "tree", n: "Shade", d: "75% of Route" }, { e: "restroom", n: "Restrooms", d: "Available" },
    ],
    food: [],
    loves: ["The sensory garden is SO cool for babies", "Never crowded on weekdays", "Beautiful fall colors", "Creek wading area for big kids"],
    reviews: [],
    ages: [
      { age: "0–3 mo", label: "GREAT", level: 3 }, { age: "3–6 mo", label: "EXCELLENT", level: 4 },
      { age: "6–12 mo", label: "EXCELLENT", level: 4 }, { age: "1–3 yrs", label: "EXCELLENT", level: 4 },
      { age: "3–5 yrs", label: "GREAT", level: 3 }, { age: "5+", label: "GOOD", level: 2 },
    ],
  },
];

const COLLECTIONS = [
  { id: "1", name: "Summer Favorites", icon: "sun", count: 4, color: YL, ids: ["1","3","6","7"] },
  { id: "2", name: "Stroller Nap Walks", icon: "moon", count: 6, color: SL, ids: ["1","2","3","5","6","8"] },
  { id: "3", name: "Coffee Walks", icon: "coffee", count: 3, color: LL, ids: ["1","2","3"] },
  { id: "4", name: "Mom Group Spots", icon: "people", count: 5, color: GL, ids: ["1","2","6","7","8"] },
  { id: "5", name: "Favorites", icon: "heart", count: 3, color: PL, ids: ["2","5","8"] },
  { id: "6", name: "Splash Pads", icon: "splash", count: 2, color: SL, ids: ["6","1"] },
];

const GROUPS = [
  { id: "1", name: "Provo Tuesday Stroller Walk", day: "Tuesday", time: "10:00 AM", loc: "Bicentennial Park North", n: 12, dist: "1.3 mile loop", ages: "Babies + Toddlers", org: "Sarah M.", av: "https://i.pravatar.cc/48?img=1" },
  { id: "2", name: "Orem Morning Walk Club", day: "Mon, Wed, Fri", time: "9:00 AM", loc: "Carterville Park Lot", n: 24, dist: "1–2 miles", ages: "All Ages Welcome", org: "Michelle K.", av: "https://i.pravatar.cc/48?img=9" },
  { id: "3", name: "Greenway Newborn Walk", day: "Thursday", time: "10:30 AM", loc: "Freedom Park Parking", n: 8, dist: "0.8 miles", ages: "Newborns & Young Infants", org: "Amanda R.", av: "https://i.pravatar.cc/48?img=5" },
];

const SOCIAL = [
  { id: "1", user: "Sarah M.", av: "https://i.pravatar.cc/48?img=1", action: "added 4 photos from Bicentennial Park.", dest: "Bicentennial Park Loop", time: "2 hours ago", photo: IMG["1"], likes: 14, comments: 3 },
  { id: "2", user: "Emily R.", av: "https://i.pravatar.cc/48?img=5", action: "recommends Riverside Greenway for newborn stroller walks.", dest: "Riverside Greenway", time: "5 hours ago", photo: null, likes: 31, comments: 7 },
  { id: "3", user: "Community", av: null, action: "12 parents saved Highland Glen this week.", dest: "Highland Glen Park", time: "1 day ago", photo: IMG["8"], likes: 28, comments: 5 },
  { id: "4", user: "Megan T.", av: "https://i.pravatar.cc/48?img=9", action: '"My daughter is OBSESSED with the ducks." — Nunley\'s Pond Trail', dest: "Nunley's Pond Trail", time: "2 days ago", photo: IMG["5"], likes: 19, comments: 4 },
];

const AGE_OPTIONS = [
  { icon: "newborn", name: "Newborn", sub: "0–3 months", v: "newborn" },
  { icon: "sprout", name: "Young Infant", sub: "3–6 months", v: "youngInfant" },
  { icon: "sun", name: "Infant", sub: "6–12 months", v: "infant" },
  { icon: "bear", name: "Toddler", sub: "1–3 years", v: "toddler" },
  { icon: "paintbrush", name: "Preschool", sub: "3–5 years", v: "preschool" },
  { icon: "bike", name: "Big Kid", sub: "5+ years", v: "bigKid" },
];

const VIBE_OPTIONS = [
  { icon: "moon", name: "Stroller nap", v: "nap" },
  { icon: "playground", name: "Burn some energy", v: "energy" },
  { icon: "leaf", name: "Get outside", v: "outside" },
  { icon: "splash", name: "Play in water", v: "water" },
  { icon: "coffee", name: "Mom needs coffee", v: "coffee" },
  { icon: "picnic", name: "Picnic", v: "picnic" },
  { icon: "people", name: "Meet up", v: "friends" },
];

type NavFn = (screen: string, params?: { dest?: string; coll?: string; group?: string }) => void;

// ─── Vector icon system ───────────────────────────────────────────────────────
function TIcon({ name, size = 20, color = "currentColor", sw = 1.6 }: {
  name: string; size?: number; color?: string; sw?: number;
}) {
  const p = { width: size, height: size, viewBox: "0 0 20 20", fill: "none", stroke: color, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "restroom":
      return <svg {...p}><circle cx="10" cy="4" r="2" /><path d="M7.5 7h5l1 9H6.5l1-9z" /><path d="M10 7v4" /></svg>;
    case "playground":
      return <svg {...p}><path d="M4 16V8l6-4 6 4v8" /><path d="M10 4v12" /><path d="M13 12l2.5 4" /></svg>;
    case "coffee":
      return <svg {...p}><path d="M5 9h10l-1.5 8H6.5L5 9z" /><path d="M15 11h2a2 2 0 010 4h-2" /><path d="M8 6V5M10 6V4M12 6V5" /></svg>;
    case "parking":
      return <svg {...p}><rect x="4" y="2" width="12" height="16" rx="2" /><path d="M9 6h2.5a2.5 2.5 0 010 5H9V6z" /><path d="M9 11v5" /></svg>;
    case "tree":
      return <svg {...p}><path d="M10 2l4 6H11.5l2.5 5H6l2.5-5H6l4-6z" /><path d="M10 13v5" /></svg>;
    case "changing":
      return <svg {...p}><path d="M2 10h16M4 10v6M16 10v4" /><circle cx="14" cy="6.5" r="2.5" /><path d="M11.5 10l-1 5h3.5l-1-5" /></svg>;
    case "splash":
      return <svg {...p}><path d="M10 3c0 0-5 6-5 9a5 5 0 0010 0c0-3-5-9-5-9z" /></svg>;
    case "icecream":
      return <svg {...p}><path d="M7 11l3 7 3-7" /><path d="M7 11a3 3 0 006 0" /><circle cx="10" cy="8" r="3" /></svg>;
    case "waves":
      return <svg {...p}><path d="M1 9c2.5-3.5 5-3.5 6.5 0S11 12.5 13.5 9 17 5.5 19 9" /><path d="M1 14c2.5-3.5 5-3.5 6.5 0S11 17.5 13.5 14 17 10.5 19 14" /></svg>;
    case "bird":
      return <svg {...p}><path d="M2 10c2-4 5-5 8-2" /><path d="M10 8c3-3 6-2 8 2" /><path d="M10 8l1 9" /></svg>;
    case "food":
      return <svg {...p}><path d="M7 2v7a2 2 0 002 2v7M9 9V2M13 2v16M11 2v4a2 2 0 004 0V2" /></svg>;
    case "fish":
      return <svg {...p}><path d="M3 10Q8 5 14 10Q8 15 3 10z" /><path d="M14 10l4-4v8l-4-4z" /><circle cx="7" cy="9.5" r="1" fill={color} stroke="none" /></svg>;
    case "picnic":
      return <svg {...p}><path d="M4 11h12v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5z" /><path d="M4 11a6 6 0 0112 0" /><path d="M2 11h16M8 5l4 6M12 5l-4 6" /></svg>;
    case "flower":
      return <svg {...p}><circle cx="10" cy="10" r="2.5" fill={color} stroke="none" /><ellipse cx="10" cy="5" rx="2" ry="2.5" /><ellipse cx="10" cy="15" rx="2" ry="2.5" /><ellipse cx="5" cy="10" rx="2.5" ry="2" /><ellipse cx="15" cy="10" rx="2.5" ry="2" /></svg>;
    case "duck":
      return <svg {...p}><path d="M4 14Q7 9 13 10l2 3Q12 17 4 14z" /><circle cx="14.5" cy="8.5" r="2.5" /><path d="M16.5 9.5l2.5-1.5" /></svg>;
    case "beach":
      return <svg {...p}><path d="M1 16Q5 11 10 13Q15 15 19 12" /><path d="M10 5v8M6 7l8 2M6 7L9 5" /></svg>;
    case "leaf":
      return <svg {...p}><path d="M5 15C5 15 5 8 10 5c5-3 9-3 9-3S19 9 14 12c-5 3-9 3-9 3z" /><path d="M5 15l5-5" /></svg>;
    case "fountain":
      return <svg {...p}><path d="M10 15V9M10 9Q7 6 7 3M10 9Q13 6 13 3" /><ellipse cx="10" cy="16.5" rx="5" ry="2" /></svg>;
    case "newborn":
      return <svg {...p}><circle cx="10" cy="6.5" r="3.5" /><path d="M5 12h10a5 5 0 010 6H5a5 5 0 010-6z" /><path d="M7.5 14h5" /></svg>;
    case "sprout":
      return <svg {...p}><path d="M10 18V10M10 14Q7 13 7 8Q7 5 10 5Q10 8 10 14M10 12Q13 11 13 6Q13 3 10 3Q10 6 10 12" /></svg>;
    case "sun":
      return <svg {...p}><circle cx="10" cy="10" r="3.5" /><path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4.4 4.4l1.4 1.4M14.2 14.2l1.4 1.4M4.4 15.6l1.4-1.4M14.2 5.8l1.4-1.4" /></svg>;
    case "bear":
      return <svg {...p}><circle cx="10" cy="12" r="5" /><circle cx="10" cy="7" r="3.5" /><circle cx="6.5" cy="5.5" r="2" /><circle cx="13.5" cy="5.5" r="2" /><circle cx="9" cy="7" r="0.8" fill={color} stroke="none" /><circle cx="11" cy="7" r="0.8" fill={color} stroke="none" /><path d="M9 9.5Q10 10.5 11 9.5" /></svg>;
    case "paintbrush":
      return <svg {...p}><path d="M14.5 3.5l2 2L8 14l-2-2 8.5-8.5z" /><path d="M6 12l-3 5 5-3M5.5 14Q4 17.5 6.5 17" /></svg>;
    case "bike":
      return <svg {...p}><circle cx="5" cy="14" r="3" /><circle cx="15" cy="14" r="3" /><path d="M15 14L12 7H9l-4 7M9 7h3M5 14l5-5 2 5" /><circle cx="11.5" cy="6.5" r="1.5" /></svg>;
    case "moon":
      return <svg {...p}><path d="M15 12a6 6 0 01-9-9 7 7 0 109 9z" /></svg>;
    case "lightning":
      return <svg {...p}><path d="M12 2L5 11h6l-3 7 9-9h-6l3-7z" /></svg>;
    case "walk":
      return <svg {...p}><circle cx="11" cy="3.5" r="1.5" /><path d="M11 5.5l-2 5 3 2.5-1.5 5M9 10.5l-3 3.5M14.5 8.5l1 6" /></svg>;
    case "stroller":
      return <svg {...p}><path d="M3 5l4 8h8l2-8M3 5H1" /><circle cx="7" cy="17" r="2" /><circle cx="13" cy="17" r="2" /><path d="M3 9Q8 6 15 10" /></svg>;
    case "calendar":
      return <svg {...p}><rect x="3" y="4" width="14" height="14" rx="2" /><path d="M3 9h14M7 2v4M13 2v4" /><circle cx="7.5" cy="13" r="1" fill={color} stroke="none" /><circle cx="10.5" cy="13" r="1" fill={color} stroke="none" /><circle cx="13.5" cy="13" r="1" fill={color} stroke="none" /></svg>;
    case "heart":
      return <svg {...p}><path d="M10 17C10 17 3 12 3 7a4 4 0 017-2.65A4 4 0 0117 7c0 5-7 10-7 10z" /></svg>;
    case "mountain":
      return <svg {...p}><path d="M2 17L8 8l3 5 3-4 4 8H2z" /></svg>;
    case "home":
      return <svg {...p}><path d="M3 11L10 4l7 7M5 9.5V18h10V9.5" /><path d="M8 18v-5h4v5" /></svg>;
    case "people":
      return <svg {...p}><circle cx="7.5" cy="6" r="2.5" /><path d="M3 18v-2a4.5 4.5 0 019 0v2" /><circle cx="14" cy="5" r="2" /><path d="M11.5 18v-1.5a3.5 3.5 0 017 0V18" /></svg>;
    case "paw":
      return <svg {...p}><circle cx="10" cy="13" r="4" /><circle cx="6" cy="8" r="1.5" /><circle cx="14" cy="8" r="1.5" /><circle cx="3.5" cy="11.5" r="1.5" /><circle cx="16.5" cy="11.5" r="1.5" /></svg>;
    case "distance":
      return <svg {...p}><path d="M2 10h16M2 7v6M18 7v6M6.5 10V8M10 10V7M13.5 10V8" /></svg>;
    case "pond":
      return <svg {...p}><ellipse cx="10" cy="13" rx="7" ry="5" /><path d="M7 11Q10 9 13 11" /></svg>;
    case "target":
      return <svg {...p}><circle cx="10" cy="10" r="8" /><circle cx="10" cy="10" r="4" /><circle cx="10" cy="10" r="1.5" fill={color} stroke="none" /></svg>;
    default:
      return <svg {...p}><circle cx="10" cy="10" r="7" /></svg>;
  }
}

// ─── Map pin mini shapes (rendered inside SVG) ────────────────────────────────
function PinShape({ type }: { type: string }) {
  const w = { fill: "white", stroke: "none" } as const;
  const s = { fill: "none", stroke: "white", strokeWidth: 1.6, strokeLinecap: "round" as const } as const;
  switch (type) {
    case "tree":
      return <><polygon points="0,-8 6,2 -6,2" {...w} /><rect x="-1.5" y="2" width="3" height="4" {...w} /></>;
    case "waves":
      return <path d="M-7,0 Q-4,-4 0,0 Q4,4 7,0" {...s} />;
    case "mountain":
      return <path d="M-7,5 L0,-6 L7,5" {...s} />;
    case "duck":
      return <><ellipse cx="0" cy="2" rx="5.5" ry="3.5" {...w} /><circle cx="4.5" cy="-2.5" r="2.5" {...w} /></>;
    case "splash":
      return <path d="M0,-7 C0,-7 -5,0 -5,3a5,5 0 0,0 10,0C5,0 0,-7 0,-7z" {...w} />;
    case "beach":
      return <><path d="M-6,4 Q0,-1 6,4" {...s} /><line x1="0" y1="-5" x2="0" y2="2" {...s} /></>;
    case "leaf":
      return <path d="M-2,7 C-2,7 -6,-3 0,-7 C6,-3 2,7 -2,7z" {...w} />;
    default:
      return <circle cx="0" cy="0" r="5" {...w} />;
  }
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Stars({ n, size = 11 }: { n: number; size?: number }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size} fill={i <= n ? Y : "none"} style={{ color: i <= n ? Y : "#D1D5DB" }} />
      ))}
    </span>
  );
}

function Tag({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <span className="text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-full" style={{ background: bg, color: fg }}>
      {label}
    </span>
  );
}

function SectionHead({ label, title, color, onSeeAll }: { label: string; title: string; color: string; onSeeAll?: () => void }) {
  return (
    <div className="flex items-end justify-between px-5 mb-3">
      <div>
        <p className="text-[10px] font-black tracking-[0.18em] uppercase" style={{ color }}>{label}</p>
        <h2 className="text-[22px] font-black leading-tight mt-0.5" style={{ fontFamily: D, color: DK }}>{title}</h2>
      </div>
      {onSeeAll && (
        <button className="text-xs font-bold flex items-center gap-1" style={{ color: MD }} onClick={onSeeAll}>
          See all <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

function DestCard({ id, nav, saved, toggleSave }: { id: string; nav: NavFn; saved: Set<string>; toggleSave: (id: string) => void }) {
  const d = DESTS.find(x => x.id === id)!;
  return (
    <div
      className="min-w-[248px] h-[178px] rounded-3xl overflow-hidden relative shrink-0 cursor-pointer"
      style={{ background: "#ccc" }}
      onClick={() => nav("dest", { dest: id })}
    >
      <img src={IMG[id]} alt={d.name} className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)" }} />
      <button
        className="absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)" }}
        onClick={e => { e.stopPropagation(); toggleSave(id); }}
      >
        <Heart size={14} fill={saved.has(id) ? "white" : "none"} style={{ color: "white" }} />
      </button>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <p className="text-white font-black text-sm leading-tight" style={{ fontFamily: D }}>{d.name}</p>
        <p className="text-white/70 text-[11px] mt-0.5">{d.dist}</p>
        <div className="flex gap-1.5 mt-1.5 flex-wrap">
          {d.tags.slice(0, 2).map(t => <Tag key={t} label={t} bg="rgba(255,255,255,0.2)" fg="white" />)}
        </div>
      </div>
    </div>
  );
}

function CardRow({ ids, nav, saved, toggleSave }: { ids: string[]; nav: NavFn; saved: Set<string>; toggleSave: (id: string) => void }) {
  return (
    <div className="flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar">
      {ids.map(id => <DestCard key={id} id={id} nav={nav} saved={saved} toggleSave={toggleSave} />)}
    </div>
  );
}

// ─── Discover Screen ──────────────────────────────────────────────────────────
function DiscoverScreen({ nav, saved, toggleSave }: { nav: NavFn; saved: Set<string>; toggleSave: (id: string) => void }) {
  const [activeFilter, setActiveFilter] = useState("Stroller Path");
  const filters = ["Newborn Friendly", "Stroller Path", "Toddler Favorite", "Playground", "Splash Pad", "Shady", "Food Nearby", "Under 1 Mile"];

  return (
    <div className="h-full flex flex-col" style={{ background: BG }}>
      {/* Sticky header */}
      <div className="flex items-center justify-between px-5 py-3 bg-white border-b shrink-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <div>
          <p className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: LT }}>Current Location</p>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={14} style={{ color: G }} />
            <span className="font-black text-base" style={{ fontFamily: D, color: DK }}>Provo, UT</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <TIcon name="sun" size={18} color={Y} />
            <span className="text-sm font-semibold" style={{ color: MD }}>72°F</span>
          </div>
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm"
            style={{ background: BG }}
            onClick={() => nav("search")}
          >
            <Search size={18} style={{ color: DK }} />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Quick filters */}
        <div className="flex gap-2 overflow-x-auto px-5 pt-4 pb-3 no-scrollbar">
          {filters.map(f => (
            <button
              key={f}
              className="shrink-0 px-4 py-2 rounded-full text-[11px] font-bold transition-all"
              style={{
                background: activeFilter === f ? G : "white",
                color: activeFilter === f ? "white" : MD,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Adventure Match CTA */}
        <div
          className="mx-5 mb-5 rounded-3xl p-4 flex items-center justify-between cursor-pointer"
          style={{ background: LL }}
          onClick={() => nav("match")}
        >
          <div>
            <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: LA }}>FIND YOUR FIT</p>
            <p className="text-base font-black mt-0.5" style={{ fontFamily: D, color: DK }}>Adventure Match</p>
            <p className="text-xs mt-0.5" style={{ color: MD }}>Answer 3 questions, get perfect spots</p>
          </div>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: LA }}>
            <TIcon name="target" size={26} color="white" sw={1.4} />
          </div>
        </div>

        <SectionHead label="PERFECT FOR TODAY" title="Right now picks" color={O} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
        <CardRow ids={["1","2","3"]} nav={nav} saved={saved} toggleSave={toggleSave} />

        <div className="mt-6">
          <SectionHead label="NEAR YOU" title="Close to home" color={SK} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["2","3","1"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="mt-6">
          <SectionHead label="AGES 1–3" title="Toddler-approved" color={PK} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["6","1","4"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="mt-6">
          <SectionHead label="LONG + SMOOTH" title="Stroller nap walks" color={LA} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["2","1","5"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="mt-6 mx-5 rounded-3xl overflow-hidden relative mb-1" style={{ height: 130, background: DK }}>
          <img src={IMG["6"]} alt="" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 flex flex-col justify-end p-4" style={{ background: "linear-gradient(to right, rgba(56,189,248,0.8) 0%, transparent 100%)" }}>
            <p className="text-[10px] font-black tracking-widest uppercase text-white/80">SPLASH + STROLL</p>
            <p className="text-[22px] font-black text-white mt-1" style={{ fontFamily: D }}>Beat the heat</p>
          </div>
          <button
            className="absolute right-4 bottom-4 px-4 py-2 rounded-full text-xs font-black"
            style={{ background: SK, color: "white", fontFamily: D }}
            onClick={() => nav("dest", { dest: "6" })}
          >
            Explore →
          </button>
        </div>

        <div className="mt-6">
          <SectionHead label="OFF THE BEATEN PATH" title="Hidden gems" color={G} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["5","8"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="mt-6">
          <SectionHead label="WALK THEN EAT" title="Trails near food" color={O} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["1","2","3"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="mt-6 mb-6">
          <SectionHead label="WORTH THE DRIVE" title="Weekend adventures" color={Y} onSeeAll={() => toast("Browsing all adventures coming soon!")} />
          <CardRow ids={["7","8","4"]} nav={nav} saved={saved} toggleSave={toggleSave} />
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}

// ─── Destination Detail ───────────────────────────────────────────────────────
function DestScreen({ destId, onBack, saved, toggleSave, nav }: { destId: string; onBack: () => void; saved: Set<string>; toggleSave: (id: string) => void; nav: NavFn }) {
  const d = DESTS.find(x => x.id === destId)!;
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = [IMG[destId], IMG[String(((parseInt(destId) + 2) % 8) + 1)]];
  const levelColor = (l: number) => l === 4 ? G : l === 3 ? SK : O;

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-white">
      <div className="relative shrink-0" style={{ height: 280 }}>
        <div className="w-full h-full bg-gray-200">
          <img src={photos[photoIdx]} alt={d.name} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 40%, transparent 65%, rgba(0,0,0,0.55) 100%)" }} />
        <button className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }} onClick={onBack}>
          <ChevronLeft size={22} style={{ color: "white" }} />
        </button>
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }} onClick={() => toggleSave(d.id)}>
            <Heart size={18} fill={saved.has(d.id) ? "white" : "none"} style={{ color: "white" }} />
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(8px)" }} onClick={() => toast("Link copied to clipboard!")}>
            <Share2 size={18} style={{ color: "white" }} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-1">
          <MapPin size={12} style={{ color: "white" }} />
          <span className="text-white text-xs font-semibold">{d.loc}</span>
        </div>
        <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded-full text-xs text-white font-semibold" style={{ background: "rgba(0,0,0,0.4)" }}>
          8 photos
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-1.5">
          {photos.map((_, i) => (
            <button key={i} onClick={() => setPhotoIdx(i)} className="rounded-full transition-all" style={{ width: photoIdx === i ? 18 : 6, height: 6, background: photoIdx === i ? "white" : "rgba(255,255,255,0.4)" }} />
          ))}
        </div>
      </div>

      {/* Title — white background */}
      <div className="px-5 pt-5 pb-4 bg-white">
        <p className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: O }}>{d.sub}</p>
        <h1 className="text-[30px] font-black leading-tight mt-1" style={{ fontFamily: D, color: DK }}>{d.name}</h1>
        <div className="flex items-center gap-2 mt-2">
          <MapPin size={13} style={{ color: G }} />
          <span className="text-sm font-semibold" style={{ color: MD }}>{d.loc} · {d.dist}</span>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {d.tags.map((t, i) => {
            const cs: [string, string][] = [[G, GL], [SK, SL], [O, OL]];
            return <span key={t} className="text-[10px] font-black tracking-wider px-3 py-1 rounded-full" style={{ color: cs[i % 3][0], background: cs[i % 3][1] }}>{t}</span>;
          })}
        </div>
      </div>

      {/* Stat + ages cards floating on BG */}
      <div className="px-4 py-4 space-y-3" style={{ background: BG }}>
        {/* Stat row — rounded card */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { v: d.walkDist, l: "DISTANCE", bg: SL, accent: SK },
            { v: d.duration, l: "DURATION", bg: YL, accent: "#B45309" },
            { v: d.surface,  l: "SURFACE",  bg: GL, accent: GD },
            { v: d.stroller, l: "STROLLER", bg: LL, accent: LA },
          ].map(s => (
            <div key={s.l} className="flex flex-col items-center justify-center rounded-2xl py-4 px-1 shadow-sm" style={{ background: s.bg }}>
              <p className="font-black text-[12px] leading-tight text-center" style={{ fontFamily: D, color: DK }}>{s.v}</p>
              <p className="text-[8px] font-black tracking-widest uppercase mt-1.5" style={{ color: s.accent }}>{s.l}</p>
            </div>
          ))}
        </div>

        {/* Ages card — separate rounded green card */}
        <div className="rounded-2xl px-4 py-4 flex items-center gap-4 shadow-sm" style={{ background: GL }}>
          <TIcon name="newborn" size={22} color={GD} sw={1.6} />
          <div>
            <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: GD }}>Best for</p>
            <p className="font-black text-sm" style={{ fontFamily: D, color: DK }}>{d.ageRange}</p>
          </div>
          <div className="ml-auto pl-4" style={{ borderLeft: "1px solid rgba(34,197,94,0.3)" }}>
            <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: GD }}>Min. age</p>
            <p className="font-black text-sm" style={{ fontFamily: D, color: DK }}>{d.minAge}</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-10" style={{ background: "white" }}>
        <p className="text-sm leading-relaxed" style={{ color: MD }}>{d.desc}</p>

        {/* Amenities — white cards, green icon accents */}
        <div className="flex items-center gap-2 mt-6 mb-3">
          <div className="w-1 h-5 rounded-full" style={{ background: G }} />
          <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Everything you need</h2>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {d.amenities.map(a => (
            <div key={a.n} className="flex items-center gap-3 rounded-2xl p-3" style={{ background: BG }}>
              <div className="shrink-0 w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: GL }}>
                <TIcon name={a.e} size={17} color={GD} sw={1.8} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold leading-tight" style={{ color: DK }}>{a.n}</p>
                <p className="text-[11px] mt-0.5" style={{ color: LT }}>{a.d}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Why parents love it — two-tone quote chips */}
        <div className="flex items-center gap-2 mt-6 mb-3">
          <div className="w-1 h-5 rounded-full" style={{ background: O }} />
          <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Why parents love it</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {d.loves.map((l, i) => (
            <span key={l} className="px-3.5 py-2 rounded-2xl text-xs font-medium leading-snug" style={{ background: i % 2 === 0 ? GL : OL, color: i % 2 === 0 ? GD : O }}>
              "{l}"
            </span>
          ))}
        </div>

        {/* Age breakdown — bar graph */}
        <div className="flex items-center gap-2 mt-6 mb-3">
          <div className="w-1 h-5 rounded-full" style={{ background: SK }} />
          <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Good for which ages?</h2>
        </div>
        <div className="space-y-3 rounded-2xl p-4" style={{ background: BG }}>
          {d.ages.map(a => (
            <div key={a.age} className="flex items-center gap-3">
              <span className="text-[11px] font-semibold shrink-0 w-14" style={{ color: MD }}>{a.age}</span>
              <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ background: "#E5E7EB" }}>
                <div className="h-full rounded-full" style={{ width: `${(a.level / 4) * 100}%`, background: levelColor(a.level) }} />
              </div>
              <span className="text-[10px] font-black tracking-wide w-16 text-right shrink-0" style={{ color: levelColor(a.level) }}>{a.label}</span>
            </div>
          ))}
        </div>

        {d.food.length > 0 && (
          <>
            <div className="flex items-center gap-2 mt-6 mb-1">
              <div className="w-1 h-5 rounded-full" style={{ background: O }} />
              <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Food nearby</h2>
            </div>
            <p className="text-xs mb-3 ml-3" style={{ color: LT }}>Walking distance only</p>
            <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5">
              {d.food.map(f => (
                <div key={f.name} className="shrink-0 rounded-2xl p-4 w-[176px]" style={{ background: OL }}>
                  <TIcon name="coffee" size={18} color={O} sw={1.6} />
                  <p className="font-black text-sm mt-2" style={{ fontFamily: D, color: DK }}>{f.name}</p>
                  <p className="text-xs font-bold mt-1" style={{ color: O }}>{f.dist} walk</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {f.tags.map(t => <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-full" style={{ background: "rgba(249,115,22,0.15)", color: O }}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {d.reviews.length > 0 && (
          <>
            <div className="flex items-center gap-2 mt-6 mb-3">
              <div className="w-1 h-5 rounded-full" style={{ background: G }} />
              <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Parent reviews</h2>
            </div>
            <div className="space-y-4">
              {d.reviews.map((r, i) => (
                <div key={i} className="rounded-3xl p-4" style={{ background: BG }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: DK }}>{r.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: LT }}>Kids: {r.kids}</p>
                      <p className="text-xs" style={{ color: LT }}>Stroller: {r.stroller}</p>
                    </div>
                    <span className="text-xs" style={{ color: LT }}>{r.date}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-3">
                    {Object.entries(r.ratings).map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between">
                        <span className="text-[11px]" style={{ color: MD }}>{k}</span>
                        <Stars n={v as number} size={10} />
                      </div>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed mt-3 italic" style={{ color: MD }}>"{r.text}"</p>
                </div>
              ))}
            </div>
          </>
        )}

        <button className="w-full mt-8 rounded-2xl py-4 font-black text-white text-base shadow-lg" style={{ background: G, fontFamily: D }} onClick={() => nav("today")}>
          Start Adventure →
        </button>
      </div>
    </div>
  );
}

// ─── Search Screen ────────────────────────────────────────────────────────────
function SearchScreen({ onBack, nav }: { onBack: () => void; nav: NavFn }) {
  const [query, setQuery] = useState("");
  const suggestions = [
    { icon: "splash", label: "Splash pads nearby", color: SL },
    { icon: "stroller", label: "Stroller-friendly walks", color: GL },
    { icon: "playground", label: "Best toddler parks", color: YL },
    { icon: "coffee", label: "Walks near coffee", color: OL },
    { icon: "distance", label: "Under 30 minutes", color: LL },
    { icon: "tree", label: "Shady summer walks", color: GL },
  ];
  const recents = ["Bicentennial Park", "Splash pads", "Provo River"];

  return (
    <div className="h-full overflow-y-auto no-scrollbar" style={{ background: BG }}>
      <div className="bg-white px-5 pt-4 pb-4 shadow-sm">
        <div className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{ background: BG }}>
          <Search size={18} style={{ color: LT }} />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Where do you want to explore?" value={query} onChange={e => setQuery(e.target.value)} style={{ fontFamily: B, color: DK }} autoFocus />
          {query && <button onClick={() => setQuery("")}><X size={16} style={{ color: LT }} /></button>}
        </div>
        <button className="flex items-center gap-2 mt-3" onClick={onBack}>
          <ChevronLeft size={16} style={{ color: MD }} />
          <span className="text-sm font-semibold" style={{ color: MD }}>Back</span>
        </button>
      </div>

      <div className="px-5 pt-5">
        {!query && (
          <>
            <p className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Recent Searches</p>
            <div className="space-y-2 mb-6">
              {recents.map(r => (
                <div key={r} className="flex items-center gap-3 py-2 cursor-pointer" onClick={() => setQuery(r)}>
                  <Clock size={14} style={{ color: LT }} />
                  <span className="text-sm" style={{ color: DK }}>{r}</span>
                </div>
              ))}
            </div>
          </>
        )}
        <p className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>
          {query ? "Results" : "Explore ideas"}
        </p>
        {query ? (
          <div className="space-y-3">
            {DESTS.filter(d => d.name.toLowerCase().includes(query.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))).map(d => (
              <div key={d.id} className="flex items-center gap-3 bg-white rounded-2xl p-3 cursor-pointer" onClick={() => nav("dest", { dest: d.id })}>
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-gray-100">
                  <img src={IMG[d.id]} alt={d.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: DK }}>{d.name}</p>
                  <p className="text-xs" style={{ color: MD }}>{d.loc} · {d.dist}</p>
                  <div className="flex gap-1.5 mt-1">
                    {d.tags.slice(0, 1).map(t => <Tag key={t} label={t} bg={GL} fg={GD} />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {suggestions.map(s => (
              <button key={s.label} className="rounded-2xl p-4 text-left" style={{ background: s.color }} onClick={() => setQuery(s.label)}>
                <TIcon name={s.icon} size={24} color={DK} sw={1.5} />
                <p className="text-xs font-bold mt-2 leading-tight" style={{ color: DK }}>{s.label}</p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Filters Screen ───────────────────────────────────────────────────────────
function FiltersScreen({ onBack }: { onBack: () => void }) {
  const [selAges, setSelAges] = useState<string[]>(["toddler"]);
  const [selDist, setSelDist] = useState("0.5–1 mi");
  const [selSurface, setSelSurface] = useState<string[]>(["Paved"]);
  const [selStroller, setSelStroller] = useState("Any stroller");
  const [selAmenities, setSelAmenities] = useState<string[]>(["Playground", "Shade"]);

  const toggle = (arr: string[], setArr: (v: string[]) => void, v: string) =>
    setArr(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

  const amenities = [
    { icon: "playground", label: "Playground" }, { icon: "splash", label: "Splash Pad" },
    { icon: "restroom", label: "Restroom" }, { icon: "changing", label: "Changing Table" },
    { icon: "tree", label: "Shade" }, { icon: "picnic", label: "Picnic Tables" },
    { icon: "food", label: "Food" }, { icon: "coffee", label: "Coffee" },
    { icon: "icecream", label: "Ice Cream" }, { icon: "fountain", label: "Fountain" },
    { icon: "pond", label: "Pond" }, { icon: "beach", label: "Beach" },
    { icon: "paw", label: "Dog Friendly" }, { icon: "parking", label: "Parking" },
  ];

  return (
    <div className="h-full flex flex-col" style={{ background: BG }}>
      <div className="flex items-center justify-between px-5 py-4 bg-white border-b shrink-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <button onClick={onBack}><X size={22} style={{ color: DK }} /></button>
        <h2 className="font-black text-lg" style={{ fontFamily: D, color: DK }}>Filters</h2>
        <button className="text-sm font-bold" style={{ color: G }} onClick={() => { setSelAges([]); setSelDist("0.5–1 mi"); setSelSurface([]); setSelStroller("Any stroller"); setSelAmenities([]); toast("Filters cleared"); }}>Reset</button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-6">
        <div>
          <h3 className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Child Age</h3>
          <div className="grid grid-cols-3 gap-2">
            {AGE_OPTIONS.map(a => {
              const sel = selAges.includes(a.v);
              return (
                <button key={a.v} className="rounded-2xl p-3 text-center transition-all" style={{ background: sel ? G : "white", border: `2px solid ${sel ? G : "transparent"}` }} onClick={() => toggle(selAges, setSelAges, a.v)}>
                  <div className="flex justify-center">
                    <TIcon name={a.icon} size={24} color={sel ? "white" : DK} sw={1.5} />
                  </div>
                  <p className="text-[11px] font-bold mt-1.5 leading-tight" style={{ color: sel ? "white" : DK }}>{a.name}</p>
                  <p className="text-[10px]" style={{ color: sel ? "rgba(255,255,255,0.75)" : LT }}>{a.sub}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Distance</h3>
          <div className="flex flex-wrap gap-2">
            {["Under 0.5 mi", "0.5–1 mi", "1–2 mi", "2–4 mi", "4+ mi"].map(d => (
              <button key={d} className="px-4 py-2 rounded-full text-xs font-bold transition-all" style={{ background: selDist === d ? DK : "white", color: selDist === d ? "white" : DK }} onClick={() => setSelDist(d)}>{d}</button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Surface</h3>
          <div className="flex flex-wrap gap-2">
            {["Paved","Boardwalk","Gravel","Packed Dirt","Trail"].map(s => (
              <button key={s} className="px-4 py-2 rounded-full text-xs font-bold transition-all" style={{ background: selSurface.includes(s) ? DK : "white", color: selSurface.includes(s) ? "white" : DK }} onClick={() => toggle(selSurface, setSelSurface, s)}>{s}</button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Stroller</h3>
          <div className="space-y-2">
            {["Any stroller","Standard stroller","Jogging stroller","No stroller / baby wearing"].map(s => (
              <button key={s} className="w-full flex items-center justify-between rounded-2xl p-4 text-sm font-semibold" style={{ background: selStroller === s ? GL : "white", color: DK }} onClick={() => setSelStroller(s)}>
                {s}
                {selStroller === s && <CheckCircle size={18} style={{ color: G }} />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-black tracking-widest uppercase mb-3" style={{ color: LT }}>Amenities</h3>
          <div className="grid grid-cols-2 gap-2">
            {amenities.map(a => {
              const sel = selAmenities.includes(a.label);
              return (
                <button key={a.label} className="rounded-2xl p-3 flex items-center gap-2.5 text-left transition-all" style={{ background: sel ? GL : "white", border: `2px solid ${sel ? G : "transparent"}` }} onClick={() => toggle(selAmenities, setSelAmenities, a.label)}>
                  <TIcon name={a.icon} size={16} color={sel ? GD : MD} sw={1.6} />
                  <span className="text-xs font-bold" style={{ color: sel ? GD : DK }}>{a.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-5 py-4 bg-white border-t shrink-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <button className="w-full rounded-2xl py-4 font-black text-white text-base shadow-lg" style={{ background: G, fontFamily: D }} onClick={onBack}>
          Show 42 adventures
        </button>
      </div>
    </div>
  );
}

// ─── Adventure Match ──────────────────────────────────────────────────────────
function MatchScreen({ onBack, nav }: { onBack: () => void; nav: NavFn }) {
  const [step, setStep] = useState(1);
  const [selAges, setSelAges] = useState<string[]>([]);
  const [selVibes, setSelVibes] = useState<string[]>([]);
  const [level, setLevel] = useState("");

  const toggle = (arr: string[], setArr: (v: string[]) => void, v: string) =>
    setArr(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);

  if (step === 4) {
    const results = [
      { id: "2", match: 98, reason: "Smooth stroller path, 80% shade, coffee 0.3 miles away and ducks the whole way." },
      { id: "1", match: 94, reason: "Paved loop with playground, changing table, and splash pad 0.2 miles away." },
      { id: "5", match: 91, reason: "Perfect newborn trail — 90% shaded, ultra-smooth, benches every 100 feet." },
    ];
    return (
      <div className="h-full overflow-y-auto no-scrollbar" style={{ background: BG }}>
        <div className="px-5 pt-6 pb-4">
          <button onClick={onBack}><X size={22} style={{ color: DK }} /></button>
          <div className="text-center mt-4 mb-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ background: GL }}>
              <TIcon name="target" size={32} color={G} sw={1.4} />
            </div>
            <h1 className="text-[26px] font-black leading-tight mt-3" style={{ fontFamily: D, color: DK }}>We found your perfect<br />little adventure.</h1>
            <p className="text-sm mt-2" style={{ color: MD }}>Based on your answers, here are your top matches.</p>
          </div>
          <div className="space-y-4">
            {results.map((r, i) => {
              const d = DESTS.find(x => x.id === r.id)!;
              const mc = [G, SK, LA][i];
              return (
                <div key={r.id} className="bg-white rounded-3xl overflow-hidden cursor-pointer shadow-sm" onClick={() => nav("dest", { dest: r.id })}>
                  <div className="h-32 relative bg-gray-100">
                    <img src={IMG[r.id]} alt={d.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)" }} />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black" style={{ background: mc, color: "white", fontFamily: D }}>{r.match}% MATCH</div>
                    <div className="absolute bottom-3 left-4">
                      <p className="text-white font-black text-base" style={{ fontFamily: D }}>{d.name}</p>
                      <p className="text-white/75 text-xs">{d.dist}</p>
                    </div>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-xs leading-relaxed" style={{ color: MD }}>"{r.reason}"</p>
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {d.tags.map(t => <Tag key={t} label={t} bg={GL} fg={GD} />)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="w-full mt-5 mb-4 rounded-2xl py-4 font-black text-sm border-2" style={{ borderColor: "#E5E7EB", color: DK }} onClick={() => setStep(1)}>Try again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col" style={{ background: BG }}>
      <div className="px-5 pt-5 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack}><X size={22} style={{ color: DK }} /></button>
          <span className="text-xs font-bold" style={{ color: MD }}>Step {step} of 3</span>
          <div className="w-6" />
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "#E5E7EB" }}>
          <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${(step / 3) * 100}%`, background: G }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-5 pb-4">
        {step === 1 && (
          <>
            <h1 className="text-[26px] font-black leading-tight mb-1" style={{ fontFamily: D, color: DK }}>How old is your<br />little adventurer?</h1>
            <p className="text-sm mb-5" style={{ color: MD }}>Select all that apply</p>
            <div className="grid grid-cols-2 gap-3">
              {AGE_OPTIONS.map(a => {
                const sel = selAges.includes(a.v);
                return (
                  <button key={a.v} className="rounded-3xl p-4 text-left transition-all" style={{ background: sel ? G : "white", border: `2px solid ${sel ? G : "transparent"}` }} onClick={() => toggle(selAges, setSelAges, a.v)}>
                    <TIcon name={a.icon} size={28} color={sel ? "white" : DK} sw={1.4} />
                    <p className="font-black text-sm mt-2 leading-tight" style={{ color: sel ? "white" : DK, fontFamily: D }}>{a.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: sel ? "rgba(255,255,255,0.75)" : LT }}>{a.sub}</p>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-[26px] font-black leading-tight mb-1" style={{ fontFamily: D, color: DK }}>What's the vibe<br />today?</h1>
            <p className="text-sm mb-5" style={{ color: MD }}>Pick as many as you like</p>
            <div className="grid grid-cols-2 gap-3">
              {VIBE_OPTIONS.map(v => {
                const sel = selVibes.includes(v.v);
                return (
                  <button key={v.v} className="rounded-3xl p-4 text-left transition-all" style={{ background: sel ? DK : "white", border: `2px solid ${sel ? DK : "transparent"}` }} onClick={() => toggle(selVibes, setSelVibes, v.v)}>
                    <TIcon name={v.icon} size={28} color={sel ? "white" : DK} sw={1.4} />
                    <p className="font-black text-sm mt-2" style={{ color: sel ? "white" : DK, fontFamily: D }}>{v.name}</p>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-[26px] font-black leading-tight mb-1" style={{ fontFamily: D, color: DK }}>How adventurous<br />are we feeling?</h1>
            <p className="text-sm mb-5" style={{ color: MD }}>Be honest — no judgment!</p>
            <div className="space-y-3">
              {[
                { v: "easy", icon: "leaf", label: "Quick + easy", sub: "Under 1 mile, familiar spots" },
                { v: "medium", icon: "walk", label: "A little adventure", sub: "1–2 miles, something new" },
                { v: "bold", icon: "mountain", label: "Let's explore", sub: "Longer outing, weekend worthy" },
              ].map(o => {
                const sel = level === o.v;
                return (
                  <button key={o.v} className="w-full rounded-3xl p-5 flex items-center gap-4 text-left transition-all" style={{ background: sel ? G : "white", border: `2px solid ${sel ? G : "transparent"}` }} onClick={() => setLevel(o.v)}>
                    <TIcon name={o.icon} size={28} color={sel ? "white" : DK} sw={1.4} />
                    <div>
                      <p className="font-black text-base" style={{ color: sel ? "white" : DK, fontFamily: D }}>{o.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: sel ? "rgba(255,255,255,0.75)" : LT }}>{o.sub}</p>
                    </div>
                    {sel && <CheckCircle size={20} className="ml-auto" style={{ color: "white" }} />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="px-5 py-4 bg-white border-t shrink-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <button
          className="w-full rounded-2xl py-4 font-black text-white text-base shadow-lg disabled:opacity-40 transition-opacity"
          style={{ background: G, fontFamily: D }}
          disabled={(step === 1 && selAges.length === 0) || (step === 2 && selVibes.length === 0) || (step === 3 && !level)}
          onClick={() => setStep(s => s < 3 ? s + 1 : 4)}
        >
          {step < 3 ? "Continue →" : "Find my adventure →"}
        </button>
      </div>
    </div>
  );
}

// ─── Map Screen ───────────────────────────────────────────────────────────────
function MapScreen({ nav }: { nav: NavFn }) {
  const [selected, setSelected] = useState("1");
  const dest = DESTS.find(d => d.id === selected)!;

  const pins = [
    { id: "1", x: 180, y: 210, color: G,       type: "tree" },
    { id: "2", x: 130, y: 148, color: SK,      type: "waves" },
    { id: "3", x: 235, y: 120, color: SK,      type: "waves" },
    { id: "4", x: 300, y: 168, color: "#8B5CF6", type: "mountain" },
    { id: "5", x: 110, y: 295, color: O,       type: "duck" },
    { id: "6", x: 252, y: 248, color: PK,      type: "splash" },
    { id: "7", x: 72,  y: 315, color: Y,       type: "beach" },
    { id: "8", x: 318, y: 215, color: LA,      type: "leaf" },
  ];

  const filterPills = [
    { icon: "newborn", label: "Newborn" },
    { icon: "stroller", label: "Stroller" },
    { icon: "splash", label: "Splash Pad" },
    { icon: "tree", label: "Shade" },
    { icon: "coffee", label: "Coffee" },
  ];
  const [activeMapFilters, setActiveMapFilters] = useState<string[]>([]);
  const toggleMapFilter = (label: string) =>
    setActiveMapFilters(prev => prev.includes(label) ? prev.filter(x => x !== label) : [...prev, label]);

  return (
    <div className="h-full flex flex-col">
      <div className="px-5 pt-3 pb-3 bg-white border-b shrink-0" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-[10px] tracking-widest uppercase font-semibold" style={{ color: LT }}>Current Location</p>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin size={14} style={{ color: G }} />
              <span className="font-black text-base" style={{ fontFamily: D, color: DK }}>Provo, UT</span>
            </div>
          </div>
          <button className="w-10 h-10 rounded-full flex items-center justify-center shadow-sm" style={{ background: BG }} onClick={() => nav("search")}>
            <Search size={18} style={{ color: DK }} />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {filterPills.map(f => {
            const on = activeMapFilters.includes(f.label);
            return (
              <button key={f.label} className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all" style={{ background: on ? G : GL, color: on ? "white" : GD }} onClick={() => toggleMapFilter(f.label)}>
                <TIcon name={f.icon} size={13} color={on ? "white" : GD} sw={1.8} />
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <svg viewBox="0 0 390 400" className="w-full h-full" style={{ background: "#DDF0E0" }}>
          <rect width="390" height="400" fill="#DDF0E0" />
          <rect x="0" y="170" width="390" height="14" fill="#BFC9B8" rx="2" />
          <rect x="0" y="245" width="390" height="10" fill="#BFC9B8" rx="2" />
          <rect x="145" y="0" width="12" height="400" fill="#BFC9B8" rx="2" />
          <rect x="255" y="0" width="10" height="400" fill="#BFC9B8" rx="2" />
          <text x="68" y="165" textAnchor="middle" fill="#8FA68A" fontSize="9" fontWeight="700">University Ave</text>
          <text x="320" y="165" textAnchor="middle" fill="#8FA68A" fontSize="9" fontWeight="700">700 N</text>
          <ellipse cx="180" cy="210" rx="38" ry="28" fill="#B8E4BE" opacity="0.9" />
          <ellipse cx="130" cy="140" rx="26" ry="20" fill="#B8E4BE" opacity="0.9" />
          <ellipse cx="252" cy="248" rx="32" ry="22" fill="#B8E4BE" opacity="0.9" />
          <ellipse cx="300" cy="165" rx="30" ry="22" fill="#C0D5B8" opacity="0.8" />
          <path d="M 0 128 Q 70 135 130 148 Q 185 160 240 148 Q 295 136 390 140" stroke="#7EC8E3" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.8" />
          <path d="M 0 131 Q 70 138 130 151 Q 185 163 240 151 Q 295 139 390 143" stroke="#A8D8EA" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5" />
          <ellipse cx="72" cy="315" rx="58" ry="36" fill="#A8D8EA" opacity="0.75" />
          <text x="72" y="319" textAnchor="middle" fill="#5CA8C8" fontSize="10" fontWeight="700">Utah Lake</text>
          {pins.map(p => {
            const isSel = selected === p.id;
            return (
              <g key={p.id} onClick={() => setSelected(p.id)} style={{ cursor: "pointer" }}>
                {isSel && <circle cx={p.x} cy={p.y} r="26" fill={p.color} opacity="0.22" />}
                <circle cx={p.x} cy={p.y} r={isSel ? 21 : 16} fill={p.color} stroke="white" strokeWidth="2.5" style={{ filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.25))" }} />
                <g transform={`translate(${p.x}, ${p.y})`}>
                  <PinShape type={p.type} />
                </g>
              </g>
            );
          })}
        </svg>

        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-4 cursor-pointer" onClick={() => nav("dest", { dest: dest.id })}>
          <div className="flex gap-3 items-start">
            <div className="w-[72px] h-[72px] rounded-2xl overflow-hidden shrink-0 bg-gray-100">
              <img src={IMG[dest.id]} alt={dest.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: O }}>{dest.sub}</p>
              <h3 className="font-black text-base leading-tight mt-0.5" style={{ fontFamily: D, color: DK }}>{dest.name}</h3>
              <p className="text-xs mt-1" style={{ color: MD }}>{dest.dist} · {dest.walkDist}</p>
              <div className="flex gap-1.5 mt-1.5 flex-wrap">
                {dest.tags.slice(0, 2).map(t => <Tag key={t} label={t} bg={GL} fg={GD} />)}
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-3">
            {pins.slice(0, 5).map(p => (
              <button key={p.id} className="rounded-full transition-all" style={{ width: selected === p.id ? 18 : 6, height: 6, background: selected === p.id ? G : "#D1D5DB" }} onClick={e => { e.stopPropagation(); setSelected(p.id); }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Saved Screen ─────────────────────────────────────────────────────────────
function SavedScreen({ nav }: { nav: NavFn }) {
  return (
    <div className="h-full overflow-y-auto no-scrollbar" style={{ background: BG }}>
      <div className="px-5 pt-5 pb-2">
        <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: G }}>YOUR LIBRARY</p>
        <h1 className="text-[30px] font-black leading-tight mt-1" style={{ fontFamily: D, color: DK }}>Adventures<br />for later.</h1>
      </div>
      <div className="grid grid-cols-2 gap-3 px-5 mt-4 pb-6">
        {COLLECTIONS.map(c => (
          <div key={c.id} className="rounded-3xl overflow-hidden cursor-pointer shadow-sm" style={{ background: c.color }} onClick={() => nav("collection", { coll: c.id })}>
            <div className="h-28 relative overflow-hidden">
              {c.ids.slice(0, 2).map((id, i) => (
                <img key={id} src={IMG[id]} alt="" className="absolute top-0 h-full w-1/2 object-cover" style={{ left: i === 0 ? 0 : "50%", opacity: i === 0 ? 1 : 0.8 }} />
              ))}
              <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 40%, ${c.color} 100%)` }} />
            </div>
            <div className="px-3 pb-4 pt-1">
              <TIcon name={c.icon} size={24} color={DK} sw={1.5} />
              <p className="font-black text-sm mt-1.5" style={{ fontFamily: D, color: DK }}>{c.name}</p>
              <p className="text-xs" style={{ color: MD }}>{c.count} adventures</p>
            </div>
          </div>
        ))}
        <button className="rounded-3xl border-2 border-dashed flex flex-col items-center justify-center py-10 gap-2" style={{ borderColor: "#D1D5DB" }} onClick={() => toast("Collections coming soon — organize your saves!")}>
          <Plus size={24} style={{ color: LT }} />
          <span className="text-xs font-bold" style={{ color: LT }}>New collection</span>
        </button>
      </div>
    </div>
  );
}

// ─── Collection Detail ────────────────────────────────────────────────────────
function CollectionScreen({ collId, onBack, nav }: { collId: string; onBack: () => void; nav: NavFn }) {
  const c = COLLECTIONS.find(x => x.id === collId)!;
  const dests = c.ids.map(id => DESTS.find(d => d.id === id)!).filter(Boolean);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-white">
      <div className="relative h-40" style={{ background: c.color }}>
        <button className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.12)" }} onClick={onBack}>
          <ChevronLeft size={22} style={{ color: DK }} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <TIcon name={c.icon} size={32} color={DK} sw={1.4} />
          <h1 className="text-[26px] font-black mt-2" style={{ fontFamily: D, color: DK }}>{c.name}</h1>
          <p className="text-sm" style={{ color: MD }}>{c.count} adventures saved</p>
        </div>
      </div>

      <div className="flex gap-3 px-5 py-4">
        <button className="flex-1 rounded-2xl py-3 text-sm font-bold border" style={{ borderColor: "#E5E7EB", color: DK }} onClick={() => toast("Link copied to clipboard!")}>Share Collection</button>
        <button className="flex-1 rounded-2xl py-3 text-sm font-bold border" style={{ borderColor: "#E5E7EB", color: DK }} onClick={() => toast("Edit collection coming soon!")}>Edit</button>
        <button className="w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0" style={{ borderColor: "#E5E7EB" }} onClick={() => toast("Browse adventures to add them here!")}>
          <Plus size={18} style={{ color: DK }} />
        </button>
      </div>

      <div className="px-5 space-y-3 pb-8">
        {dests.map(d => (
          <div key={d.id} className="flex items-center gap-3 rounded-2xl p-3 cursor-pointer shadow-sm bg-white" style={{ border: "1px solid rgba(0,0,0,0.06)" }} onClick={() => nav("dest", { dest: d.id })}>
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-100">
              <img src={IMG[d.id]} alt={d.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm" style={{ fontFamily: D, color: DK }}>{d.name}</p>
              <p className="text-xs" style={{ color: MD }}>{d.loc} · {d.dist}</p>
              <div className="flex gap-1.5 mt-1.5 flex-wrap">
                {d.tags.slice(0, 1).map(t => <Tag key={t} label={t} bg={GL} fg={GD} />)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Social Screen ────────────────────────────────────────────────────────────
function SocialScreen({ nav }: { nav: NavFn }) {
  const [liked, setLiked] = useState<Set<string>>(new Set());

  return (
    <div className="h-full overflow-y-auto no-scrollbar" style={{ background: BG }}>
      <div className="px-5 pt-5 pb-2 bg-white border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
        <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: G }}>COMMUNITY</p>
        <h1 className="text-[26px] font-black leading-tight mt-1" style={{ fontFamily: D, color: DK }}>What parents are<br />loving nearby.</h1>
      </div>

      <div className="px-5 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[18px] font-black" style={{ fontFamily: D, color: DK }}>Walking groups</h2>
          <button className="text-xs font-bold" style={{ color: G }} onClick={() => toast("Browse all local walking groups coming soon!")}>See all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 mb-5">
          {GROUPS.map(g => (
            <div key={g.id} className="shrink-0 w-[220px] rounded-3xl p-4 cursor-pointer bg-white shadow-sm" onClick={() => nav("group", { group: g.id })}>
              <div className="flex items-center gap-2 mb-3">
                <img src={g.av} alt={g.org} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-xs font-bold" style={{ color: MD }}>{g.org}</span>
              </div>
              <p className="font-black text-sm leading-tight" style={{ fontFamily: D, color: DK }}>{g.name}</p>
              <p className="text-xs mt-1 font-bold" style={{ color: G }}>{g.day} · {g.time}</p>
              <p className="text-xs mt-0.5" style={{ color: MD }}>{g.n} parents joining</p>
              <p className="text-xs" style={{ color: MD }}>{g.dist} · {g.ages}</p>
              <button className="w-full mt-3 rounded-xl py-2 text-xs font-black" style={{ background: G, color: "white", fontFamily: D }} onClick={e => e.stopPropagation()}>Join Walk</button>
            </div>
          ))}
        </div>

        <h2 className="text-[18px] font-black mb-3" style={{ fontFamily: D, color: DK }}>Recent activity</h2>
        <div className="space-y-3 pb-6">
          {SOCIAL.map(p => (
            <div key={p.id} className="bg-white rounded-3xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                {p.av ? (
                  <img src={p.av} alt={p.user} className="w-10 h-10 rounded-full object-cover shrink-0" />
                ) : (
                  <div className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center" style={{ background: GL }}>
                    <TIcon name="sprout" size={18} color={GD} sw={1.6} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug" style={{ color: DK }}>
                    <span className="font-bold">{p.user} </span>{p.action}
                  </p>
                  <button className="text-xs font-bold mt-0.5" style={{ color: G }} onClick={() => nav("dest", { dest: DESTS.find(d => d.name === p.dest)?.id || "1" })}>
                    {p.dest} →
                  </button>
                  <p className="text-[11px] mt-0.5" style={{ color: LT }}>{p.time}</p>
                </div>
              </div>
              {p.photo && (
                <div className="mt-3 rounded-2xl overflow-hidden h-36 bg-gray-100">
                  <img src={p.photo} alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex items-center gap-4 mt-3 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                <button className="flex items-center gap-1.5 text-xs font-bold" style={{ color: liked.has(p.id) ? G : LT }} onClick={() => setLiked(prev => { const n = new Set(prev); n.has(p.id) ? n.delete(p.id) : n.add(p.id); return n; })}>
                  <ThumbsUp size={14} fill={liked.has(p.id) ? G : "none"} />
                  {p.likes + (liked.has(p.id) ? 1 : 0)}
                </button>
                <button className="flex items-center gap-1.5 text-xs font-bold" style={{ color: LT }} onClick={() => toast("Comments coming soon!")}>
                  <MessageCircle size={14} /> {p.comments}
                </button>
                <button className="flex items-center gap-1.5 text-xs font-bold" style={{ color: LT }} onClick={() => toast("Saved to your library!")}>
                  <Bookmark size={14} /> Save
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Walking Group Detail ─────────────────────────────────────────────────────
function GroupScreen({ groupId, onBack }: { groupId: string; onBack: () => void }) {
  const g = GROUPS.find(x => x.id === groupId) || GROUPS[0];
  const [joined, setJoined] = useState(false);

  const info = [
    { icon: "calendar", l: "When", v: `${g.day} · ${g.time}` },
    { icon: "people", l: "Joining", v: `${g.n} parents` },
    { icon: "distance", l: "Distance", v: g.dist },
    { icon: "walk", l: "Ages", v: g.ages },
  ];

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-white">
      <div className="px-5 pt-4 pb-5" style={{ background: GL }}>
        <button className="mb-4" onClick={onBack}><ChevronLeft size={22} style={{ color: DK }} /></button>
        <p className="text-[10px] font-black tracking-widest uppercase" style={{ color: G }}>WALKING GROUP</p>
        <h1 className="text-[24px] font-black leading-tight mt-1" style={{ fontFamily: D, color: DK }}>{g.name}</h1>
        <div className="flex items-center gap-2 mt-2">
          <img src={g.av} alt={g.org} className="w-8 h-8 rounded-full object-cover" />
          <span className="text-sm font-semibold" style={{ color: MD }}>Organized by {g.org}</span>
        </div>
      </div>

      <div className="px-5 py-5 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {info.map(s => (
            <div key={s.l} className="rounded-2xl p-4" style={{ background: BG }}>
              <TIcon name={s.icon} size={22} color={G} sw={1.5} />
              <p className="text-[11px] font-bold mt-2" style={{ color: LT }}>{s.l}</p>
              <p className="text-sm font-bold" style={{ color: DK }}>{s.v}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-[18px] font-black mb-3" style={{ fontFamily: D, color: DK }}>Group chat preview</h2>
          <div className="rounded-2xl p-4 space-y-3" style={{ background: BG }}>
            <div className="text-center text-xs mb-2" style={{ color: LT }}>Join to see full chat</div>
            {[
              { user: g.org, av: g.av, msg: "See everyone soon! Bring sunscreen", time: "2h ago" },
              { user: "Jessica T.", av: "https://i.pravatar.cc/32?img=3", msg: "So excited! First walk with baby James", time: "1h ago" },
            ].map((m, i) => (
              <div key={i} className="flex items-start gap-2">
                <img src={m.av} alt={m.user} className="w-7 h-7 rounded-full object-cover shrink-0" />
                <div className="flex-1">
                  <span className="text-[11px] font-bold" style={{ color: DK }}>{m.user} </span>
                  <span className="text-[11px]" style={{ color: LT }}>{m.time}</span>
                  <p className="text-xs mt-0.5" style={{ color: DK }}>{m.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full rounded-2xl py-4 font-black text-base shadow-lg" style={{ background: joined ? MD : G, color: "white", fontFamily: D }} onClick={() => setJoined(v => !v)}>
          {joined ? "✓ You're going! Leave Walk" : "Join Walk →"}
        </button>
      </div>
    </div>
  );
}

// ─── Profile Screen ───────────────────────────────────────────────────────────
function ProfileScreen() {
  const prefs = [
    { icon: "stroller", l: "Standard stroller" },
    { icon: "tree", l: "Prefers shaded walks" },
    { icon: "distance", l: "Usually walks 1–2 miles" },
  ];

  return (
    <div className="h-full overflow-y-auto no-scrollbar" style={{ background: BG }}>
      <div className="bg-white px-5 pt-5 pb-5">
        <h1 className="text-[26px] font-black" style={{ fontFamily: D, color: DK }}>Your Profile</h1>
        <div className="flex items-center gap-4 mt-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200 shrink-0 shadow-md">
            <img src="https://i.pravatar.cc/128?img=47" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-black" style={{ fontFamily: D, color: DK }}>Sarah Johnson</h2>
            <div className="flex items-center gap-1 mt-1">
              <MapPin size={12} style={{ color: G }} />
              <span className="text-xs font-semibold" style={{ color: MD }}>Provo, UT</span>
            </div>
          </div>
          <button className="ml-auto px-3 py-1.5 rounded-full text-xs font-bold border" style={{ borderColor: "#E5E7EB", color: DK }} onClick={() => toast("Edit profile coming soon!")}>Edit</button>
        </div>
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[{ v: "24", l: "Places\nVisited" }, { v: "11", l: "Reviews\nWritten" }, { v: "8", l: "Saved\nCollections" }].map(s => (
            <div key={s.l} className="rounded-2xl p-3 text-center" style={{ background: GL }}>
              <p className="text-[28px] font-black leading-none" style={{ fontFamily: D, color: G }}>{s.v}</p>
              <p className="text-[11px] font-semibold mt-1 whitespace-pre-line leading-tight" style={{ color: GD }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[18px] font-black" style={{ fontFamily: D, color: DK }}>Little adventurers</h2>
          <button className="flex items-center gap-1 text-xs font-bold" style={{ color: G }} onClick={() => toast("Add another little adventurer!")}>
            <Plus size={14} /> Add child
          </button>
        </div>
        <div className="flex gap-3">
          <div className="flex-1 rounded-2xl p-4" style={{ background: SL }}>
            <TIcon name="bear" size={28} color={SK} sw={1.4} />
            <p className="font-black text-sm mt-2" style={{ fontFamily: D, color: DK }}>Marshall</p>
            <p className="text-xs" style={{ color: MD }}>5 months · Stroller</p>
          </div>
          <button className="flex-1 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-1 py-4" style={{ borderColor: "#D1D5DB" }} onClick={() => toast("Add another little adventurer!")}>
            <Plus size={20} style={{ color: LT }} />
            <span className="text-xs font-semibold" style={{ color: LT }}>Add child</span>
          </button>
        </div>
      </div>

      <div className="px-5 mt-5">
        <h2 className="text-[18px] font-black mb-3" style={{ fontFamily: D, color: DK }}>Your preferences</h2>
        <div className="space-y-2">
          {prefs.map(p => (
            <button key={p.l} className="w-full flex items-center gap-3 rounded-2xl p-4 bg-white" onClick={() => toast(`Update "${p.l}" preference coming soon!`)}>
              <TIcon name={p.icon} size={20} color={G} sw={1.6} />
              <span className="text-sm font-medium" style={{ color: DK }}>{p.l}</span>
              <ChevronRight size={16} className="ml-auto" style={{ color: LT }} />
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-4 pb-8">
        <h2 className="text-[18px] font-black mb-3" style={{ fontFamily: D, color: DK }}>Settings</h2>
        <div className="space-y-2">
          {[
            { label: "Account Settings", msg: "Account settings coming soon!" },
            { label: "Notification Preferences", msg: "Notification preferences coming soon!" },
            { label: "Privacy", msg: "Privacy settings coming soon!" },
            { label: "Help & Support", msg: "Visit trailtots.app/help for support" },
          ].map(s => (
            <button key={s.label} className="w-full flex items-center justify-between rounded-2xl p-4 bg-white" onClick={() => toast(s.msg)}>
              <span className="text-sm font-medium" style={{ color: DK }}>{s.label}</span>
              <ChevronRight size={16} style={{ color: LT }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Today's Adventure ────────────────────────────────────────────────────────
const TODAY_PLANS = [
  {
    destId: "2", name: "Riverside Greenway", meta: "1.2 miles · 45 minutes · Smooth paved path",
    itinerary: [
      { time: "10:30", icon: "parking",    title: "Park at Riverside Greenway",  detail: "Freedom Park lot — free parking",          bg: GL },
      { time: "10:40", icon: "walk",       title: "1.2-mile stroller walk",      detail: "Along the Provo River, fully paved",       bg: SL },
      { time: "11:10", icon: "playground", title: "Playground stop",             detail: "Kids playground at mile marker 0.8",       bg: YL },
      { time: "11:40", icon: "coffee",     title: "Walk to Little Bear Café",    detail: "0.2 mi — grab a latte, highchairs avail",  bg: OL },
      { time: "12:00", icon: "home",       title: "Head home for nap",           detail: "Perfect timing for Marshall's 12pm sleep", bg: LL },
    ],
  },
  {
    destId: "1", name: "Bicentennial Park Loop", meta: "1.2 miles · 35 minutes · Paved loop",
    itinerary: [
      { time: "10:00", icon: "parking",    title: "Park at Bicentennial Park",   detail: "North lot, free parking",                  bg: GL },
      { time: "10:10", icon: "walk",       title: "Paved loop walk",             detail: "Smooth path, great for stroller naps",     bg: SL },
      { time: "10:40", icon: "splash",     title: "Splash pad visit",            detail: "0.2 mi from the trailhead",                bg: SL },
      { time: "11:10", icon: "coffee",     title: "Little Bear Café",            detail: "0.3 mi walk, grab that latte",             bg: OL },
      { time: "11:30", icon: "home",       title: "Head home",                   detail: "Great timing for the midday nap",          bg: LL },
    ],
  },
  {
    destId: "5", name: "Nunley's Pond Trail", meta: "0.6 miles · 20 minutes · Perfectly flat",
    itinerary: [
      { time: "09:30", icon: "parking",    title: "Park at Nunley's Pond",       detail: "Small lot, arrive early on weekends",      bg: GL },
      { time: "09:40", icon: "walk",       title: "Pond loop stroll",            detail: "Smooth, flat, ultra easy for a newborn",   bg: SL },
      { time: "10:00", icon: "duck",       title: "Duck watch break",            detail: "Benches every 100 ft for nursing",         bg: YL },
      { time: "10:20", icon: "walk",       title: "Second loop if you want it",  detail: "Or just hang out — no pressure!",          bg: GL },
      { time: "10:40", icon: "home",       title: "Home before it gets warm",    detail: "Back just in time for the 11am nap",       bg: LL },
    ],
  },
];

function TodayScreen({ nav }: { nav: NavFn }) {
  const [planIdx, setPlanIdx] = useState(0);
  const plan = TODAY_PLANS[planIdx];
  const { itinerary } = plan;

  return (
    <div className="h-full overflow-y-auto no-scrollbar" style={{ background: DK }}>
      <div className="px-5 pt-5 pb-6">
        <button onClick={() => nav("home")} className="mb-4">
          <ChevronLeft size={22} style={{ color: "rgba(255,255,255,0.6)" }} />
        </button>
        <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full" style={{ background: G, color: "white" }}>
          TODAY · SATURDAY · 74°F
        </span>
        <h1 className="text-[34px] font-black leading-tight text-white mt-3" style={{ fontFamily: D }}>We planned<br />your afternoon.</h1>
        <p className="text-sm mt-2 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
          Based on Marshall (5 months), your standard stroller, and today's weather.
        </p>
        <div className="mt-4 rounded-3xl overflow-hidden relative cursor-pointer" style={{ height: 136 }} onClick={() => nav("dest", { dest: plan.destId })}>
          <img src={IMG[plan.destId]} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(34,197,94,0.65) 0%, rgba(26,31,27,0.5) 100%)" }} />
          <div className="absolute inset-0 p-4 flex flex-col justify-end">
            <p className="text-white font-black text-lg leading-tight" style={{ fontFamily: D }}>{plan.name}</p>
            <p className="text-white/75 text-xs mt-0.5">{plan.meta}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-[32px] px-5 pt-6 pb-8" style={{ minHeight: 400 }}>
        <h2 className="text-[20px] font-black" style={{ fontFamily: D, color: DK }}>Your afternoon plan</h2>
        <div className="mt-4 relative">
          <div className="absolute left-[26px] top-8 bottom-8 w-0.5" style={{ background: "#E5E7EB" }} />
          <div className="space-y-3">
            {itinerary.map((item, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="flex flex-col items-center shrink-0 w-[52px]">
                  <p className="text-[11px] font-bold" style={{ color: MD }}>{item.time}</p>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center mt-1 z-10 shrink-0" style={{ background: item.bg }}>
                    <TIcon name={item.icon} size={16} color={DK} sw={1.8} />
                  </div>
                </div>
                <div className="flex-1 rounded-2xl p-3.5 mt-4" style={{ background: item.bg }}>
                  <p className="font-black text-sm" style={{ fontFamily: D, color: DK }}>{item.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: MD }}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="w-full mt-6 rounded-2xl py-4 font-black text-white text-base shadow-lg" style={{ background: G, fontFamily: D }} onClick={() => nav("dest", { dest: plan.destId })}>
          Start Adventure →
        </button>
        <button className="w-full mt-3 rounded-2xl py-4 font-bold text-base border-2" style={{ color: DK, borderColor: "#E5E7EB" }} onClick={() => setPlanIdx(i => (i + 1) % TODAY_PLANS.length)}>
          Give me another
        </button>
      </div>
    </div>
  );
}

// ─── Splash Screen ───────────────────────────────────────────────────────────
function SplashScreen({ onDone }: { onDone: () => void }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 2400);
    const t2 = setTimeout(onDone, 2900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  function dismiss() { setFading(true); setTimeout(onDone, 500); }

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center cursor-pointer"
      style={{ background: G, transition: "opacity 0.5s ease", opacity: fading ? 0 : 1 }}
      onClick={dismiss}
    >
      {/* Custom mark — trail + stroller scene */}
      <div style={{ animation: "splashPop 0.65s cubic-bezier(0.34,1.56,0.64,1) 0.05s both" }}>
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
          {/* Soft glow rings */}
          <circle cx="48" cy="48" r="46" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="48" r="36" fill="rgba(255,255,255,0.1)" />
          <circle cx="48" cy="48" r="26" fill="rgba(255,255,255,0.12)" />
          {/* Dotted trail */}
          <path d="M48 82 Q34 66 48 52 Q62 38 48 24" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeDasharray="4,4" strokeLinecap="round" />
          {/* Stroller (top of trail) */}
          <g transform="translate(32, 14)" stroke="white" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6l5 10h10l3-10" strokeWidth="2.2" />
            <path d="M3 6H0.5" strokeWidth="2.2" />
            <circle cx="8" cy="18.5" r="3" strokeWidth="2" />
            <circle cx="16" cy="18.5" r="3" strokeWidth="2" />
            <path d="M3 11Q8 8 18 12" strokeWidth="1.6" />
          </g>
          {/* Tree left */}
          <g transform="translate(11, 42)" fill="rgba(255,255,255,0.65)">
            <polygon points="9,0 17,11 1,11" />
            <polygon points="9,8 16,17 2,17" />
            <rect x="7" y="17" width="4" height="7" rx="1" />
          </g>
          {/* Tree right */}
          <g transform="translate(62, 46)" fill="rgba(255,255,255,0.65)">
            <polygon points="8,0 15,10 1,10" />
            <polygon points="8,7 14,15 2,15" />
            <rect x="6" y="15" width="4" height="6" rx="1" />
          </g>
          {/* Footprint dots */}
          <circle cx="44" cy="66" r="2.5" fill="rgba(255,255,255,0.5)" />
          <circle cx="52" cy="75" r="2.5" fill="rgba(255,255,255,0.5)" />
        </svg>
      </div>

      {/* Wordmark */}
      <div style={{ animation: "splashUp 0.55s ease 0.35s both", textAlign: "center", marginTop: 22 }}>
        <h1 style={{ fontFamily: D, fontSize: 54, fontWeight: 900, color: "white", lineHeight: 1, letterSpacing: -1.5, margin: 0 }}>
          Trail Tots
        </h1>
      </div>

      {/* Tagline */}
      <div style={{ animation: "splashUp 0.55s ease 0.6s both", textAlign: "center", marginTop: 10 }}>
        <p style={{ fontFamily: B, fontSize: 14, color: "rgba(255,255,255,0.72)", fontWeight: 500, margin: 0 }}>
          Little adventures, right this way.
        </p>
      </div>

      {/* Bottom label */}
      <div style={{ position: "absolute", bottom: 48, animation: "splashUp 0.55s ease 0.85s both" }}>
        <p style={{ fontFamily: B, fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}>
          For parents + little explorers
        </p>
      </div>
    </div>
  );
}

// ─── Bottom Navigation ────────────────────────────────────────────────────────
function BottomNav({ tab, changeTab }: { tab: string; changeTab: (t: string) => void }) {
  const tabs = [
    { id: "discover", label: "Discover", Icon: Home },
    { id: "map",      label: "Map",      Icon: Navigation },
    { id: "saved",    label: "Saved",    Icon: Bookmark },
    { id: "social",   label: "Social",   Icon: Users },
    { id: "profile",  label: "Profile",  Icon: User },
  ];

  return (
    <div className="shrink-0 flex items-center justify-around px-2 border-t" style={{ height: 80, background: "white", borderColor: "rgba(0,0,0,0.08)" }}>
      {tabs.map(({ id, label, Icon }) => {
        const active = tab === id;
        return (
          <button key={id} className="flex flex-col items-center justify-center gap-1 flex-1 h-full" onClick={() => changeTab(id)}>
            <Icon size={20} style={{ color: active ? G : LT }} strokeWidth={active ? 2.5 : 1.8} />
            <span className="text-[10px] font-bold tracking-wide" style={{ color: active ? G : LT }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("discover");
  const [screen, setScreen] = useState("home");
  const [destId, setDestId] = useState("1");
  const [collId, setCollId] = useState("1");
  const [groupId, setGroupId] = useState("1");
  const [saved, setSaved] = useState<Set<string>>(new Set(["2", "5"]));
  const [showSplash, setShowSplash] = useState(true);

  function nav(s: string, params?: { dest?: string; coll?: string; group?: string }) {
    setScreen(s);
    if (params?.dest) setDestId(params.dest);
    if (params?.coll) setCollId(params.coll);
    if (params?.group) setGroupId(params.group);
  }

  function changeTab(t: string) {
    setTab(t);
    const map: Record<string, string> = { discover: "home", map: "map", saved: "saved", social: "social", profile: "profile" };
    setScreen(map[t] || "home");
  }

  function toggleSave(id: string) {
    setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }

  function renderScreen() {
    switch (screen) {
      case "home":       return <DiscoverScreen nav={nav} saved={saved} toggleSave={toggleSave} />;
      case "dest":       return <DestScreen destId={destId} onBack={() => nav("home")} saved={saved} toggleSave={toggleSave} nav={nav} />;
      case "search":     return <SearchScreen onBack={() => nav("home")} nav={nav} />;
      case "filters":    return <FiltersScreen onBack={() => nav("home")} />;
      case "match":      return <MatchScreen onBack={() => nav("home")} nav={nav} />;
      case "map":        return <MapScreen nav={nav} />;
      case "saved":      return <SavedScreen nav={nav} />;
      case "collection": return <CollectionScreen collId={collId} onBack={() => nav("saved")} nav={nav} />;
      case "social":     return <SocialScreen nav={nav} />;
      case "group":      return <GroupScreen groupId={groupId} onBack={() => nav("social")} />;
      case "profile":    return <ProfileScreen />;
      case "today":      return <TodayScreen nav={nav} />;
      default:           return <DiscoverScreen nav={nav} saved={saved} toggleSave={toggleSave} />;
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-10" style={{ background: "linear-gradient(145deg, #e8f5e9 0%, #f3e5f5 40%, #e0f7fa 100%)", fontFamily: B }}>
      <div className="relative flex flex-col overflow-hidden" style={{ width: 390, height: 844, borderRadius: 50, boxShadow: "0 40px 80px rgba(0,0,0,0.35), 0 0 0 10px #1A1F1B, inset 0 0 0 1px rgba(255,255,255,0.1)", background: BG }}>
        {/* Dynamic island */}
        <div className="absolute z-50" style={{ top: 12, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, borderRadius: 20, background: "#0A0A0A" }} />

        {/* Status bar */}
        <div className="shrink-0 flex items-end justify-between px-7 pb-2 z-40 bg-white" style={{ height: 52 }}>
          <span className="text-[14px] font-black" style={{ fontFamily: D, color: DK }}>9:41</span>
          <div className="flex items-center gap-1.5">
            <svg width="17" height="12" viewBox="0 0 17 12">
              <rect x="0" y="7" width="3" height="5" rx="1" fill={DK} />
              <rect x="4.5" y="4.5" width="3" height="7.5" rx="1" fill={DK} />
              <rect x="9" y="2" width="3" height="10" rx="1" fill={DK} />
              <rect x="13.5" y="0" width="3" height="12" rx="1" fill={DK} />
            </svg>
            <svg width="16" height="13" viewBox="0 0 16 13">
              <circle cx="8" cy="11.5" r="1.5" fill={DK} />
              <path d="M4.5 8C5.8 6.7 6.8 6 8 6s2.2.7 3.5 2" stroke={DK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M1.5 5C3.5 3 5.6 1.5 8 1.5S12.5 3 14.5 5" stroke={DK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
            <svg width="26" height="13" viewBox="0 0 26 13">
              <rect x="0.5" y="1.5" width="21" height="10" rx="3" stroke={DK} strokeWidth="1.2" fill="none" />
              <rect x="2" y="3" width="16" height="7" rx="2" fill={DK} />
              <path d="M23 4.5v4" stroke={DK} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Screen content */}
        <div className="flex-1 overflow-hidden">{renderScreen()}</div>

        {/* Bottom nav */}
        <BottomNav tab={tab} changeTab={changeTab} />

        {/* Splash */}
        {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      </div>

      <Toaster position="top-center" toastOptions={{ style: { fontFamily: B, fontSize: 13, borderRadius: 16 } }} />
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes splashPop {
          from { opacity: 0; transform: scale(0.65); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes splashUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
