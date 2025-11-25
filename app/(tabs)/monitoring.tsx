import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { cameraFeeds, cctvData } from '@/data/dummyData';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View
} from 'react-native';
import { listenForUpdates } from '../../hooks/firebaseActions';

const { width } = Dimensions.get('window');

// Mapping lane ke location name
const LANE_TO_LOCATION: { [key: string]: string } = {
  'A': 'Merdeka Street',
  'B': 'Sudirman Avenue',
  'C': 'Diponegoro Road'
};

interface StatusData {
  jam: boolean;
  lane: string;
}

interface AllStatusData {
  A: StatusData | null;
  B: StatusData | null;
  C: StatusData | null;
}

export default function MonitoringScreen() {
  const params = useLocalSearchParams();
  const colorScheme = useColorScheme();
  
  const [selectedLocation, setSelectedLocation] = useState(
    params.location as string || 'Merdeka Street'
  );

  // State untuk data Firebase
  const [firebaseData, setFirebaseData] = useState<AllStatusData>({
    A: null,
    B: null,
    C: null
  });

  // Subscribe ke Firebase updates
  useEffect(() => {
    const unsubscribe = listenForUpdates(setFirebaseData);
    return () => {
      // Cleanup jika ada
    };
  }, []);

  // Fungsi untuk mendapatkan level traffic dari Firebase
  const getTrafficLevel = (location: string): string => {
    const lane = Object.keys(LANE_TO_LOCATION).find(
      key => LANE_TO_LOCATION[key] === location
    );

    if (lane && firebaseData[lane as keyof AllStatusData]) {
      const status = firebaseData[lane as keyof AllStatusData];
      return status?.jam ? 'Heavy' : 'Light';
    }

    // Fallback ke dummy data
    const dummyData = cctvData.find(item => item.location === location);
    return dummyData?.level || 'Moderate';
  };

  // Fungsi untuk mendapatkan percentage dari level
  const getPercentageFromLevel = (level: string): number => {
    switch (level) {
      case 'Heavy': return 85;
      case 'Light': return 30;
      case 'Moderate': return 60;
      default: return 50;
    }
  };

  // Membuat data gabungan dari Firebase dan dummy data
  const getCombinedData = () => {
    return cctvData.map(item => {
      const level = getTrafficLevel(item.location);
      const percentage = getPercentageFromLevel(level);
      
      // Cek apakah ada data Firebase untuk location ini
      const lane = Object.keys(LANE_TO_LOCATION).find(
        key => LANE_TO_LOCATION[key] === item.location
      );
      const hasFirebaseData = lane && firebaseData[lane as keyof AllStatusData] !== null;

      return {
        ...item,
        level,
        percentage,
        isLive: hasFirebaseData, // Menandakan data dari Firebase
        lastUpdate: hasFirebaseData ? 'Live' : item.lastUpdate
      };
    });
  };

  const combinedData = getCombinedData();
  const selectedCamera = cameraFeeds.find(cam => cam.location === selectedLocation);
  const locationData = combinedData.find(item => item.location === selectedLocation);

  const getStatusColor = (level: string) => {
    switch (level) {
      case 'Heavy': return '#f44336';
      case 'Moderate': return '#ff9800';
      case 'Light': return '#4caf50';
      default: return '#666';
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <ThemedText type="title">CCTV Monitoring</ThemedText>
          <ThemedText type="defaultSemiBold" style={styles.subtitle}>
            Live Vehicle Detection Feed
          </ThemedText>
        </View>

        <ThemedView style={styles.mainCameraContainer}>
          <View style={styles.titleRow}>
            <ThemedText type="subtitle">Live Feed - {selectedLocation}</ThemedText>
            {locationData?.isLive && (
              <View style={styles.liveBadge}>
                <View style={styles.liveIndicator} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>
            )}
          </View>
          <View style={styles.cameraFeed}>
            {selectedCamera ? (
              <Image 
                source={{ uri: selectedCamera.image }} 
                style={styles.cameraImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholderImage}>
                <ThemedText type="default">No feed available</ThemedText>
              </View>
            )}
            
            <View style={[
              styles.cameraOverlay,
              { backgroundColor: colorScheme === 'dark' ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0.7)' }
            ]}>
              <View style={styles.cameraInfo}>
                <ThemedText type="defaultSemiBold" style={styles.cameraLocation}>
                  {selectedLocation}
                </ThemedText>
                <View style={[
                  styles.statusIndicator,
                  { backgroundColor: getStatusColor(locationData?.level || 'Moderate') }
                ]}>
                  <Text style={styles.statusText}>
                    {locationData?.level || 'Moderate'} Traffic
                  </Text>
                </View>
              </View>
              <View style={styles.vehicleCount}>
                <ThemedText type="defaultSemiBold" style={styles.vehicleCountText}>
                  {selectedCamera?.vehicles || 0} vehicles
                </ThemedText>
              </View>
            </View>
          </View>
        </ThemedView>

        <ThemedView style={styles.locationsContainer}>
          <ThemedText type="subtitle">All CCTV Locations</ThemedText>
          {combinedData.map((location) => (
            <TouchableOpacity 
              key={location.id}
              style={[
                styles.cameraCard,
                selectedLocation === location.location && styles.selectedCameraCard
              ]} 
              onPress={() => setSelectedLocation(location.location)}
            >
              <View style={styles.cameraContent}>
                <View style={styles.cameraInfo}>
                  <View style={styles.locationRow}>
                    <ThemedText type="defaultSemiBold">{location.location}</ThemedText>
                    {location.isLive && (
                      <View style={styles.liveIndicatorSmall} />
                    )}
                  </View>
                  <ThemedText type="default" style={styles.lastUpdate}>
                    {location.lastUpdate}
                  </ThemedText>
                </View>
                
                <View style={styles.cameraStatus}>
                  <View 
                    style={[
                      styles.statusIndicatorSmall,
                      { backgroundColor: getStatusColor(location.level) }
                    ]} 
                  />
                  <ThemedText type="default" style={styles.statusTextSmall}>
                    {location.level} ({location.percentage}%)
                  </ThemedText>
                </View>
              </View>
              
              {selectedLocation === location.location && (
                <View style={styles.selectedIndicator}>
                  <ThemedText type="defaultSemiBold" style={styles.selectedText}>
                    ●
                  </ThemedText>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ThemedView>

        {/* Debug Info - Hapus di production */}
        <ThemedView style={styles.debugContainer}>
          <ThemedText type="subtitle">Firebase Status (Debug)</ThemedText>
          {Object.entries(firebaseData).map(([lane, data]) => (
            <View key={lane} style={styles.debugRow}>
              <ThemedText type="default">
                Lane {lane} ({LANE_TO_LOCATION[lane]}): {' '}
                {data ? (data.jam ? '🔴 Macet' : '🟢 Lancar') : '⚪ No Data'}
              </ThemedText>
            </View>
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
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
    paddingBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    marginTop: 5,
  },
  mainCameraContainer: {
    margin: 20,
    marginTop: 10,
    borderRadius: 12,
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f44336',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginRight: 4,
  },
  liveText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
  cameraFeed: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginTop: 10,
  },
  cameraImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
  },
  cameraOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cameraInfo: {
    flex: 1,
  },
  cameraLocation: {
    color: '#fff',
    marginBottom: 5,
  },
  statusIndicator: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  vehicleCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleCountText: {
    color: '#fff',
    fontSize: 14,
  },
  locationsContainer: {
    margin: 20,
    marginTop: 0,
    borderRadius: 12,
    padding: 15,
  },
  cameraCard: {
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectedCameraCard: {
    backgroundColor: 'rgba(26, 35, 126, 0.15)',
    borderWidth: 1,
    borderColor: '#1a237e',
  },
  cameraContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  liveIndicatorSmall: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f44336',
  },
  lastUpdate: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
  cameraStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicatorSmall: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusTextSmall: {
    fontSize: 14,
  },
  selectedIndicator: {
    marginLeft: 10,
  },
  selectedText: {
    color: '#1a237e',
    fontSize: 16,
  },
  debugContainer: {
    margin: 20,
    marginTop: 0,
    borderRadius: 12,
    padding: 15,
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
  },
  debugRow: {
    paddingVertical: 5,
  },
});