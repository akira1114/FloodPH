import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { AlertTriangle, MapPin, Clock, Phone, Droplets } from 'lucide-react-native';
import { useFloodStore } from '../../lib/store';

export default function AlertDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { alerts } = useFloodStore();

  const alert = alerts.find(a => a.id === id);

  if (!alert) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.emptyState}>
          <Text>Alert not found</Text>
        </View>
      </View>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'EMERGENCY': return '#ef4444';
      case 'CRITICAL': return '#f97316';
      default: return '#eab308';
    }
  };

  const handleCall = (number: string) => {
    const phoneUrl = `tel:${number}`;
    Linking.canOpenURL(phoneUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(phoneUrl);
        } else {
          Alert.alert('Error', 'Phone calls are not supported on this device');
        }
      })
      .catch((err) => console.error('Error opening phone:', err));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alert Details</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* Severity Badge */}
        <View style={[styles.severityCard, { backgroundColor: getSeverityColor(alert.severity) + '20' }]}>
          <AlertTriangle size={32} color={getSeverityColor(alert.severity)} />
          <Text style={[styles.severityText, { color: getSeverityColor(alert.severity) }]}>
            {alert.severity}
          </Text>
        </View>

        {/* Alert Info */}
        <View style={styles.infoCard}>
          <Text style={styles.alertTitle}>{alert.title}</Text>
          <Text style={styles.alertMessage}>{alert.message}</Text>
        </View>

        {/* Details Grid */}
        <View style={styles.detailsGrid}>
          <View style={styles.detailCard}>
            <MapPin size={20} color="#64748b" />
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={styles.detailValue}>{alert.barangayName}</Text>
          </View>
          <View style={styles.detailCard}>
            <Droplets size={20} color="#3b82f6" />
            <Text style={styles.detailLabel}>Water Level</Text>
            <Text style={styles.detailValue}>{alert.waterLevel} cm</Text>
          </View>
          <View style={styles.detailCard}>
            <Clock size={20} color="#64748b" />
            <Text style={styles.detailLabel}>Time</Text>
            <Text style={styles.detailValue}>
              {new Date(alert.timestamp).toLocaleTimeString()}
            </Text>
          </View>
          <View style={styles.detailCard}>
            <AlertTriangle size={20} color="#64748b" />
            <Text style={styles.detailLabel}>Type</Text>
            <Text style={styles.detailValue}>{alert.type}</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => router.back()}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.callButton}
            onPress={() => handleCall('911')}
          >
            <Phone size={20} color="#ffffff" />
            <Text style={styles.callButtonText}>Call Emergency</Text>
          </TouchableOpacity>
        </View>

        {/* Safety Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Safety Instructions</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipText}>• Stay away from flood waters</Text>
            <Text style={styles.tipText}>• Move to higher ground immediately</Text>
            <Text style={styles.tipText}>• Do not walk or drive through flooded areas</Text>
            <Text style={styles.tipText}>• Keep emergency supplies ready</Text>
            <Text style={styles.tipText}>• Monitor official updates</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    fontSize: 16,
    color: '#1e40af',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  severityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    borderRadius: 16,
    gap: 12,
  },
  severityText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 8,
  },
  alertMessage: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  detailCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  closeButton: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  callButton: {
    flex: 1,
    backgroundColor: '#ef4444',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  callButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  tipsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 12,
  },
  tipsList: {
    gap: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#64748b',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
