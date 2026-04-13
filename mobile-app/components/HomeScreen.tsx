import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Alert, Linking } from 'react-native';
import { 
  Droplets, 
  CloudRain, 
  AlertTriangle, 
  RefreshCw, 
  ChevronRight,
  Shield,
  Phone,
  MapPin,
  Bell,
  Volume2,
  Settings,
  LogOut,
  User
} from 'lucide-react-native';
import { useFloodStore, useAuthStore } from '../lib/store';

interface HomeScreenProps {
  onNavigate?: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [refreshing, setRefreshing] = useState(false);
  const { 
    sensors, 
    alerts, 
    fetchData,
    getStats 
  } = useFloodStore();
  const { user, logout } = useAuthStore();

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData(null);
    setRefreshing(false);
  };

  const stats = getStats();
  const criticalCount = sensors.filter(s => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter(s => s.status === 'WARNING').length;
  const nearbySensors = sensors.slice(0, 5);
  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');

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

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Contacts',
      'Choose an emergency service to call',
      [
        { text: 'DRRMO (911)', onPress: () => Linking.openURL('tel:911') },
        { text: 'Fire Station', onPress: () => Linking.openURL('tel:0464171234') },
        { text: 'Police', onPress: () => Linking.openURL('tel:0464175678') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleSensorPress = (sensor: typeof sensors[0]) => {
    Alert.alert(
      sensor.barangayName,
      `Water Level: ${sensor.waterLevel} cm\nRainfall: ${sensor.rainfall} mm/h\nStatus: ${sensor.status}`,
      [{ text: 'OK' }]
    );
  };

  const handleAlertPress = (alert: typeof alerts[0]) => {
    Alert.alert(
      alert.title,
      alert.message,
      [
        { text: 'Call Emergency', onPress: () => Linking.openURL('tel:911') },
        { text: 'OK' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Critical Alert Banner */}
      {criticalCount > 0 && (
        <TouchableOpacity 
          style={styles.alertBanner}
          onPress={() => onNavigate?.('alerts')}
          activeOpacity={0.8}
        >
          <AlertTriangle color="#ffffff" size={20} />
          <View style={styles.alertBannerContent}>
            <Text style={styles.alertBannerTitle}>FLOOD WARNING!</Text>
            <Text style={styles.alertBannerText}>{criticalCount} critical areas detected</Text>
          </View>
          <ChevronRight color="#ffffff" size={20} />
        </TouchableOpacity>
      )}

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0D9488']} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View>
              <Text style={styles.statusLabel}>Current Status</Text>
              <Text style={[
                styles.statusText, 
                { color: criticalCount > 0 ? '#DC2626' : warningCount > 0 ? '#EA580C' : '#16A34A' }
              ]}>
                {criticalCount > 0 ? 'DANGER' : warningCount > 0 ? 'CAUTION' : 'SAFE'}
              </Text>
            </View>
            <View style={[
              styles.statusIcon, 
              { backgroundColor: criticalCount > 0 ? '#FEE2E2' : warningCount > 0 ? '#FFEDD5' : '#DCFCE7' }
            ]}>
              <Droplets 
                size={32} 
                color={criticalCount > 0 ? '#DC2626' : warningCount > 0 ? '#EA580C' : '#16A34A'} 
              />
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <View style={styles.statHeader}>
                <Droplets color="#0D9488" size={16} />
                <Text style={styles.statLabel}>Water Level</Text>
              </View>
              <Text style={styles.statValue}>{stats.avgWaterLevel} cm</Text>
            </View>
            <View style={styles.statBox}>
              <View style={styles.statHeader}>
                <CloudRain color="#0891B2" size={16} />
                <Text style={styles.statLabel}>Rainfall</Text>
              </View>
              <Text style={styles.statValue}>{stats.avgRainfall} mm/h</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.emergencyButton]}
            onPress={handleEmergencyCall}
            activeOpacity={0.8}
          >
            <AlertTriangle color="#ffffff" size={24} />
            <Text style={styles.emergencyButtonText}>Emergency</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={onRefresh}
            activeOpacity={0.8}
          >
            <RefreshCw color="#0D9488" size={24} />
            <Text style={styles.actionButtonText}>Refresh</Text>
          </TouchableOpacity>
        </View>

        {/* Nearby Areas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nearby Areas</Text>
            <TouchableOpacity onPress={() => onNavigate?.('areas')} activeOpacity={0.7}>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.areaList}>
            {nearbySensors.map((sensor) => (
              <TouchableOpacity 
                key={sensor.sensorId} 
                style={styles.areaItem}
                onPress={() => handleSensorPress(sensor)}
                activeOpacity={0.7}
              >
                <View style={styles.areaLeft}>
                  <View style={[styles.statusDot, { backgroundColor: getStatusColor(sensor.status) }]} />
                  <View>
                    <Text style={styles.areaName}>{sensor.barangayName}</Text>
                    <Text style={styles.areaLevel}>{sensor.waterLevel} cm</Text>
                  </View>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusBg(sensor.status) }]}>
                  <Text style={[styles.statusBadgeText, { color: getStatusColor(sensor.status) }]}>
                    {sensor.status}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Alerts */}
        {activeAlerts.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Alerts</Text>
              <TouchableOpacity onPress={() => onNavigate?.('alerts')} activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.alertList}>
              {activeAlerts.slice(0, 3).map((alert) => (
                <TouchableOpacity 
                  key={alert.id} 
                  style={styles.alertItem}
                  onPress={() => handleAlertPress(alert)}
                  activeOpacity={0.7}
                >
                  <AlertTriangle color="#DC2626" size={20} />
                  <View style={styles.alertContent}>
                    <Text style={styles.alertTitle}>{alert.barangayName}</Text>
                    <Text style={styles.alertMessage} numberOfLines={1}>{alert.message}</Text>
                  </View>
                  <ChevronRight color="#64748B" size={20} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Safety Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsCard}>
            <Text style={styles.tipText}>• Stay informed about weather updates</Text>
            <Text style={styles.tipText}>• Avoid walking through flood waters</Text>
            <Text style={styles.tipText}>• Move to higher ground if water rises</Text>
            <Text style={styles.tipText}>• Keep emergency contacts accessible</Text>
          </View>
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
  alertBanner: {
    backgroundColor: '#DC2626',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingHorizontal: 16,
  },
  alertBannerContent: {
    flex: 1,
    marginLeft: 12,
  },
  alertBannerTitle: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  alertBannerText: {
    color: '#ffffff',
    fontSize: 12,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  statusCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#0D9488',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusText: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 4,
  },
  statusIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emergencyButton: {
    backgroundColor: '#DC2626',
    borderColor: '#DC2626',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0D9488',
  },
  emergencyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 13,
    color: '#0D9488',
    fontWeight: '600',
  },
  areaList: {
    gap: 10,
  },
  areaItem: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  areaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  areaName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  areaLevel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  alertList: {
    gap: 10,
  },
  alertItem: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  alertMessage: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  tipsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tipText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 20,
  },
});
