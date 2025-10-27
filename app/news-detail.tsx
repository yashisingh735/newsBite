import { DEFAULT_NEWS_IMAGE } from "@/constants/news";
import { useSavedArticles } from "@/contexts/SavedArticlesContext";
import { NewsArticle } from "@/types/news";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Bookmark, Clock, ExternalLink } from "lucide-react-native";
import React from "react";
import {
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function NewsDetailScreen() {
  const params = useLocalSearchParams<{
    url: string;
    title: string;
    source: string;
    publishedAt: string;
    urlToImage: string;
    description: string;
    content: string;
  }>();
  const router = useRouter();
  const { toggleBookmark, isBookmarked } = useSavedArticles();

  const article: NewsArticle = {
    source: { id: null, name: params.source },
    author: null,
    title: params.title,
    description: params.description || null,
    url: params.url,
    urlToImage: params.urlToImage || null,
    publishedAt: params.publishedAt,
    content: params.content || null,
  };

  const bookmarked = isBookmarked(params.url);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleOpenFullArticle = async () => {
    if (params.url) {
      const supported = await Linking.canOpenURL(params.url);
      if (supported) {
        await Linking.openURL(params.url);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: "",
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.headerButton}
            >
              <ArrowLeft size={24} color="#fff" />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={() => toggleBookmark(article)}
              style={styles.headerButton}
            >
              <Bookmark
                size={24}
                color="#fff"
                fill={bookmarked ? "#fff" : "transparent"}
              />
            </TouchableOpacity>
          ),
        }}
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Image
          source={{ uri: params.urlToImage || DEFAULT_NEWS_IMAGE }}
          style={styles.headerImage}
          contentFit="cover"
        />

        <View style={styles.content}>
          <Text style={styles.source}>{params.source}</Text>

          <Text style={styles.title}>{params.title}</Text>

          <View style={styles.meta}>
            <Clock size={16} color="#666" />
            <Text style={styles.metaText}>
              {formatDate(params.publishedAt)}
            </Text>
          </View>

          {params.description && (
            <Text style={styles.description}>{params.description}</Text>
          )}

          {params.content && (
            <Text style={styles.bodyText}>
              {params.content.replace(/\[\+\d+ chars\]$/, "")}
            </Text>
          )}

          <TouchableOpacity
            style={styles.readMoreButton}
            onPress={handleOpenFullArticle}
          >
            <Text style={styles.readMoreText}>Read Full Article</Text>
            <ExternalLink size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerImage: {
    width: "100%",
    height: 300,
    backgroundColor: "#f0f0f0",
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  content: {
    padding: 20,
  },
  source: {
    fontSize: 13,
    fontWeight: "700" as const,
    color: "#007AFF",
    textTransform: "uppercase" as const,
    letterSpacing: 1,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "800" as const,
    color: "#000",
    lineHeight: 36,
    marginBottom: 16,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  metaText: {
    fontSize: 14,
    color: "#666",
  },
  description: {
    fontSize: 18,
    color: "#333",
    lineHeight: 28,
    marginBottom: 20,
    fontWeight: "500" as const,
  },
  bodyText: {
    fontSize: 16,
    color: "#444",
    lineHeight: 26,
    marginBottom: 30,
  },
  readMoreButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: "#007AFF",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: "0 4px 8px rgba(0,122,255,0.3)",
      },
    }),
  },
  readMoreText: {
    fontSize: 16,
    fontWeight: "600" as const,
    color: "#fff",
  },
});
