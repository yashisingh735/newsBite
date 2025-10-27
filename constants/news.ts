import { NewsCategory } from "@/types/news";

export const NEWS_API_KEY = process.env.EXPO_PUBLIC_API_KEY;
export const NEWS_API_BASE_URL = "https://newsapi.org/v2";

export const NEWS_CATEGORIES: { id: NewsCategory; label: string }[] = [
  { id: "general", label: "Top Stories" },
  { id: "technology", label: "Technology" },
  { id: "business", label: "Business" },
  { id: "sports", label: "Sports" },
];

export const DEFAULT_NEWS_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80";
