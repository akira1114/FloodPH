import { ProfileScreen } from '../../components/ProfileScreen';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../lib/store';

export default function ProfileTab() {
  const router = useRouter();
  const { logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return <ProfileScreen onLogout={handleLogout} />;
}
