import React, {useMemo} from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {colors} from '../../../constants/colors';
import type {ChartDataPoint} from '../utils/chartDataFormatter';
import {getChartBounds} from '../utils/chartDataFormatter';

interface PortfolioSparklineProps {
  data: ChartDataPoint[];
  color?: string;
  height?: number;
  showGradient?: boolean;
  isPositive?: boolean; 
}


export function PortfolioSparkline({
  data,
  color,
  height = 60,
  showGradient = true,
  isPositive = true,
}: PortfolioSparklineProps) {
  if (!data || data.length === 0) {
    return (
      <View style={[styles.container, {height}]}>
        <View style={styles.emptyChart} />
      </View>
    );
  }

  const bounds = useMemo(() => getChartBounds(data), [data]);

  const lineColor = color || (isPositive ? colors.secondary : colors.red);
  const gradientColor = isPositive
    ? colors.secondary
    : colors.red;
  const fillColor = showGradient
    ? `rgba(${isPositive ? '36, 107, 253' : '255, 71, 87'}, 0.1)`
    : 'transparent';

  const chartData = useMemo(
    () =>
      data.map(point => ({
        value: point.value,
      })),
    [data]
  );

  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 32 - 40; 

  return (
    <View style={[styles.container, {height}]}>
      <LineChart
        data={chartData}
        height={height}
        width={chartWidth}
        color={lineColor}
        thickness={2}
        curved
        areaChart={showGradient}
        startFillColor={gradientColor}
        endFillColor="transparent"
        startOpacity={0.1}
        endOpacity={0}
        hideDataPoints
        hideYAxisText
        hideRules
        hideAxes
        spacing={chartWidth / (data.length - 1) || 1}
        initialSpacing={0}
        endSpacing={0}
        yAxisColor="transparent"
        xAxisColor="transparent"
        maxValue={bounds.max}
        minValue={bounds.min}
        noOfSections={0}
        animateOnDataChange
        animationDuration={800}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyChart: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(36, 107, 253, 0.1)',
    borderRadius: 8,
  },
});
