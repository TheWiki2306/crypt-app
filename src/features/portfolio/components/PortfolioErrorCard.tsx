import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

interface PortfolioErrorCardProps {
  message: string;
  onRetry?: () => void;
}


export function PortfolioErrorCard({
  message,
  onRetry,
}: PortfolioErrorCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.emoji}>⚠️</Text>
        <Text style={styles.title}>{message}</Text>
        <Text style={styles.description}>
          Please check your connection and try again.
        </Text>
        {onRetry && (
          <TouchableOpacity style={styles.button} onPress={onRetry}>
            <Text style={styles.buttonText}>Retry</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    minHeight: 400,
  },
  card: {
    backgroundColor: "#1A1A24",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    maxWidth: 400,
    width: "100%",
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: "#A0A0A0",
    marginBottom: 24,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#246BFD",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
