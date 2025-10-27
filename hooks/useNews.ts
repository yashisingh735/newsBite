import { NEWS_API_BASE_URL, NEWS_API_KEY } from "@/constants/news";
import { NewsCategory, NewsResponse } from "@/types/news";
import { useQuery } from "@tanstack/react-query";

export function useTopHeadlines(category: NewsCategory = "general") {
  return useQuery<NewsResponse>({
    queryKey: ["news", "top-headlines", category],
    queryFn: async () => {
      const response = await fetch(
        `${NEWS_API_BASE_URL}/top-headlines?category=${category}&apiKey=${NEWS_API_KEY}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      return response.json();
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useSearchNews(query: string) {
  return useQuery<NewsResponse>({
    queryKey: ["news", "search", query],
    queryFn: async () => {
      if (!query || query.trim().length === 0) {
        return { status: "ok", totalResults: 0, articles: [] };
      }

      const response = await fetch(
        `${NEWS_API_BASE_URL}/everything?q=${encodeURIComponent(
          query
        )}&sortBy=publishedAt&language=en&apiKey=${NEWS_API_KEY}`
      );

      if (!response.ok) {
        throw new Error("Failed to search news");
      }

      return response.json();
    },
    enabled: query.trim().length > 0,
    staleTime: 5 * 60 * 1000,
  });
}
