import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { useApp } from '../store/AppContext';

interface TopBarProps {
  onOpenProfile: () => void;
  onOpenBible: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenProfile,
  onOpenBible,
  onOpenNotifications,
  onOpenSettings,
}) => {
  const { state } = useApp();
  const initials = state.displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'IN';

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.avatarBtn} onPress={onOpenProfile} activeOpacity={0.8}>
        <Text style={styles.avatarText}>{initials}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.brandBtn} onPress={onOpenBible} activeOpacity={0.85}>
        <Ionicons name="book-outline" size={16} color={Colors.brandGold} style={{ marginRight: 6 }} />
        <Text style={styles.brandText}>PRO VERSETS+</Text>
      </TouchableOpacity>

      <View style={styles.rightActions}>
        <TouchableOpacity style={styles.iconBtn} onPress={onOpenNotifications} activeOpacity={0.8}>
          <Ionicons name="notifications-outline" size={20} color={Colors.ivory} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconBtn} onPress={onOpenSettings} activeOpacity={0.8}>
          <Ionicons name="settings-outline" size={20} color={Colors.ivory} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    backgroundColor: Colors.navy950,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(120, 189, 243, 0.16)',
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.navy700,
    borderWidth: 1,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.gold200,
    fontWeight: '700',
    fontSize: 13,
  },
  brandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.navy800,
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.45)',
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  brandText: {
    color: Colors.gold200,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.8,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.ivory08,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
