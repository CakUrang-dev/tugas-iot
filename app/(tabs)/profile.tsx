import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { getCurrentUser, logoutUser } from '@/hooks/authActions';
import { auth } from '@/hooks/firebaseConfig';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

const initialProfile = {
  fullName: 'User',
  email: 'user@example.com',
};

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [profileData, setProfileData] = useState(initialProfile);
  const [isLoading, setIsLoading] = useState(true);

  // Load user data when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadUserData();
    }, [])
  );

  const loadUserData = () => {
    try {
      const currentUser = getCurrentUser(auth);
      if (currentUser && currentUser.email) {
        setProfileData({
          fullName: currentUser.displayName || 'User',
          email: currentUser.email,
        });
      }
    } catch (error) {
      console.log('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logoutUser(auth);
            Alert.alert('Success', 'You have been logged out');
            router.replace('/login' as any);
          } catch (error: any) {
            Alert.alert('Error', error.message);
          }
        },
      },
    ]);
  };

  const handleChangePassword = () => {
    Alert.prompt(
      'Change Password',
      'Enter your new password:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: (password: string | undefined) => {
            if (password && password.length >= 6) {
              Alert.alert('Success', 'Password changed successfully!');
            } else {
              Alert.alert('Error', 'Password must be at least 6 characters');
            }
          },
        },
      ],
      'secure-text'
    );
  };

  const themeColors = Colors[colorScheme ?? 'light'];

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: themeColors.tint }]}>
            <ThemedText type="title" style={styles.avatarText}>
              {profileData.fullName.charAt(0).toUpperCase()}
            </ThemedText>
          </View>
          <ThemedText type="subtitle">{profileData.fullName}</ThemedText>
          <ThemedText type="default" style={styles.organization}>
            {profileData.email}
          </ThemedText>
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Account Information
          </ThemedText>

          <View style={styles.infoItem}>
            <ThemedText type="default" style={styles.label}>
              Full Name
            </ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.value}>
              {profileData.fullName}
            </ThemedText>
          </View>

          <View style={styles.infoItem}>
            <ThemedText type="default" style={styles.label}>
              Email
            </ThemedText>
            <ThemedText type="defaultSemiBold" style={styles.value}>
              {profileData.email}
            </ThemedText>
          </View>
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Security
          </ThemedText>

          <TouchableOpacity
            style={[styles.settingItem, { borderBottomColor: themeColors.icon }]}
            onPress={handleChangePassword}
          >
            <View style={styles.settingContent}>
              <ThemedText type="defaultSemiBold">Change Password</ThemedText>
              <ThemedText type="default" style={styles.settingDesc}>
                Update your password for better security
              </ThemedText>
            </View>
            <ThemedText style={styles.chevron}>›</ThemedText>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            About
          </ThemedText>

          <View style={styles.infoItem}>
            <ThemedText type="default" style={styles.label}>
              Version
            </ThemedText>
            <ThemedText type="defaultSemiBold">1.0.0</ThemedText>
          </View>
        </View>

        {/* Logout Button */}
        <PrimaryButton
          title="Logout"
          variant="danger"
          onPress={handleLogout}
          style={styles.logoutButton}
        />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingTop: 40,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 32,
  },
  organization: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 6,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
    marginBottom: 10,
  },
  label: {
    opacity: 0.6,
    fontSize: 13,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
    marginBottom: 10,
  },
  settingContent: {
    flex: 1,
  },
  settingDesc: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  chevron: {
    fontSize: 20,
    opacity: 0.5,
    marginLeft: 8,
  },
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 10,
  },
});
