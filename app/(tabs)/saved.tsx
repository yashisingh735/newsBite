import { NewsCard } from "@/components/NewsCard";
import { useSavedArticles } from "@/contexts/SavedArticlesContext";
import { NewsArticle } from "@/types/news";
import { Stack, useRouter } from "expo-router";
import { Trash2 } from "lucide-react-native";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SavedScreen() {
  const router = useRouter();
  const { savedArticles, isLoading, clearAllBookmarks } = useSavedArticles();

  const handleArticlePress = (article: NewsArticle) => {
    router.push({
      pathname: "/news-detail",
      params: {
        url: article.url,
        title: article.title,
        source: article.source.name,
        publishedAt: article.publishedAt,
        urlToImage: article.urlToImage || "",
        description: article.description || "",
        content: article.content || "",
      },
    });
  };

  const handleClearAll = () => {
    if (savedArticles.length > 0) {
      clearAllBookmarks();
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>Loading saved articles...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () =>
            savedArticles.length > 0 ? (
              <TouchableOpacity
                onPress={handleClearAll}
                style={styles.clearButton}
              >
                <Trash2 size={20} color="#ff3b30" />
                <Text style={styles.clearText}>Clear All</Text>
              </TouchableOpacity>
            ) : null,
        }}
      />
      <FlatList
        data={savedArticles}
        keyExtractor={(item, index) => `${item.url}-${index}`}
        renderItem={({ item }) => (
          <NewsCard article={item} onPress={() => handleArticlePress(item)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No saved articles</Text>
            <Text style={styles.emptySubtext}>
              Bookmark articles to read them offline later
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  listContent: {
    paddingVertical: 5,
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600" as const,
    color: "#333",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 12,
  },
  clearText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#ff3b30",
  },
});
