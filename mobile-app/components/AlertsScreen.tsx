import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Alert, Linking } from 'react-native';
import { useState } from 'react';
import { AlertTriangle, ChevronRight, Shield, Phone, Bell, Volume2, MapPin } from 'lucide-react-native';
import { useFloodStore } from '../lib/store';

export function AlertsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { alerts, fetchData } = useFloodStore();

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData(null);
    setRefreshing(false);
  };

  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE');
  const emergencyCount = activeAlerts.filter(a => a.severity === 'EMERGENCY').length;
  const warningCount = activeAlerts.filter(a => a.severity === 'WARNING').length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'EMERGENCY': return '#DC2626';
      case 'CRITICAL': return '#EA580C';
      default: return '#CA8A04';
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'EMERGENCY': return '#FEE2E2';
      case 'CRITICAL': return '#FFEDD5';
      default: return '#FEF9C3';
    }
  };

  const handleAlertPress = (alert: typeof alerts[0]) => {
    Alert.alert(
      alert.title,
      `${alert.message}\n\nLocation: ${alert.barangayName}\nWater Level: ${alert.waterLevel} cm`,
      [
        { 
          text: 'Call Emergency', 
          onPress: () => Linking.openURL('tel:911'),
          style: 'destructive'
        },
        { text: 'OK' }
      ]
    );
  };

  const handleCallEmergency = () => {
    Alert.alert(
      'Emergency Contacts',
      'Choose an emergency service',
      [
        { text: 'DRRMO (911)', onPress: () => Linking.openURL('tel:911') },
        { text: 'Fire Station', onPress: () => Linking.openURL('tel:0464171234') },
        { text: 'Police', onPress: () => Linking.openURL('tel:0464175678') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Alerts & Notifications</Text>
      </View>

      {/* Alert Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#DC2626' }]}>{emergencyCount}</Text>
          <Text style={styles.statLabel}>Emergency</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#EA580C' }]}>{warningCount}</Text>
          <Text style={styles.statLabel}>Warning</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#0D9488' }]}>{alerts.filter(a => a.status === 'ACKNOWLEDGED').length}</Text>
          <Text style={styles.statLabel}>Acknowledged</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0D9488']} />
        }
        showsVerticalScrollIndicator={false}
      >
        {activeAlerts.length > 0 ? (
          <View style={styles.alertList}>
            {activeAlerts.map((alert) => (
              <TouchableOpacity 
                key={alert.id} 
                style={[styles.alertCard, { borderLeftColor: getSeverityColor(alert.severity) }]}
                onPress={() => handleAlertPress(alert)}
                activeOpacity={0.7}
              >
                <View style={styles.alertHeader}>
                  <View style={[styles.alertIcon, { backgroundColor: getSeverityBg(alert.severity) }]}>
                    <AlertTriangle size={20} color={getSeverityColor(alert.severity)} />
                  </View>
                  <View style={styles.alertInfo}>
                    <View style={styles.alertTitleRow}>
                      <Text style={styles.alertTitle}>{alert.barangayName}</Text>
                      <View style={[styles.severityBadge, { backgroundColor: getSeverityBg(alert.severity) }]}>
                        <Text style={[styles.severityText, { color: getSeverityColor(alert.severity) }]}>
                          {alert.severity}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.alertMessage} numberOfLines={2}>{alert.message}</Text>
                    <Text style={styles.alertTime}>
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </Text>
                  </View>
                  <ChevronRight size={20} color="#64748B" />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Shield size={48} color="#16A34A" />
            </View>
            <Text style={styles.emptyTitle}>No Active Alerts</Text>
            <Text style={styles.emptyText}>All areas are currently safe</Text>
          </View>
        )}

        {/* Emergency Contacts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          <View style={styles.contactsList}>
            <TouchableOpacity 
              style={styles.contactItem}
              onPress={() => Linking.openURL('tel:911')}
              activeOpacity={0.7}
            >
              <View style={styles.contactIcon}>
                <Shield size={22} color="#0D9488" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>DRRMO Office</Text>
                <Text style={styles.contactNumber}>911</Text>
              </View>
              <View style={styles.callButton}>
                <Phone size={18} color="#16A34A" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.contactItem}
              onPress={() => Linking.openURL('tel:0464171234')}
              activeOpacity={0.7}
            >
              <View style={styles.contactIcon}>
                <AlertTriangle size={22} color="#EA580C" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>Fire Station</Text>
                <Text style={styles.contactNumber}>(046) 417-1234</Text>
              </View>
              <View style={styles.callButton}>
                <Phone size={18} color="#16A34A" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.contactItem}
              onPress={() => Linking.openURL('tel:0464175678')}
              activeOpacity={0.7}
            >
              <View style={styles.contactIcon}>
                <Shield size={22} color="#0D9488" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>Police Station</Text>
                <Text style={styles.contactNumber}>(046) 417-5678</Text>
              </View>
              <View style={styles.callButton}>
                <Phone size={18} color="#16A34A" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notification Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Settings</Text>
          <View style={styles.settingsList}>
            <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
              <Bell size={20} color="#0D9488" />
              <Text style={styles.settingText}>Push Notifications</Text>
              <View style={styles.settingBadge}>
                <Text style={styles.settingBadgeText}>ON</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
              <Volume2 size={20} color="#0D9488" />
              <Text style={styles.settingText}>Alert Sound</Text>
              <View style={styles.settingBadge}>
                <Text style={styles.settingBadgeText}>ON</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
              <MapPin size={20} color="#0D9488" />
              <Text style={styles.settingText}>Location Alerts</Text>
              <View style={styles.settingBadge}>
                <Text style={styles.settingBadgeText}>ON</Text>
              </View>
            </TouchableOpacity>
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
  statsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  alertList: {
    gap: 12,
  },
  alertCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertInfo: {
    flex: 1,
    marginLeft: 12,
  },
  alertTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  alertMessage: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  alertTime: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
  },
  contactsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0FDFA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
  },
  contactNumber: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  callButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#DCFCE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsList: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  settingText: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
    marginLeft: 12,
    fontWeight: '500',
  },
  settingBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  settingBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
});
