import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Gradients } from '../theme/tokens';

export type TabKey = 'Focus' | 'Avancer' | 'Parcours' | 'Défi' | 'Progression';

const TABS: { key: TabKey; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'Focus', icon: 'home' },
  { key: 'Avancer', icon: 'book' },
  { key: 'Parcours', icon: 'flag' },
  { key: 'Défi', icon: 'trophy' },
  { key: 'Progression', icon: 'trending-up' },
];

interface BottomTabBarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <LinearGradient
      colors={['#0e3e77', '#07244d', '#04142e']}
      style={styles.bar}
    >
      {TABS.map((tab, idx) => {
        const isActive = tab.key === activeTab;
        const showDivider = idx < TABS.length - 1 && !isActive && TABS[idx + 1].key !== activeTab;

        return (
          <View key={tab.key} style={styles.tabSlot}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onSelectTab(tab.key)}
              style={styles.tabTouch}
            >
              {isActive ? (
                <LinearGradient
                  colors={Gradients.goldTab}
                  start={{ x: 0.5, y: 0 }}
                  end={{ x: 0.5, y: 1 }}
                  style={styles.activeTile}
                >
                  <Ionicons name={tab.icon} size={23} color="#fff7d6" style={styles.activeIconShadow} />
                  <Text style={styles.activeLabel} numberOfLines={1}>
                    {tab.key}
                  </Text>
                </LinearGradient>
              ) : (
                <View style={styles.inactiveTile}>
                  <Ionicons name={tab.icon} size={22} color="#ffffff" />
                  <Text style={styles.inactiveLabel} numberOfLines={1}>
                    {tab.key}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            {showDivider ? <View style={styles.divider} /> : null}
          </View>
        );
      })}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  bar: {
    height: 68,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderTopWidth: 1.5,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.navBorder,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 6,
    paddingTop: 4,
    paddingBottom: 4,
    shadowColor: '#0653ac',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.75,
    shadowRadius: 12,
    elevation: 14,
  },
  tabSlot: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabTouch: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTile: {
    width: '94%',
    height: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#fff4b8',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#f5b832',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 6,
  },
  activeIconShadow: {
    textShadowColor: 'rgba(130, 75, 10, 0.45)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  activeLabel: {
    color: '#111d34',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 2,
  },
  inactiveTile: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveLabel: {
    color: Colors.ivory,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 3,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(120, 189, 243, 0.22)',
  },
});
