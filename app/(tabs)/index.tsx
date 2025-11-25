import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { cctvData, chartData } from '@/data/dummyData';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

type CCTVItem = {
  id: number;
  location: string;
  level: string;
  percentage: number;
  trend: string;
  lastUpdate: string;
  coordinates: string;
};

export default function DashboardScreen() {
  const router = useRouter();

  const navigateToMonitoring = () => {
    router.push('/(tabs)/monitoring' as any);
  };

  const navigateToLocation = (location: string) => {
    router.push({
      pathname: '/(tabs)/monitoring' as any,
      params: { location }
    } as any);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title">Traffic Dashboard</ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.subtitle}>
            Real-time Vehicle Crowd Monitoring
          </ThemedText>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <ThemedText type="defaultSemiBold" style={styles.summaryNumber}>
              {cctvData.length}
            </ThemedText>
            <ThemedText type="default" style={styles.summaryLabel}>
              CCTV Points
            </ThemedText>
          </View>
          <View style={styles.summaryCard}>
            <ThemedText type="defaultSemiBold" style={styles.summaryNumber}>
              {cctvData.filter((item: CCTVItem) => item.level === 'Heavy').length}
            </ThemedText>
            <ThemedText type="default" style={styles.summaryLabel}>
              Heavy Traffic
            </ThemedText>
          </View>
          <View style={styles.summaryCard}>
            <ThemedText type="defaultSemiBold" style={styles.summaryNumber}>
              Real-time
            </ThemedText>
            <ThemedText type="default" style={styles.summaryLabel}>
              Monitoring
            </ThemedText>
          </View>
        </View>

        {/* Traffic Trend Chart */}
        <ThemedView style={styles.chartContainer}>
          <ThemedText type="subtitle">Traffic Density Trend</ThemedText>
          <LineChart
            data={chartData}
            width={width - 40}
            height={220}
            chartConfig={{
              backgroundColor: 'transparent',
              backgroundGradientFrom: 'transparent',
              backgroundGradientTo: 'transparent',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(26, 35, 126, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: '4',
                strokeWidth: '2',
                stroke: '#1a237e'
              }
            }}
            bezier
            style={styles.chart}
          />
        </ThemedView>

        {/* CCTV Status List */}
        <ThemedView style={styles.statusContainer}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">CCTV Status Overview</ThemedText>
            <TouchableOpacity 
              style={styles.monitorButton}
              onPress={navigateToMonitoring}
            >
              <ThemedText type="link">View All</ThemedText>
            </TouchableOpacity>
          </View>

          {cctvData.map((item: CCTVItem) => (
            <StatusCard
              key={item.id}
              location={item.location}
              level={item.level}
              percentage={item.percentage}
              trend={item.trend}
              lastUpdate={item.lastUpdate}
              onPress={() => navigateToLocation(item.location)}
            />
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

function StatusCard({ location, level, percentage, trend, lastUpdate, onPress }: any) {
  const getStatusColor = (level: string) => {
    switch (level) {
      case 'Heavy': return '#f44336';
      case 'Moderate': return '#ff9800';
      case 'Light': return '#4caf50';
      default: return '#666';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↑';
      case 'down': return '↓';
      default: return '→';
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return '#f44336';
      case 'down': return '#4caf50';
      default: return '#666';
    }
  };

  return (
    <TouchableOpacity style={styles.statusCard} onPress={onPress}>
      <View style={styles.statusContent}>
        <View style={styles.locationInfo}>
          <ThemedText type="defaultSemiBold">{location}</ThemedText>
          <ThemedText type="default" style={styles.lastUpdate}>
            Updated {lastUpdate}
          </ThemedText>
        </View>
        
        <View style={styles.statusInfo}>
          <View style={styles.levelContainer}>
            <View 
              style={[
                styles.statusDot,
                { backgroundColor: getStatusColor(level) }
              ]} 
            />
            <ThemedText type="default" style={styles.level}>
              {level}
            </ThemedText>
          </View>
          
          <View style={styles.trendContainer}>
            <ThemedText 
              type="defaultSemiBold" 
              style={[styles.trendIcon, { color: getTrendColor(trend) }]}
            >
              {getTrendIcon(trend)}
            </ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.percentage}>
              {percentage}%
            </ThemedText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    marginTop: 5,
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 10,
  },
  summaryCard: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(26, 35, 126, 0.1)',
  },
  summaryNumber: {
    fontSize: 18,
    marginBottom: 5,
  },
  summaryLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  chartContainer: {
    margin: 20,
    marginVertical: 10,
    padding: 15,
    borderRadius: 12,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  statusContainer: {
    margin: 20,
    marginTop: 10,
    borderRadius: 12,
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  monitorButton: {
    padding: 5,
  },
  statusCard: {
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationInfo: {
    flex: 1,
  },
  lastUpdate: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  statusInfo: {
    alignItems: 'flex-end',
  },
  levelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  level: {
    fontSize: 14,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  percentage: {
    fontSize: 14,
    color: '#1a237e',
  },
});