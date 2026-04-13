import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Bell, Volume2, MapPin, Moon, Globe, Shield, Info } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={24} color="#1e40af" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <Bell size={20} color="#64748b" />
              <Text style={styles.settingText}>Push Notifications</Text>
              <View style={styles.toggleOn}>
                <Text style={styles.toggleText}>ON</Text>
              </View>
            </View>
            <View style={styles.settingItem}>
              <Volume2 size={20} color="#64748b" />
              <Text style={styles.settingText}>Alert Sound</Text>
              <View style={styles.toggleOn}>
                <Text style={styles.toggleText}>ON</Text>
              </View>
            </View>
            <View style={styles.settingItem}>
              <MapPin size={20} color="#64748b" />
              <Text style={styles.settingText}>Location Alerts</Text>
              <View style={styles.toggleOn}>
                <Text style={styles.toggleText}>ON</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <Moon size={20} color="#64748b" />
              <Text style={styles.settingText}>Dark Mode</Text>
              <View style={styles.toggleOff}>
                <Text style={[styles.toggleText, { color: '#64748b' }]}>OFF</Text>
              </View>
            </View>
            <View style={styles.settingItem}>
              <Globe size={20} color="#64748b" />
              <Text style={styles.settingText}>Language</Text>
              <Text style={styles.settingValue}>English</Text>
            </View>
          </View>
        </View>

        {/* Privacy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <Shield size={20} color="#64748b" />
              <Text style={styles.settingText}>Location Permission</Text>
              <Text style={styles.settingValue}>Enabled</Text>
            </View>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.settingsList}>
            <View style={styles.settingItem}>
              <Info size={20} color="#64748b" />
              <Text style={styles.settingText}>App Version</Text>
              <Text style={styles.settingValue}>1.0.0</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  settingsList: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: '#0f172a',
    marginLeft: 12,
  },
  settingValue: {
    fontSize: 14,
    color: '#64748b',
  },
  toggleOn: {
    backgroundColor: '#dcfce7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  toggleOff: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22c55e',
  },
});
