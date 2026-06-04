import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import React from 'react';
import { ActivityIndicator, Alert, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../../firebaseConfig';
import { useAuth } from '../../hooks/useAuth';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, loading, isLoggedIn } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.replace('/');
    } catch (e: any) {
      Alert.alert('Logout Error', e?.message || 'Could not sign out');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.box}>
          <Text style={styles.title}>Welcome</Text>
          <Text style={styles.subtitle}>Sign in or create an account to view your dashboard.</Text>

          <TouchableOpacity style={styles.primary} onPress={() => router.push('/auth/login')}>
            <Text style={styles.primaryText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.ghost} onPress={() => router.push('/auth/register')}>
            <Text style={styles.ghostText}>Create Account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>{user?.email}</Text>

        <TouchableOpacity style={styles.primary} onPress={() => router.push({
          pathname: '/rooms' as any,
          params: { price: '1200', location: 'Ubungo', description: 'A nice room in Ubungo', direction: 'North', images: JSON.stringify(['https://picsum.photos/400/200']) },
        })}>
          <Text style={styles.primaryText}>My Listings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ghost} onPress={handleSignOut}>
          <Text style={styles.ghostText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  box: { padding: 20, marginTop: 40 },
  title: { fontSize: 28, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  subtitle: { color: '#64748b', marginBottom: 20 },
  primary: { backgroundColor: '#3b82f6', padding: 12, borderRadius: 8, marginBottom: 10, alignItems: 'center' },
  primaryText: { color: 'white', fontWeight: '600' },
  ghost: { padding: 12, borderRadius: 8, alignItems: 'center' },
  ghostText: { color: '#3b82f6', fontWeight: '600' },
});
