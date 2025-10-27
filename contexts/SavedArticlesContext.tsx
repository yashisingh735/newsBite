import { useState, useEffect, useMemo, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import createContextHook from "@nkzw/create-context-hook";
import { NewsArticle } from "@/types/news";

const BOOKMARKS_KEY = "@news_bookmarks";
const SAVED_ARTICLES_KEY = "@news_saved_articles";

export const [SavedArticlesProvider, useSavedArticles] = createContextHook(
  () => {
    const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
    const [savedArticles, setSavedArticles] = useState<NewsArticle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
      loadData();
    }, []);

    const loadData = async () => {
      try {
        setIsLoading(true);
        const [bookmarksData, articlesData] = await Promise.all([
          AsyncStorage.getItem(BOOKMARKS_KEY),
          AsyncStorage.getItem(SAVED_ARTICLES_KEY),
        ]);

        if (bookmarksData) {
          const bookmarksArray = JSON.parse(bookmarksData) as string[];
          setBookmarks(new Set(bookmarksArray));
        }

        if (articlesData) {
          setSavedArticles(JSON.parse(articlesData) as NewsArticle[]);
        }
      } catch (error) {
        console.error("Failed to load saved data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const toggleBookmark = useCallback(
      async (article: NewsArticle) => {
        try {
          const newBookmarks = new Set(bookmarks);
          const articleId = article.url;

          if (newBookmarks.has(articleId)) {
            newBookmarks.delete(articleId);
            const newSavedArticles = savedArticles.filter(
              (a) => a.url !== articleId
            );
            setSavedArticles(newSavedArticles);
            await AsyncStorage.setItem(
              SAVED_ARTICLES_KEY,
              JSON.stringify(newSavedArticles)
            );
          } else {
            newBookmarks.add(articleId);
            const newSavedArticles = [...savedArticles, article];
            setSavedArticles(newSavedArticles);
            await AsyncStorage.setItem(
              SAVED_ARTICLES_KEY,
              JSON.stringify(newSavedArticles)
            );
          }

          setBookmarks(newBookmarks);
          await AsyncStorage.setItem(
            BOOKMARKS_KEY,
            JSON.stringify(Array.from(newBookmarks))
          );
        } catch (error) {
          console.error("Failed to toggle bookmark:", error);
        }
      },
      [bookmarks, savedArticles]
    );

    const isBookmarked = useCallback(
      (url: string) => {
        return bookmarks.has(url);
      },
      [bookmarks]
    );

    const clearAllBookmarks = useCallback(async () => {
      try {
        setBookmarks(new Set());
        setSavedArticles([]);
        await AsyncStorage.multiRemove([BOOKMARKS_KEY, SAVED_ARTICLES_KEY]);
      } catch (error) {
        console.error("Failed to clear bookmarks:", error);
      }
    }, []);

    return useMemo(
      () => ({
        bookmarks,
        savedArticles,
        isLoading,
        toggleBookmark,
        isBookmarked,
        clearAllBookmarks,
      }),
      [
        bookmarks,
        savedArticles,
        isLoading,
        toggleBookmark,
        isBookmarked,
        clearAllBookmarks,
      ]
    );
  }
);

export function useBookmarkedArticles() {
  const { savedArticles } = useSavedArticles();
  return useMemo(() => savedArticles, [savedArticles]);
}
