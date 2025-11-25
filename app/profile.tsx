import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+62 812 3456 7890',
    location: 'Jakarta, Indonesia',
    organization: 'Traffic Management Division',
    bio: 'Dedicated to improving urban traffic flow',
  });

  const [editData, setEditData] = useState(profileData);

  const handleEditToggle = () => {
    if (isEditing) {
      // Save changes
      setProfileData(editData);
      Alert.alert('Success', 'Profile updated successfully!');
    }
    setIsEditing(!isEditing);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          // TODO: Implement Firebase logout
          router.replace('/login' as any);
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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Avatar Section */}
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: themeColors.tint }
            ]}
          >
            <ThemedText type="title" style={styles.avatarText}>
              {profileData.fullName.charAt(0).toUpperCase()}
            </ThemedText>
          </View>
          <ThemedText type="subtitle" style={styles.name}>
            {profileData.fullName}
          </ThemedText>
          <ThemedText type="default" style={styles.organization}>
            {profileData.organization}
          </ThemedText>
        </View>

        {/* Edit Button */}
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={[
              styles.actionButton,
              { backgroundColor: themeColors.tint }
            ]}
            onPress={handleEditToggle}
          >
            <ThemedText type="defaultSemiBold" style={styles.actionButtonText}>
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Profile Information Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Personal Information
          </ThemedText>

          {/* Full Name */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Full Name
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.input,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                value={editData.fullName}
                onChangeText={(text) =>
                  setEditData({ ...editData, fullName: text })
                }
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.fullName}
              </ThemedText>
            )}
          </View>

          {/* Email */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Email Address
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.input,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                keyboardType="email-address"
                value={editData.email}
                onChangeText={(text) =>
                  setEditData({ ...editData, email: text })
                }
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.email}
              </ThemedText>
            )}
          </View>

          {/* Phone */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Phone Number
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.input,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                keyboardType="phone-pad"
                value={editData.phone}
                onChangeText={(text) =>
                  setEditData({ ...editData, phone: text })
                }
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.phone}
              </ThemedText>
            )}
          </View>

          {/* Location */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Location
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.input,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                value={editData.location}
                onChangeText={(text) =>
                  setEditData({ ...editData, location: text })
                }
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.location}
              </ThemedText>
            )}
          </View>

          {/* Organization */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Organization
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.input,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                value={editData.organization}
                onChangeText={(text) =>
                  setEditData({ ...editData, organization: text })
                }
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.organization}
              </ThemedText>
            )}
          </View>

          {/* Bio */}
          <View style={styles.infoGroup}>
            <ThemedText type="defaultSemiBold" style={styles.label}>
              Bio
            </ThemedText>
            {isEditing ? (
              <TextInput
                style={[
                  styles.bioInput,
                  { 
                    borderColor: themeColors.icon,
                    color: themeColors.text,
                  }
                ]}
                value={editData.bio}
                onChangeText={(text) =>
                  setEditData({ ...editData, bio: text })
                }
                multiline
                numberOfLines={4}
              />
            ) : (
              <ThemedText type="default" style={styles.value}>
                {profileData.bio}
              </ThemedText>
            )}
          </View>
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Security & Account
          </ThemedText>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleChangePassword}
          >
            <View style={styles.settingContent}>
              <ThemedText type="defaultSemiBold">Change Password</ThemedText>
              <ThemedText type="default" style={styles.settingDescription}>
                Update your password for better security
              </ThemedText>
            </View>
            <ThemedText style={styles.arrow}>›</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingContent}>
              <ThemedText type="defaultSemiBold">
                Two-Factor Authentication
              </ThemedText>
              <ThemedText type="default" style={styles.settingDescription}>
                Add an extra layer of security
              </ThemedText>
            </View>
            <ThemedText style={styles.arrow}>›</ThemedText>
          </TouchableOpacity>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            App Information
          </ThemedText>

          <View style={styles.infoItem}>
            <ThemedText type="default" style={styles.infoLabel}>
              App Version
            </ThemedText>
            <ThemedText type="defaultSemiBold">1.0.0</ThemedText>
          </View>

          <View style={styles.infoItem}>
            <ThemedText type="default" style={styles.infoLabel}>
              Build Number
            </ThemedText>
            <ThemedText type="defaultSemiBold">001</ThemedText>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={[
            styles.logoutButton,
            { borderColor: '#f44336' }
          ]}
          onPress={handleLogout}
        >
          <ThemedText type="defaultSemiBold" style={styles.logoutButtonText}>
            Logout
          </ThemedText>
        </TouchableOpacity>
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
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#fff',
    fontSize: 40,
  },
  name: {
    fontSize: 20,
    marginBottom: 4,
  },
  organization: {
    fontSize: 12,
    opacity: 0.6,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 30,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  infoGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 12,
    marginBottom: 6,
    opacity: 0.7,
  },
  value: {
    fontSize: 14,
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    height: 44,
  },
  bioInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
    marginBottom: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingDescription: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  arrow: {
    fontSize: 20,
    opacity: 0.5,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(26, 35, 126, 0.05)',
    marginBottom: 12,
  },
  infoLabel: {
    opacity: 0.6,
  },
  logoutButton: {
    marginHorizontal: 20,
    borderWidth: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  logoutButtonText: {
    color: '#f44336',
    fontSize: 16,
  },
});
