import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Fonts, Spacing } from '../theme/tokens';
import { ActionRow, CircleIconButton, Panel, Pill } from '../components/UI';
import { useApp } from '../store/AppContext';

type SectionKey = null | 'game' | 'mic' | 'guide' | 'bible' | 'privacy';

export const SettingsScreen: React.FC<{ onBack: () => void; hideTopBar?: boolean }> = ({
  onBack,
  hideTopBar,
}) => {
  const { state, updateSettings, resetAllData } = useApp();
  const [section, setSection] = useState<SectionKey>(null);

  if (section) {
    const titles: Record<Exclude<SectionKey, null>, string> = {
      game: 'Réglages du jeu',
      mic: 'Microphone et reconnaissance',
      guide: 'Aides et guidage',
      bible: 'Traduction biblique',
      privacy: 'Données et confidentialité',
    };

    return (
      <View style={styles.root}>
        <View style={styles.subHeader}>
          <CircleIconButton icon="arrow-back" onPress={() => setSection(null)} size={38} />
          <Text style={styles.subTitle}>{titles[section]}</Text>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          {section === 'game' ? (
            <Panel style={{ gap: 14 }}>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Mode contre-la-montre</Text>
                <Switch
                  value={state.settings.format === 'Contre-la-montre'}
                  onValueChange={(v) => updateSettings({ format: v ? 'Contre-la-montre' : 'Classique' })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Effets sonores</Text>
                <Switch
                  value={state.settings.sounds}
                  onValueChange={(v) => updateSettings({ sounds: v })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Jingles</Text>
                <Switch
                  value={state.settings.jingles}
                  onValueChange={(v) => updateSettings({ jingles: v })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
            </Panel>
          ) : null}

          {section === 'mic' ? (
            <Panel style={{ gap: 12 }}>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Commentateur vocal</Text>
                <Switch
                  value={state.settings.voiceCommentator}
                  onValueChange={(v) => updateSettings({ voiceCommentator: v })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Lecture auto des questions</Text>
                <Switch
                  value={state.settings.readQuestionsAloud}
                  onValueChange={(v) => updateSettings({ readQuestionsAloud: v })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
            </Panel>
          ) : null}

          {section === 'guide' ? (
            <Panel style={{ gap: 10 }}>
              <View style={styles.switchRow}>
                <Text style={styles.label}>Afficher les indices à l’écran</Text>
                <Switch
                  value={state.settings.onScreenHints}
                  onValueChange={(v) => updateSettings({ onScreenHints: v })}
                  trackColor={{ false: '#1e355c', true: Colors.gold }}
                />
              </View>
              <Text style={styles.muted}>
                Astuce : ancrez 10 passages par niveau pour débloquer chaque tribu d’Israël.
              </Text>
            </Panel>
          ) : null}

          {section === 'bible' ? (
            <Panel style={{ gap: 10 }}>
              <Text style={styles.label}>Traduction active : Louis Segond 1910</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {(['Facile', 'Moyen', 'Maîtrise', 'Pro'] as const).map((diff) => (
                  <Pill
                    key={diff}
                    label={diff}
                    active={state.settings.difficulty === diff}
                    onPress={() => updateSettings({ difficulty: diff })}
                  />
                ))}
              </View>
            </Panel>
          ) : null}

          {section === 'privacy' ? (
            <Panel style={{ gap: 14 }}>
              <Text style={styles.muted}>
                Toutes vos données (progression, chapitres lus, engagements) sont sauvegardées localement sur votre appareil.
              </Text>
              <TouchableOpacity
                style={styles.resetBtn}
                onPress={() =>
                  Alert.alert(
                    'Réinitialiser',
                    'Effacer toute votre progression locale ?',
                    [
                      { text: 'Annuler', style: 'cancel' },
                      { text: 'Effacer', style: 'destructive', onPress: resetAllData },
                    ]
                  )
                }
              >
                <Text style={styles.resetText}>Réinitialiser la progression</Text>
              </TouchableOpacity>
            </Panel>
          ) : null}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      {!hideTopBar ? (
        <View style={styles.subHeader}>
          <CircleIconButton icon="arrow-back" onPress={onBack} size={38} />
          <Text style={styles.subTitle}>Paramètres</Text>
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.versionRight}>v2.44.2</Text>
        <Text style={styles.title}>Paramètres</Text>
        <Text style={styles.subtitle}>Choisissez une rubrique pour ouvrir ses réglages.</Text>

        <View style={styles.rows}>
          <ActionRow title="Réglages du jeu" icon="settings-outline" onPress={() => setSection('game')} />
          <ActionRow
            title="Microphone et reconnaissance"
            icon="mic-outline"
            onPress={() => setSection('mic')}
          />
          <ActionRow
            title="Aides et guidage"
            icon="information-circle-outline"
            onPress={() => setSection('guide')}
          />
          <ActionRow
            title="Traduction biblique"
            icon="book-outline"
            onPress={() => setSection('bible')}
          />
          <ActionRow
            title="Données et confidentialité"
            icon="lock-closed-outline"
            onPress={() => setSection('privacy')}
          />
        </View>

        <Text style={styles.footer}>
          PRO VERSETS+ v2.44.2 · 700 passages · Louis Segond 1910
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    gap: 12,
  },
  subTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 21,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 28,
  },
  versionRight: {
    color: Colors.ivory60,
    fontSize: 12.5,
    textAlign: 'right',
    marginTop: 2,
  },
  title: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 28,
    fontWeight: '700',
    marginTop: 4,
  },
  subtitle: {
    color: Colors.ivory80,
    fontSize: 13.5,
    marginTop: 4,
    marginBottom: 16,
  },
  rows: {
    gap: 11,
  },
  footer: {
    color: Colors.ivory60,
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: 20,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  muted: {
    color: Colors.ivory60,
    fontSize: 13.5,
    lineHeight: 20,
  },
  resetBtn: {
    backgroundColor: 'rgba(209, 91, 91, 0.16)',
    borderWidth: 1,
    borderColor: Colors.danger,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  resetText: {
    color: '#ff9494',
    fontWeight: '700',
    fontSize: 14.5,
  },
});
