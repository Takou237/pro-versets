import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { VERSES_CORPUS } from '../data/verses';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CobaltCard, GoldButton, OutlineButton } from '../components/UI';

export const PracticeScreen: React.FC<{
  initialVerseId?: string;
  onBack: () => void;
}> = ({ initialVerseId, onBack }) => {
  const { recordVersePractice } = useApp();
  const startIdx = Math.max(
    0,
    VERSES_CORPUS.findIndex((v) => v.id === initialVerseId)
  );
  const [index, setIndex] = useState(startIdx);
  const [hideWords, setHideWords] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const verse = VERSES_CORPUS[index];
  const maskedText = verse.text
    .split(' ')
    .map((w, i) => (i % 3 === 1 ? '____' : w))
    .join(' ');

  const handleListen = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${verse.reference}. ${verse.text}`, {
      language: 'fr-FR',
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  const handleComplete = (mastered: boolean) => {
    Speech.stop();
    setSpeaking(false);
    recordVersePractice(verse.id, mastered, mastered ? 2 : 1);
    setFeedback(
      mastered
        ? 'Passage ancré ! +2 étoiles ajoutées à votre parcours.'
        : 'Ajouté à votre liste À renforcer (+1 étoile).'
    );
    setTimeout(() => {
      setFeedback(null);
      setHideWords(false);
      setIndex((i) => (i + 1) % VERSES_CORPUS.length);
    }, 1100);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.subHeader}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            Speech.stop();
            onBack();
          }}
        >
          <Ionicons name="arrow-back" size={20} color={Colors.ivory} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>
          CITATION {index + 1} / {VERSES_CORPUS.length}
        </Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <CobaltCard style={{ gap: 12, padding: Spacing.lg }}>
          <View style={styles.rowBetween}>
            <Text style={styles.collectionTag}>{verse.collection}</Text>
            <Text style={styles.difficultyTag}>{verse.difficulty}</Text>
          </View>

          <Text style={styles.reference}>{verse.reference}</Text>
          <Text style={styles.verseText}>« {hideWords ? maskedText : verse.text} »</Text>
          <Text style={styles.version}>{verse.version}</Text>

          <View style={styles.dualRow}>
            <OutlineButton
              title={speaking ? 'Arrêter' : 'Écouter'}
              icon={speaking ? 'volume-mute-outline' : 'volume-high-outline'}
              onPress={handleListen}
              active={speaking}
              style={{ flex: 1 }}
            />
            <OutlineButton
              title={hideWords ? 'Afficher tout' : 'Vérifier sans aide'}
              icon={hideWords ? 'eye-outline' : 'eye-off-outline'}
              onPress={() => setHideWords((h) => !h)}
              active={hideWords}
              style={{ flex: 1 }}
            />
          </View>
        </CobaltCard>

        {feedback && (
          <View style={styles.feedbackBox}>
            <Ionicons name="checkmark-circle" size={18} color={Colors.brandGold} />
            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        )}

        <View style={{ gap: 10, marginTop: 6 }}>
          <GoldButton
            title="J’ai retenu ce passage (+2 ★)"
            icon="checkmark-done-outline"
            onPress={() => handleComplete(true)}
          />
          <OutlineButton
            title="À renforcer (+1 ★)"
            icon="refresh-outline"
            onPress={() => handleComplete(false)}
          />
        </View>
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
  subHeaderTitle: { color: Colors.gold200, fontSize: 14, fontWeight: '700' },
  content: { padding: Spacing.md, gap: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  collectionTag: { color: Colors.gold300, fontSize: 12, fontWeight: '700' },
  difficultyTag: {
    color: Colors.ivory80,
    fontSize: 11,
    backgroundColor: Colors.navy900,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  reference: { color: Colors.brandGold, fontSize: 24, fontWeight: '800', marginTop: 4 },
  verseText: {
    color: Colors.ivory,
    fontSize: 18,
    lineHeight: 28,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  version: { color: Colors.ivory60, fontSize: 12 },
  dualRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  feedbackBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(208, 164, 89, 0.16)',
    borderWidth: 1,
    borderColor: Colors.brandGold,
    borderRadius: Radii.md,
    padding: 12,
  },
  feedbackText: { color: Colors.gold200, fontWeight: '600', fontSize: 13 },
});
