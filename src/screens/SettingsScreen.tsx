import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Difficulty, GameFormat, GameType, StudioTheme, useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CobaltCard, OutlineButton } from '../components/UI';

const PillRow = <T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (val: T) => void;
}) => (
  <View style={{ gap: 8 }}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.chipWrap}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <TouchableOpacity
            key={String(opt)}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onChange(opt)}
          >
            <Text style={[styles.chipText, active && { color: Colors.goldInk }]}>
              {String(opt)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  </View>
);

export const SettingsScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { state, updateSettings, resetAllData } = useApp();
  const s = state.settings;

  const handleReset = () => {
    Alert.alert(
      'Réinitialiser mes données',
      'Toutes vos étoiles, maîtrises, chapitres lus et engagements seront effacés.',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: () => resetAllData(),
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={20} color={Colors.ivory} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>Paramètres</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.versionBanner}>v2.44.2 · 700 passages · Louis Segond 1910</Text>

        <CobaltCard style={{ gap: 14 }}>
          <Text style={styles.sectionTitle}>Réglages du jeu</Text>

          <PillRow<GameType>
            label="TYPE DE JEU"
            options={['Mots & référence', 'Dictée vocale']}
            value={s.gameType}
            onChange={(gameType) => updateSettings({ gameType })}
          />
          <PillRow<Difficulty>
            label="DIFFICULTÉ"
            options={['Facile', 'Moyen', 'Maîtrise', 'Pro']}
            value={s.difficulty}
            onChange={(difficulty) => updateSettings({ difficulty })}
          />
          <PillRow<GameFormat>
            label="FORMAT"
            options={['Classique', 'Contre-la-montre']}
            value={s.format}
            onChange={(format) => updateSettings({ format })}
          />
          <PillRow<5 | 8 | 10>
            label="LONGUEUR EN SOLO (QUESTIONS)"
            options={[5, 8, 10]}
            value={s.soloLength}
            onChange={(soloLength) => updateSettings({ soloLength })}
          />
          <PillRow<1 | 2 | 3>
            label="MANCHES À DEUX JOUEURS"
            options={[1, 2, 3]}
            value={s.twoPlayerRounds}
            onChange={(twoPlayerRounds) => updateSettings({ twoPlayerRounds })}
          />
          <PillRow<StudioTheme>
            label="STUDIO DU JEU"
            options={['Studio actuel', 'Grande Salle', 'Bibliothèque']}
            value={s.studio}
            onChange={(studio) => updateSettings({ studio })}
          />
        </CobaltCard>

        <CobaltCard style={{ gap: 12 }}>
          <Text style={styles.sectionTitle}>Ambiance du studio</Text>
          {[
            { key: 'sounds', label: 'Sons du jeu' },
            { key: 'reducedMotion', label: 'Animations réduites' },
            { key: 'jingles', label: 'Jingles musicaux' },
            { key: 'voiceCommentator', label: 'Commentateur vocal' },
            { key: 'autoReadCorrection', label: 'Lire automatiquement la correction' },
            { key: 'readQuestionsAloud', label: 'Lire les questions à voix haute' },
            { key: 'onScreenHints', label: 'Aides à l’écran' },
          ].map((item) => {
            const val = s[item.key as keyof typeof s] as boolean;
            return (
              <View key={item.key} style={styles.switchRow}>
                <Text style={styles.switchLabel}>{item.label}</Text>
                <Switch
                  value={val}
                  onValueChange={(v) => updateSettings({ [item.key]: v })}
                  trackColor={{ false: Colors.navy900, true: Colors.gold }}
                  thumbColor={Colors.ivory}
                />
              </View>
            );
          })}
        </CobaltCard>

        <CobaltCard style={{ gap: 10 }}>
          <Text style={styles.sectionTitle}>Données et confidentialité</Text>
          <Text style={styles.bodyText}>
            Stockage local actif sur votre appareil. Aucun envoi serveur, les audios bruts ne sont
            pas conservés.
          </Text>
          <OutlineButton
            title="Réinitialiser mes données"
            icon="trash-outline"
            onPress={handleReset}
          />
        </CobaltCard>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    backgroundColor: Colors.navy950,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(120, 189, 243, 0.16)',
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  subHeaderTitle: { color: Colors.gold200, fontSize: 16, fontWeight: '700' },
  content: { padding: Spacing.md, paddingBottom: 36, gap: 12 },
  versionBanner: { color: Colors.ivory60, fontSize: 12, textAlign: 'center' },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  label: { color: Colors.ivory60, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  chipActive: { backgroundColor: Colors.gold300, borderColor: Colors.brandGold },
  chipText: { color: Colors.ivory80, fontSize: 12, fontWeight: '700' },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  switchLabel: { color: Colors.ivory, fontSize: 14, flex: 1, paddingRight: 10 },
  bodyText: { color: Colors.ivory60, fontSize: 13, lineHeight: 19 },
});
