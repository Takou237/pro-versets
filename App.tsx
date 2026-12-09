import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { AppProvider } from './src/store/AppContext';
import { Colors } from './src/theme/tokens';
import { TopBar } from './src/components/TopBar';
import { OpeningVerseModal } from './src/components/OpeningVerseModal';
import {
  HabitCheckModal,
  NotificationsModal,
  ProfileModal,
} from './src/components/GlobalModals';

import { FocusScreen } from './src/screens/FocusScreen';
import { AvancerScreen } from './src/screens/AvancerScreen';
import { ParcoursScreen } from './src/screens/ParcoursScreen';
import { DefiScreen } from './src/screens/DefiScreen';
import { ProgressionScreen } from './src/screens/ProgressionScreen';
import { BibleScreen } from './src/screens/BibleScreen';
import { PracticeScreen } from './src/screens/PracticeScreen';
import { StudioScreen } from './src/screens/StudioScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import {
  AuthScreen,
  CollectionScreen,
  KidsScreen,
  NewEngagementScreen,
} from './src/screens/SecondaryScreens';

type TabParamList = {
  Focus: undefined;
  Avancer: undefined;
  Parcours: undefined;
  Défi: undefined;
  Progression: undefined;
};

type OverlayRoute =
  | { name: 'none' }
  | { name: 'bible' }
  | { name: 'settings' }
  | { name: 'collection' }
  | { name: 'practice'; verseId?: string }
  | { name: 'studio'; challengers?: string[] }
  | { name: 'engagement' }
  | { name: 'kids' }
  | { name: 'auth' };

const Tab = createBottomTabNavigator<TabParamList>();

function MainApp() {
  const [showOpeningVerse, setShowOpeningVerse] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHabits, setShowHabits] = useState(false);
  const [overlay, setOverlay] = useState<OverlayRoute>({ name: 'none' });

  const renderOverlay = () => {
    switch (overlay.name) {
      case 'bible':
        return <BibleScreen onBack={() => setOverlay({ name: 'none' })} />;
      case 'settings':
        return <SettingsScreen onBack={() => setOverlay({ name: 'none' })} />;
      case 'collection':
        return (
          <CollectionScreen
            onBack={() => setOverlay({ name: 'none' })}
            onPractice={(verseId) => setOverlay({ name: 'practice', verseId })}
          />
        );
      case 'practice':
        return (
          <PracticeScreen
            initialVerseId={overlay.verseId}
            onBack={() => setOverlay({ name: 'none' })}
          />
        );
      case 'studio':
        return (
          <StudioScreen
            challengers={overlay.challengers}
            onBack={() => setOverlay({ name: 'none' })}
            onOpenSettings={() => setOverlay({ name: 'settings' })}
          />
        );
      case 'engagement':
        return <NewEngagementScreen onBack={() => setOverlay({ name: 'none' })} />;
      case 'kids':
        return (
          <KidsScreen
            onBack={() => setOverlay({ name: 'none' })}
            onStartKidsChallenge={() => setOverlay({ name: 'studio' })}
          />
        );
      case 'auth':
        return <AuthScreen onBack={() => setOverlay({ name: 'none' })} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="light" />

      {overlay.name !== 'none' ? (
        <View style={{ flex: 1 }}>{renderOverlay()}</View>
      ) : (
        <View style={{ flex: 1 }}>
          <TopBar
            onOpenProfile={() => setShowProfile(true)}
            onOpenBible={() => setOverlay({ name: 'bible' })}
            onOpenNotifications={() => setShowNotifications(true)}
            onOpenSettings={() => setOverlay({ name: 'settings' })}
          />

          <NavigationContainer>
            <Tab.Navigator
              screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                  backgroundColor: Colors.navy950,
                  borderTopColor: Colors.navBorder,
                  borderTopWidth: 1,
                  height: 68,
                  paddingBottom: 10,
                  paddingTop: 8,
                },
                tabBarActiveTintColor: Colors.brandGold,
                tabBarInactiveTintColor: Colors.ivory60,
                tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
                tabBarIcon: ({ color, size }) => {
                  const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
                    Focus: 'compass-outline',
                    Avancer: 'arrow-up-circle-outline',
                    Parcours: 'map-outline',
                    Défi: 'trophy-outline',
                    Progression: 'stats-chart-outline',
                  };
                  return <Ionicons name={icons[route.name]} size={size} color={color} />;
                },
              })}
            >
              <Tab.Screen name="Focus">
                {({ navigation }) => (
                  <FocusScreen
                    onNavigateTab={(tab) => navigation.navigate(tab)}
                    onOpenBible={() => setOverlay({ name: 'bible' })}
                    onOpenCollection={() => setOverlay({ name: 'collection' })}
                    onOpenPractice={(verseId) => setOverlay({ name: 'practice', verseId })}
                    onOpenNewEngagement={() => setOverlay({ name: 'engagement' })}
                    onOpenAuth={() => setOverlay({ name: 'auth' })}
                    onOpenHabits={() => setShowHabits(true)}
                  />
                )}
              </Tab.Screen>
              <Tab.Screen name="Avancer">
                {() => (
                  <AvancerScreen
                    onOpenBible={() => setOverlay({ name: 'bible' })}
                    onOpenCollection={() => setOverlay({ name: 'collection' })}
                    onOpenPractice={(verseId) => setOverlay({ name: 'practice', verseId })}
                    onOpenNewEngagement={() => setOverlay({ name: 'engagement' })}
                    onOpenSettings={() => setOverlay({ name: 'settings' })}
                  />
                )}
              </Tab.Screen>
              <Tab.Screen name="Parcours">
                {() => <ParcoursScreen onStartChallenge={() => setOverlay({ name: 'studio' })} />}
              </Tab.Screen>
              <Tab.Screen name="Défi">
                {({ navigation }) => (
                  <DefiScreen
                    onOpenStudio={(challengers) => setOverlay({ name: 'studio', challengers })}
                    onOpenKids={() => setOverlay({ name: 'kids' })}
                    onOpenSettings={() => setOverlay({ name: 'settings' })}
                    onOpenAuth={() => setOverlay({ name: 'auth' })}
                    onNavigateParcours={() => navigation.navigate('Parcours')}
                  />
                )}
              </Tab.Screen>
              <Tab.Screen name="Progression">
                {({ navigation }) => (
                  <ProgressionScreen
                    onOpenCollection={() => setOverlay({ name: 'collection' })}
                    onNavigateParcours={() => navigation.navigate('Parcours')}
                  />
                )}
              </Tab.Screen>
            </Tab.Navigator>
          </NavigationContainer>
        </View>
      )}

      <OpeningVerseModal
        visible={showOpeningVerse}
        onContinue={() => setShowOpeningVerse(false)}
      />
      <ProfileModal
        visible={showProfile}
        onClose={() => setShowProfile(false)}
        onOpenAuth={() => setOverlay({ name: 'auth' })}
        onOpenSettings={() => setOverlay({ name: 'settings' })}
      />
      <NotificationsModal
        visible={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
      <HabitCheckModal visible={showHabits} onClose={() => setShowHabits(false)} />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <MainApp />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.navy950,
  },
});
