import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {colors} from '../../../constants/colors';

export interface AIInsight {
  id: string;
  coinSymbol: string;
  prediction: string;
  confidence: number;
  timeframe: string;
}

interface AIInsightsSectionProps {
  insights?: AIInsight[];
  onSeeAll?: () => void;
  onInsightPress?: (insight: AIInsight) => void;
}


export function AIInsightsSection({
  insights,
  onSeeAll,
  onInsightPress,
}: AIInsightsSectionProps) {
  const defaultInsights: AIInsight[] = [
    {
      id: '1',
      coinSymbol: 'BTC',
      prediction: 'BTC likely to rise 12%',
      confidence: 87,
      timeframe: '7 days',
    },
    {
      id: '2',
      coinSymbol: 'ETH',
      prediction: 'ETH likely to rise 10%',
      confidence: 75,
      timeframe: '7 days',
    },
    {
      id: '3',
      coinSymbol: 'SOL',
      prediction: 'SOL likely to rise 5%',
      confidence: 60,
      timeframe: '7 days',
    },
  ];

  const availableInsights = insights && insights.length > 0 ? insights : defaultInsights;
  const featuredInsight = availableInsights[0];

  const handleCardPress = () => {
    console.log('Navigate to AI Prediction Detail', featuredInsight.id);
    onInsightPress?.(featuredInsight);
  };

  const handleSeeAll = () => {
    console.log('Navigate to AI Predictions Hub');
    onSeeAll?.();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Insights</Text>
        <TouchableOpacity onPress={handleSeeAll} activeOpacity={0.7}>
          <Text style={styles.seeAllText}>See All →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleCardPress}
        activeOpacity={0.8}
        style={styles.cardContainer}>
        <View style={styles.gradientBorder}>
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🤖</Text>
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.prediction}>
                  {featuredInsight.prediction}
                </Text>
                <View style={styles.confidenceContainer}>
                  <Text style={styles.confidenceLabel}>Confidence: </Text>
                  <Text style={styles.confidenceValue}>
                    {featuredInsight.confidence}%
                  </Text>
                  <View style={styles.progressBarContainer}>
                    <View
                      style={[
                        styles.progressBar,
                        {width: `${featuredInsight.confidence}%`},
                      ]}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  seeAllText: {
    fontSize: 14,
    color: colors.secondary,
    fontWeight: '500',
  },
  cardContainer: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  gradientBorder: {
    padding: 2,
    borderRadius: 16,
    backgroundColor: colors.secondary,
  },
  card: {
    backgroundColor: colors.background,
    borderRadius: 14,
    padding: 20,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  prediction: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.white,
    marginBottom: 8,
  },
  confidenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  confidenceLabel: {
    fontSize: 12,
    color: colors.label,
    marginRight: 4,
  },
  confidenceValue: {
    fontSize: 12,
    color: colors.label,
    fontWeight: '600',
    marginRight: 8,
  },
  progressBarContainer: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(160, 160, 160, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
    minWidth: 60,
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.green,
    borderRadius: 2,
  },
});
