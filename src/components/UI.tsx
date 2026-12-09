import React from 'react';
import {
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Gradients, Radii, Spacing } from '../theme/tokens';

const horizonImg = require('../../assets/images/horizon.webp');

export const AppBackground: React.FC<{ children: React.ReactNode; style?: ViewStyle }> = ({
  children,
  style,
}) => (
  <ImageBackground source={horizonImg} style={[styles.bgRoot, style]} resizeMode="cover">
    <LinearGradient colors={Gradients.mainOverlay} style={StyleSheet.absoluteFill} />
    {children}
  </ImageBackground>
);

export const Panel: React.FC<{
  children: React.ReactNode;
  style?: ViewStyle;
  goldBorder?: boolean;
}> = ({ children, style, goldBorder }) => (
  <LinearGradient
    colors={Gradients.cobaltPanel}
    start={{ x: 0.15, y: 0 }}
    end={{ x: 0.85, y: 1 }}
    style={[
      styles.panel,
      goldBorder && { borderColor: Colors.goldBorder },
      style,
    ]}
  >
    {children}
  </LinearGradient>
);

export const GoldButton: React.FC<{
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  trailingIcon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  compact?: boolean;
}> = ({ title, onPress, icon, trailingIcon, style, compact }) => (
  <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.goldBtnWrap, style]}>
    <LinearGradient
      colors={Gradients.goldButton}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[styles.goldBtn, compact && { paddingVertical: 10, paddingHorizontal: 18 }]}
    >
      {icon ? <Ionicons name={icon} size={18} color={Colors.goldInk} style={{ marginRight: 8 }} /> : null}
      <Text style={[styles.goldBtnText, compact && { fontSize: 14 }]}>{title}</Text>
      {trailingIcon ? (
        <Ionicons name={trailingIcon} size={18} color={Colors.goldInk} style={{ marginLeft: 8 }} />
      ) : null}
    </LinearGradient>
  </TouchableOpacity>
);

export const GhostButton: React.FC<{
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  style?: ViewStyle;
}> = ({ title, onPress, icon, active, style }) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    style={[
      styles.ghostBtn,
      active && { borderColor: Colors.gold400, backgroundColor: 'rgba(208, 164, 89, 0.16)' },
      style,
    ]}
  >
    {icon ? <Ionicons name={icon} size={17} color={active ? Colors.gold200 : Colors.ivory} style={{ marginRight: 8 }} /> : null}
    <Text style={[styles.ghostBtnText, active && { color: Colors.gold200 }]}>{title}</Text>
  </TouchableOpacity>
);

export const ActionRow: React.FC<{
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  style?: ViewStyle;
}> = ({ title, subtitle, icon, onPress, style }) => (
  <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={style}>
    <LinearGradient
      colors={Gradients.actionRow}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.actionRow}
    >
      <Ionicons name={icon} size={19} color={Colors.gold300} style={{ marginRight: 12 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.actionRowTitle}>{title}</Text>
        {subtitle ? <Text style={styles.actionRowSub}>{subtitle}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.gold300} />
    </LinearGradient>
  </TouchableOpacity>
);

export const CircleIconButton: React.FC<{
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  size?: number;
  color?: string;
  style?: ViewStyle;
}> = ({ icon, onPress, size = 38, color = Colors.ivory, style }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={style}>
    <LinearGradient
      colors={Gradients.iconBtn}
      style={[
        styles.circleIconBtn,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Ionicons name={icon} size={Math.round(size * 0.48)} color={color} />
    </LinearGradient>
  </TouchableOpacity>
);

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  serif?: boolean;
}> = ({ title, subtitle, right, serif }) => (
  <View style={styles.sectionHeader}>
    <View style={{ flex: 1 }}>
      <Text style={[styles.sectionTitle, serif && { fontFamily: Fonts.serif }]}>{title}</Text>
      {subtitle ? <Text style={styles.sectionSub}>{subtitle}</Text> : null}
    </View>
    {right}
  </View>
);

export const Pill: React.FC<{
  label: string;
  active?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}> = ({ label, active, onPress, style }) => (
  <TouchableOpacity
    disabled={!onPress}
    onPress={onPress}
    activeOpacity={0.8}
    style={[styles.pill, active && styles.pillActive, style]}
  >
    <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
  </TouchableOpacity>
);

export const SheetModal: React.FC<{
  visible: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ visible, title, subtitle, onClose, children, footer }) => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalBackdrop}>
      <LinearGradient colors={['#0d3269', '#071d45', '#051432']} style={styles.modalCard}>
        <View style={styles.modalHandle} />
        <View style={styles.modalHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.modalTitle}>{title}</Text>
            {subtitle ? <Text style={styles.modalSubtitle}>{subtitle}</Text> : null}
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Ionicons name="close" size={20} color={Colors.ivory} />
          </TouchableOpacity>
        </View>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 16 }}>
          {children}
        </ScrollView>
        {footer ? <View style={styles.modalFooter}>{footer}</View> : null}
      </LinearGradient>
    </View>
  </Modal>
);

export const CobaltCard = Panel;
export const OutlineButton = GhostButton;

const styles = StyleSheet.create({
  bgRoot: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  panel: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md,
    overflow: 'hidden',
  },
  goldBtnWrap: {
    borderRadius: Radii.pill,
    shadowColor: '#d7932b',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  goldBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#fff0a7',
  },
  goldBtnText: {
    color: Colors.goldInk,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.2,
  },
  ghostBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.5)',
    backgroundColor: 'rgba(8, 34, 74, 0.72)',
  },
  ghostBtnText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 14,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: Colors.cobaltStroke,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  actionRowTitle: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '700',
  },
  actionRowSub: {
    color: Colors.ivory60,
    fontSize: 12,
    marginTop: 2,
  },
  circleIconBtn: {
    borderWidth: 1,
    borderColor: '#6fadd9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    color: Colors.ivory,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSub: {
    color: Colors.ivory60,
    fontSize: 13,
    marginTop: 2,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(10, 32, 68, 0.75)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  pillActive: {
    backgroundColor: 'rgba(208, 164, 89, 0.18)',
    borderColor: Colors.gold400,
  },
  pillText: {
    color: Colors.ivory80,
    fontSize: 13,
    fontWeight: '600',
  },
  pillTextActive: {
    color: Colors.gold200,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3, 11, 28, 0.78)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    borderTopWidth: 1.5,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.45)',
    paddingHorizontal: Spacing.md,
    paddingTop: 10,
    paddingBottom: 22,
    maxHeight: '86%',
  },
  modalHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(246, 242, 230, 0.3)',
    marginBottom: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 22,
    fontWeight: '700',
  },
  modalSubtitle: {
    color: Colors.ivory60,
    fontSize: 13,
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(8, 35, 76, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalFooter: {
    paddingTop: 10,
  },
});
