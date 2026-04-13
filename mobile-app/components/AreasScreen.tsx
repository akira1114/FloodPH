import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import { useState } from 'react';
import { Droplets, MapPin, AlertTriangle, Phone } from 'lucide-react-native';
import { useFloodStore, useAuthStore } from '../lib/store';

interface AreasScreenProps {
  onNavigate?: (screen: string) => void;
}

export function AreasScreen({ onNavigate }: AreasScreenProps) {
  const [refreshing, setRefreshing] = useState(false);
  const { sensors, fetchData } = useFloodStore();

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData(null);
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CRITICAL': return '#DC2626';
      case 'WARNING': return '#EA580C';
      case 'ELEVATED': return '#CA8A04';
      default: return '#16A34A';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'CRITICAL': return '#FEE2E2';
      case 'WARNING': return '#FFEDD5';
      case 'ELEVATED': return '#FEF9C3';
      default: return '#DCFCE7';
    }
  };

  // Group by status
  const normalCount = sensors.filter(s => s.status === 'NORMAL').length;
  const elevatedCount = sensors.filter(s => s.status === 'ELEVATED').length;
  const warningCount = sensors.filter(s => s.status === 'WARNING').length;
  const criticalCount = sensors.filter(s => s.status === 'CRITICAL').length;

  const handleSensorPress = (sensor: typeof sensors[0]) => {
    Alert.alert(
      sensor.barangayName,
      `Water Level: ${sensor.waterLevel} cm\nRainfall: ${sensor.rainfall} mm/h\nStatus: ${sensor.status}\n\nDo you want more details?`,
      [
        { text: 'Call Emergency', onPress: () => Alert.alert('Emergency', 'Calling emergency services...') },
        { text: 'OK' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Area Status</Text>
        <Text style={styles.subtitle}>{sensors.length} monitoring stations</Text>
      </View>

      {/* Status Legend */}
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#16A34A' }]} />
          <Text style={styles.legendCount}>{normalCount}</Text>
          <Text style={styles.legendLabel}>Normal</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#CA8A04' }]} />
          <Text style={styles.legendCount}>{elevatedCount}</Text>
          <Text style={styles.legendLabel}>Elevated</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#EA580C' }]} />
          <Text style={styles.legendCount}>{warningCount}</Text>
          <Text style={styles.legendLabel}>Warning</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#DC2626' }]} />
          <Text style={styles.legendCount}>{criticalCount}</Text>
          <Text style={styles.legendLabel}>Critical</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0D9488']} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.areaList}>
          {sensors.map((sensor) => (
            <TouchableOpacity 
              key={sensor.sensorId} 
              style={styles.areaCard}
              onPress={() => handleSensorPress(sensor)}
              activeOpacity={0.7}
            >
              <View style={styles.areaHeader}>
                <View style={[styles.areaIcon, { backgroundColor: getStatusBg(sensor.status) }]}>
                  <Droplets size={24} color={getStatusColor(sensor.status)} />
                </View>
                <View style={styles.areaInfo}>
                  <Text style={styles.areaName}>{sensor.barangayName}</Text>
                  <Text style={styles.areaId}>{sensor.sensorId}</Text>
                </View>
                <View style={styles.areaRight}>
                  <Text style={styles.areaLevel}>{sensor.waterLevel} cm</Text>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusBg(sensor.status) }]}>
                    <Text style={[styles.statusBadgeText, { color: getStatusColor(sensor.status) }]}>
                      {sensor.status}
                    </Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.areaDetails}>
                <View style={styles.detailItem}>
                  <MapPin size={14} color="#64748B" />
                  <Text style={styles.detailText}>{sensor.barangayName}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Droplets size={14} color="#0D9488" />
                  <Text style={styles.detailText}>{sensor.rainfall} mm/h</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  legendItem: {
    alignItems: 'center',
  },
  legendDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginBottom: 4,
  },
  legendCount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  legendLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  areaList: {
    gap: 12,
  },
  areaCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  areaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  areaIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  areaInfo: {
    flex: 1,
    marginLeft: 12,
  },
  areaName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  areaId: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  areaRight: {
    alignItems: 'flex-end',
  },
  areaLevel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 4,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  areaDetails: {
    flexDirection: 'row',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 20,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
});
