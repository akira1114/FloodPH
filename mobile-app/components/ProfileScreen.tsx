import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { User, Phone, Shield, Bell, Volume2, MapPin, LogOut, Settings, Info, ChevronRight } from 'lucide-react-native';
import { useAuthStore, useFloodStore } from '../lib/store';

interface ProfileScreenProps {
  onLogout: () => void;
}

export function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const { user, logout } = useAuthStore();
  const { lastUpdate } = useFloodStore();

  const emergencyContacts = [
    { name: 'DRRMO Office', number: '911', icon: Shield },
    { name: 'Fire Station', number: '(046) 417-1234', icon: Shield },
    { name: 'Police Station', number: '(046) 417-5678', icon: Shield },
    { name: 'Barangay Hall', number: '(046) 417-9012', icon: Phone },
  ];

  const handleCall = (number: string, name: string) => {
    Alert.alert(
      `Call ${name}`,
      `Do you want to call ${number}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Linking.openURL(`tel:${number}`) }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            onLogout();
          }
        }
      ]
    );
  };

  const handleSettingsPress = () => {
    Alert.alert('Settings', 'Settings page coming soon!');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* User Profile */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <User color="#ffffff" size={32} />
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
          <Text style={styles.userRole}>
            {user?.role === 'ADMIN' ? 'Administrator' : user?.role === 'OPERATOR' ? 'Operator' : 'Resident'}
          </Text>
          {user?.email && <Text style={styles.userEmail}>{user.email}</Text>}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={handleSettingsPress} activeOpacity={0.7}>
          <Settings size={20} color="#0D9488" />
          <Text style={styles.actionText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={handleLogout} activeOpacity={0.7}>
          <LogOut size={20} color="#DC2626" />
          <Text style={[styles.actionText, { color: '#DC2626' }]}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        <View style={styles.contactsList}>
          {emergencyContacts.map((contact, index) => (
            <TouchableOpacity
              key={index}
              style={styles.contactItem}
              onPress={() => handleCall(contact.number, contact.name)}
              activeOpacity={0.7}
            >
              <View style={styles.contactIcon}>
                <contact.icon size={22} color="#0D9488" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactNumber}>{contact.number}</Text>
              </View>
              <View style={styles.callButton}>
                <Phone size={18} color="#16A34A" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Notification Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingsList}>
          <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
            <Bell size={20} color="#64748B" />
            <Text style={styles.settingText}>Push Notifications</Text>
            <View style={styles.toggleOn}>
              <Text style={styles.toggleText}>ON</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
            <Volume2 size={20} color="#64748B" />
            <Text style={styles.settingText}>Alert Sound</Text>
            <View style={styles.toggleOn}>
              <Text style={styles.toggleText}>ON</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
            <MapPin size={20} color="#64748B" />
            <Text style={styles.settingText}>Location Alerts</Text>
            <View style={styles.toggleOn}>
              <Text style={styles.toggleText}>ON</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.aboutCard}>
          <View style={styles.aboutRow}>
            <Info size={16} color="#64748B" />
            <Text style={styles.aboutText}>Bacoor City Flood Early Warning System</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version:</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Last Update:</Text>
            <Text style={styles.aboutValue}>
              {lastUpdate ? lastUpdate.toLocaleString() : '---'}
            </Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>© 2024</Text>
            <Text style={styles.aboutValue}>Bacoor City DRRMO</Text>
          </View>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  profileCard: {
    backgroundColor: '#0D9488',
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    marginLeft: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  userRole: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  userEmail: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    padding: 16,
    paddingTop: 0,
    marginBottom: 8,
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
  toggleOn: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
  },
  toggleText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#16A34A',
  },
  aboutCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    color: '#0F172A',
    marginLeft: 8,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },
  aboutLabel: {
    fontSize: 13,
    color: '#64748B',
    width: 90,
    fontWeight: '500',
  },
  aboutValue: {
    fontSize: 13,
    color: '#0F172A',
    flex: 1,
  },
});
