import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients, Radii, Spacing } from '../theme/tokens';
import { useApp } from '../store/AppContext';
import { CircleIconButton } from './UI';

const logoImg = require('../../assets/images/logo.webp');

export type TopBarVariant = 'focus' | 'subtab' | 'parcours' | 'secondary';

interface TopBarProps {
  variant?: TopBarVariant;
  onBack?: () => void;
  onOpenProfile: () => void;
  onOpenBible: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  onOpenInfo?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  variant = 'focus',
  onBack,
  onOpenProfile,
  onOpenBible,
  onOpenNotifications,
  onOpenSettings,
  onOpenInfo,
}) => {
  const { state } = useApp();
  const initials =
    state.displayName
      .split(' ')
      .map((p) => p[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'IN';

  const level = Math.floor(state.masteredIds.length / 10) + 1;

  if (variant === 'parcours') {
    return (
      <View style={styles.floatingRow}>
        {onBack ? <CircleIconButton icon="arrow-back" onPress={onBack} size={38} /> : <View />}
      </View>
    );
  }

  if (variant === 'focus') {
    return (
      <View style={styles.focusWrap}>
        <LinearGradient
          colors={['rgba(14, 58, 108, 0.72)', 'rgba(7, 29, 64, 0.90)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.focusPill}
        >
          <TouchableOpacity style={styles.avatarRingOuter} onPress={onOpenProfile} activeOpacity={0.8}>
            <View style={styles.avatarRingInner}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={onOpenBible} activeOpacity={0.85} style={styles.logoBtn}>
            <Image source={logoImg} style={styles.logoImg} resizeMode="contain" />
          </TouchableOpacity>

          <View style={styles.rightActions}>
            <CircleIconButton icon="notifications-outline" onPress={onOpenNotifications} size={38} />
            <CircleIconButton icon="settings-outline" onPress={onOpenSettings} size={38} />
          </View>
        </LinearGradient>
      </View>
    );
  }

  if (variant === 'secondary') {
    return (
      <View style={styles.subtabRow}>
        <View style={styles.leftGroup}>
          {onBack ? <CircleIconButton icon="arrow-back" onPress={onBack} size={38} /> : null}
          <TouchableOpacity onPress={onOpenBible} activeOpacity={0.85}>
            <Image source={logoImg} style={styles.logoImgSmall} resizeMode="contain" />
          </TouchableOpacity>
        </View>
        <View style={styles.rightActions}>
          <CircleIconButton icon="notifications-outline" onPress={onOpenNotifications} size={38} />
          <TouchableOpacity style={styles.avatarCircleSmall} onPress={onOpenProfile} activeOpacity={0.8}>
            <Text style={styles.avatarText}>{initials[0] || 'I'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // variant === 'subtab' (Avancer, Défi, Progression)
  return (
    <View style={styles.focusWrap}>
      <LinearGradient
        colors={['rgba(14, 58, 108, 0.72)', 'rgba(7, 29, 64, 0.90)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.focusPill}
      >
        <View style={styles.leftGroup}>
          {onBack ? <CircleIconButton icon="arrow-back" onPress={onBack} size={36} /> : null}
          <TouchableOpacity style={styles.avatarRingOuterSmall} onPress={onOpenProfile} activeOpacity={0.8}>
            <View style={styles.avatarRingInnerSmall}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={onOpenBible} activeOpacity={0.85}>
            <Image source={logoImg} style={styles.logoImgSmall} resizeMode="contain" />
          </TouchableOpacity>
        </View>

        <View style={styles.rightBadges}>
          <View style={styles.statPillGold}>
            <Ionicons name="star-outline" size={12} color={Colors.gold300} style={{ marginRight: 4 }} />
            <Text style={styles.statPillText}>Niv. {level}</Text>
          </View>
          <View style={styles.statPill}>
            <Ionicons name="flame-outline" size={12} color={Colors.ivory80} style={{ marginRight: 3 }} />
            <Text style={styles.statPillText}>{state.sessionsCount} j</Text>
          </View>
          <TouchableOpacity
            onPress={onOpenInfo || onOpenSettings}
            activeOpacity={0.8}
            style={styles.infoBtn}
          >
            <Ionicons name="information-circle-outline" size={18} color={Colors.ivory80} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  focusWrap: {
    paddingHorizontal: Spacing.md,
    paddingTop: 6,
    paddingBottom: 6,
  },
  focusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.55)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: '#00112e',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 5,
  },
  avatarRingOuter: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(11, 46, 96, 0.8)',
  },
  avatarRingInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.45)',
    backgroundColor: '#0d366d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRingOuterSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(11, 46, 96, 0.85)',
  },
  avatarRingInnerSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#0d366d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircleSmall: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.2,
    borderColor: Colors.gold400,
    backgroundColor: 'rgba(13, 54, 109, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Colors.ivory,
    fontWeight: '800',
    fontSize: 12,
  },
  logoBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImg: {
    width: 98,
    height: 44,
  },
  logoImgSmall: {
    width: 78,
    height: 36,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subtabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: 8,
    paddingBottom: 6,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rightBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statPillGold: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(10, 32, 68, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.65)',
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(10, 32, 68, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.35)',
  },
  statPillText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 12,
  },
  infoBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(10, 32, 68, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingRow: {
    position: 'absolute',
    top: 8,
    left: Spacing.md,
    zIndex: 20,
  },
});
