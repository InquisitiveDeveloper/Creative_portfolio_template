export interface Project {
  id: number;
  name: string;
  category: string;
  year: string;
  description: string;
  gradient: string;
  size: "normal" | "large";
}

export const projects: Project[] = [
  { id: 1, name: "Luminary Brand", category: "Branding", year: "2024", description: "Complete brand identity for a luxury wellness startup.", gradient: "from-rose-500 to-orange-400", size: "large" },
  { id: 2, name: "Nebula Dashboard", category: "Web Design", year: "2024", description: "Data visualization platform for space research.", gradient: "from-violet-500 to-purple-400", size: "normal" },
  { id: 3, name: "Pulse Fitness App", category: "App Design", year: "2023", description: "Health tracking app with gamification elements.", gradient: "from-emerald-500 to-teal-400", size: "normal" },
  { id: 4, name: "Ethereal Fashion", category: "Photography", year: "2023", description: "Editorial campaign for avant-garde fashion house.", gradient: "from-pink-500 to-rose-400", size: "large" },
  { id: 5, name: "Kinetic Rebrand", category: "Motion", year: "2023", description: "Dynamic brand animation system for tech company.", gradient: "from-blue-500 to-cyan-400", size: "normal" },
  { id: 6, name: "Vertex Platform", category: "3D", year: "2024", description: "Interactive 3D product configurator for e-commerce.", gradient: "from-amber-500 to-yellow-400", size: "normal" },
];

export const team = [
  { name: "Maya Chen", role: "Creative Director", funFact: "Collects vintage typewriters" },
  { name: "James Park", role: "Lead Designer", funFact: "Former street artist" },
  { name: "Sofia Rivera", role: "UX Strategist", funFact: "Certified sommelier" },
  { name: "Alex Kim", role: "Motion Designer", funFact: "Amateur astronomer" },
  { name: "Liam O'Brien", role: "Developer", funFact: "Competitive surfer" },
  { name: "Zara Ahmed", role: "Brand Strategist", funFact: "Published poet" },
];

export const services = [
  { number: "01", title: "Brand Identity", description: "We craft distinctive brand identities that resonate with your audience and stand the test of time." },
  { number: "02", title: "Web Development", description: "Beautiful, performant websites that push creative boundaries while delivering results." },
  { number: "03", title: "UI/UX Design", description: "User experiences that delight and convert, backed by research and refined through iteration." },
  { number: "04", title: "Motion Design", description: "Dynamic animations and video content that bring your brand story to life." },
];
