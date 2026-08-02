import {
  Heart,
  Leaf,
  PackageCheck,
  Recycle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
} from "lucide-react";

export const impact = [
  { value: 12, suffix: "K+", label: "Trees saved", icon: Sprout },
  { value: 18, suffix: "T", label: "Plastic reduced", icon: Recycle },
  { value: 48, suffix: "K+", label: "Eco products sold", icon: ShoppingBag },
  { value: 32, suffix: "%", label: "Lower carbon footprint", icon: Leaf },
];

export const testimonials = [
  {
    quote:
      "The Ganesh murti feels so pure and beautifully made. Knowing it returns gently to the earth makes our visarjan truly meaningful.",
    name: "Meera Joshi",
    city: "Pune",
  },
  {
    quote:
      "I switched to Neevar dhoop for my morning puja. The fragrance is naturally subtle, and the packaging is thoughtful too.",
    name: "Arjun Mehta",
    city: "Jaipur",
  },
  {
    quote:
      "The eco planters are lovely. They look artisanal in my balcony and I appreciate the traditional craft behind each piece.",
    name: "Ananya Rao",
    city: "Bengaluru",
  },
];

export const values = [
  { icon: Leaf, title: "Eco-friendly", text: "Rooted in mindful choices" },
  { icon: Recycle, title: "Biodegradable", text: "Returns gently to nature" },
  { icon: Sparkles, title: "Chemical-free", text: "Pure, natural ingredients" },
  { icon: Heart, title: "Made with care", text: "Handcrafted by artisans" },
];

export const trustItems = [
  { icon: Truck, title: "Pan-India delivery", text: "Packed safely for every order" },
  { icon: ShieldCheck, title: "Pure ingredients", text: "Natural, mindful materials" },
  { icon: Sparkles, title: "Gift ready", text: "Thoughtful ritual-ready sets" },
  { icon: PackageCheck, title: "Careful dispatch", text: "Quality checked before shipping" },
];

export const journalPosts = [
  { tag: "Tradition", title: "Why cow dung has always been sacred in Indian homes", date: "May 12, 2026", slug: "cow-dung-sacred-indian-homes" },
  { tag: "Sustainable living", title: "5 small shifts for a more conscious everyday life", date: "May 04, 2026", slug: "5-shifts-conscious-living" },
  { tag: "Festivals", title: "A simple guide to celebrating an eco-friendly Diwali", date: "Apr 28, 2026", slug: "eco-friendly-diwali-guide" },
];
