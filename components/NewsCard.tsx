import { DEFAULT_NEWS_IMAGE } from "@/constants/news";
import { useSavedArticles } from "@/contexts/SavedArticlesContext";
import { NewsArticle } from "@/types/news";
import { Image } from "expo-image";
import { Bookmark, Clock } from "lucide-react-native";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface NewsCardProps {
  article: NewsArticle;
  onPress: () => void;
  showBookmark?: boolean;
}

export function NewsCard({
  article,
  onPress,
  showBookmark = true,
}: NewsCardProps) {
  const { toggleBookmark, isBookmarked } = useSavedArticles();
  const bookmarked = isBookmarked(article.url);

  const handleBookmarkPress = (e: any) => {
    e.stopPropagation();
    toggleBookmark(article);
  };
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(
        (now.getTime() - date.getTime()) / (1000 * 60)
      );
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image
        source={{ uri: article.urlToImage || DEFAULT_NEWS_IMAGE }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <Text style={styles.source} numberOfLines={1}>
          {article.source.name}
        </Text>
        <Text style={styles.title} numberOfLines={3}>
          {article.title}
        </Text>
        {article.description && (
          <Text style={styles.description} numberOfLines={2}>
            {article.description}
          </Text>
        )}
        <View style={styles.footer}>
          <View style={styles.timeContainer}>
            <Clock size={14} color="#666" />
            <Text style={styles.time}>{formatTime(article.publishedAt)}</Text>
          </View>
          {showBookmark && (
            <TouchableOpacity
              onPress={handleBookmarkPress}
              style={styles.bookmarkButton}
            >
              <Bookmark
                size={20}
                color="#007AFF"
                fill={bookmarked ? "#007AFF" : "transparent"}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      },
    }),
  },
  image: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#f0f0f0",
  },
  content: {
    padding: 16,
  },
  source: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#007AFF",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#000",
    lineHeight: 24,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  bookmarkButton: {
    padding: 4,
  },
  time: {
    fontSize: 12,
    color: "#666",
  },
});
