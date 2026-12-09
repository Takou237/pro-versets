import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients, Radii, Spacing } from '../theme/tokens';

export const CobaltCard: React.FC<{
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}> = ({ children, style, onPress }) => {
  const inner = (
    <LinearGradient
      colors={[...Gradients.cobaltPanel]}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={[styles.cobaltCard, style]}
    >
      {children}
    </LinearGradient>
  );
  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.85} onPress={onPress}>
        {inner}
      </TouchableOpacity>
    );
  }
  return inner;
};

export const GoldButton: React.FC<{
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  disabled?: boolean;
}> = ({ title, onPress, icon, style, disabled }) => (
  <TouchableOpacity
    activeOpacity={0.85}
    onPress={onPress}
    disabled={disabled}
    style={[disabled && { opacity: 0.5 }, style]}
  >
    <LinearGradient
      colors={[...Gradients.goldButton]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.goldBtn}
    >
      {icon && <Ionicons name={icon} size={18} color={Colors.goldInk} style={{ marginRight: 8 }} />}
      <Text style={styles.goldBtnText}>{title}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

export const OutlineButton: React.FC<{
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  active?: boolean;
}> = ({ title, onPress, icon, style, active }) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    style={[
      styles.outlineBtn,
      active && { borderColor: Colors.gold300, backgroundColor: 'rgba(208,164,89,0.16)' },
      style,
    ]}
  >
    {icon && (
      <Ionicons
        name={icon}
        size={17}
        color={active ? Colors.gold200 : Colors.ivory}
        style={{ marginRight: 8 }}
      />
    )}
    <Text style={[styles.outlineBtnText, active && { color: Colors.gold200 }]}>{title}</Text>
  </TouchableOpacity>
);

export const AppModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ visible, onClose, title, subtitle, children }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
    <View style={styles.modalBackdrop}>
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      <View style={styles.modalCard}>
        <View style={styles.modalHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.modalTitle}>{title}</Text>
            {subtitle ? <Text style={styles.modalSubtitle}>{subtitle}</Text> : null}
          </View>
          <TouchableOpacity onPress={onClose} style={styles.modalCloseBtn} hitSlop={10}>
            <Ionicons name="close" size={20} color={Colors.ivory80} />
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 480 }}>
          {children}
        </ScrollView>
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  cobaltCard: {
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  goldBtn: {
    borderRadius: Radii.pill,
    paddingVertical: 13,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldBtnText: {
    color: Colors.goldInk,
    fontWeight: '700',
    fontSize: 15,
  },
  outlineBtn: {
    borderRadius: Radii.pill,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.ivory08,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtnText: {
    color: Colors.ivory,
    fontWeight: '600',
    fontSize: 14,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 7, 18, 0.78)',
    justifyContent: 'center',
    padding: Spacing.md,
  },
  modalCard: {
    backgroundColor: Colors.navy800,
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Colors.cobaltEdge,
    padding: Spacing.lg,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    color: Colors.gold200,
    fontSize: 20,
    fontWeight: '700',
  },
  modalSubtitle: {
    color: Colors.ivory60,
    fontSize: 13,
    marginTop: 2,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: Colors.ivory08,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
});
