import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppProvider } from './src/store/AppContext';
import { Colors } from './src/theme/tokens';
import { AppBackground } from './src/components/UI';
import { TopBar } from './src/components/TopBar';
import { BottomTabBar, TabKey } from './src/components/BottomTabBar';
import { OpeningVerseModal } from './src/components/OpeningVerseModal';
import { HabitCheckModal, NotificationsModal, ProfileModal } from './src/components/GlobalModals';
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

type OverlayScreen =
  | { name: 'none' }
  | { name: 'bible' }
  | { name: 'practice'; verseId?: string; count?: number }
  | { name: 'studio'; challengers?: number }
  | { name: 'settings' }
  | { name: 'collection' }
  | { name: 'engagement' }
  | { name: 'kids' }
  | { name: 'auth' };

function MainApp() {
  const [activeTab, setActiveTab] = useState<TabKey>('Focus');
  const [showOpeningVerse, setShowOpeningVerse] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHabits, setShowHabits] = useState(false);
  const [overlay, setOverlay] = useState<OverlayScreen>({ name: 'none' });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Focus':
        return (
          <FocusScreen
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenBible={() => setOverlay({ name: 'bible' })}
            onOpenCollection={() => setOverlay({ name: 'collection' })}
            onOpenPractice={(verseId) => setOverlay({ name: 'practice', verseId })}
            onOpenNewEngagement={() => setOverlay({ name: 'engagement' })}
            onOpenAuth={() => setOverlay({ name: 'auth' })}
            onOpenHabits={() => setShowHabits(true)}
          />
        );
      case 'Avancer':
        return (
          <AvancerScreen
            onOpenBible={() => setOverlay({ name: 'bible' })}
            onOpenCollection={() => setOverlay({ name: 'collection' })}
            onOpenPractice={(verseId, count) => setOverlay({ name: 'practice', verseId, count })}
            onOpenNewEngagement={() => setOverlay({ name: 'engagement' })}
            onOpenSettings={() => setOverlay({ name: 'settings' })}
          />
        );
      case 'Parcours':
        return <ParcoursScreen onStartChallenge={() => setOverlay({ name: 'studio' })} />;
      case 'Défi':
        return (
          <DefiScreen
            onOpenStudio={(challengers) => setOverlay({ name: 'studio', challengers })}
            onOpenKids={() => setOverlay({ name: 'kids' })}
            onOpenSettings={() => setOverlay({ name: 'settings' })}
            onOpenAuth={() => setOverlay({ name: 'auth' })}
            onNavigateParcours={() => setActiveTab('Parcours')}
          />
        );
      case 'Progression':
        return (
          <ProgressionScreen
            onOpenCollection={() => setOverlay({ name: 'collection' })}
            onNavigateParcours={() => setActiveTab('Parcours')}
          />
        );
    }
  };

  const isTabbedOverlay =
    overlay.name === 'settings' || overlay.name === 'collection' || overlay.name === 'engagement';

  const renderFullOverlay = () => {
    switch (overlay.name) {
      case 'bible':
        return (
          <BibleScreen
            onBack={() => setOverlay({ name: 'none' })}
            onOpenNotifications={() => setShowNotifications(true)}
            onOpenEngagement={() => setOverlay({ name: 'engagement' })}
            onOpenProgression={() => {
              setOverlay({ name: 'none' });
              setActiveTab('Progression');
            }}
            onOpenPractice={() => setOverlay({ name: 'practice' })}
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
            challengers={
              overlay.challengers && overlay.challengers > 1
                ? Array.from({ length: overlay.challengers }, (_, i) => `Joueur ${i + 1}`)
                : undefined
            }
            onBack={() => setOverlay({ name: 'none' })}
            onOpenSettings={() => setOverlay({ name: 'settings' })}
          />
        );
      case 'kids':
        return (
          <KidsScreen
            onBack={() => setOverlay({ name: 'none' })}
            onPlayKids={() => setOverlay({ name: 'studio', challengers: 1 })}
          />
        );
      case 'auth':
        return <AuthScreen onBack={() => setOverlay({ name: 'none' })} />;
      default:
        return null;
    }
  };

  const renderTabbedOverlay = () => {
    switch (overlay.name) {
      case 'settings':
        return <SettingsScreen hideTopBar onBack={() => setOverlay({ name: 'none' })} />;
      case 'collection':
        return (
          <CollectionScreen
            hideTopBar
            onBack={() => setOverlay({ name: 'none' })}
            onPracticeVerse={(verseId) => setOverlay({ name: 'practice', verseId })}
          />
        );
      case 'engagement':
        return <NewEngagementScreen onBack={() => setOverlay({ name: 'none' })} />;
      default:
        return null;
    }
  };

  const topBarVariant = isTabbedOverlay
    ? 'secondary'
    : activeTab === 'Focus'
    ? 'focus'
    : activeTab === 'Parcours'
    ? 'parcours'
    : 'subtab';

  return (
    <AppBackground>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <StatusBar style="light" />

        {overlay.name !== 'none' && !isTabbedOverlay ? (
          <View style={{ flex: 1 }}>{renderFullOverlay()}</View>
        ) : (
          <View style={{ flex: 1 }}>
            <TopBar
              variant={topBarVariant}
              onBack={() => {
                if (isTabbedOverlay) {
                  setOverlay({ name: 'none' });
                } else {
                  setActiveTab('Focus');
                }
              }}
              onOpenProfile={() => setShowProfile(true)}
              onOpenBible={() => setOverlay({ name: 'bible' })}
              onOpenNotifications={() => setShowNotifications(true)}
              onOpenSettings={() => setOverlay({ name: 'settings' })}
            />

            <View style={{ flex: 1 }}>
              {isTabbedOverlay ? renderTabbedOverlay() : renderTabContent()}
            </View>

            <BottomTabBar
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setOverlay({ name: 'none' });
                setActiveTab(tab);
              }}
            />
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
    </AppBackground>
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
    backgroundColor: 'transparent',
  },
});
