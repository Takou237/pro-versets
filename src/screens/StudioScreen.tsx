import React, { useMemo, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VERSES_CORPUS, VerseItem } from '../data/verses';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CobaltCard, GoldButton, OutlineButton } from '../components/UI';

interface Question {
  verse: VerseItem;
  options: string[];
  correctIndex: number;
}

function buildQuestions(count: number): Question[] {
  const pool = [...VERSES_CORPUS].sort(() => Math.random() - 0.5);
  const selected = pool.slice(0, Math.min(count, pool.length));
  return selected.map((verse) => {
    const distractors = VERSES_CORPUS.filter((v) => v.id !== verse.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((v) => v.reference);
    const options = [verse.reference, ...distractors].sort(() => Math.random() - 0.5);
    return {
      verse,
      options,
      correctIndex: options.indexOf(verse.reference),
    };
  });
}

export const StudioScreen: React.FC<{
  challengers?: string[];
  onBack: () => void;
  onOpenSettings: () => void;
}> = ({ challengers, onBack, onOpenSettings }) => {
  const { state, recordDefiResult } = useApp();
  const players = challengers && challengers.length >= 2 ? challengers : [state.displayName || 'VOUS'];
  const totalQ = state.settings.soloLength;
  const questions = useMemo(() => buildQuestions(totalQ), [totalQ]);

  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState<number[]>(players.map(() => 0));
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const activePlayerIdx = qIndex % players.length;
  const currentQ = questions[qIndex];

  const handleAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      setScores((prev) => prev.map((s, i) => (i === activePlayerIdx ? s + 1 : s)));
    }
    setTimeout(() => {
      if (qIndex + 1 < questions.length) {
        setQIndex((i) => i + 1);
        setSelectedOpt(null);
      } else {
        const finalCorrect = scores.reduce((a, b) => a + b, 0) + (isCorrect ? 1 : 0);
        recordDefiResult(finalCorrect, questions.length);
        setFinished(true);
      }
    }, 900);
  };

  return (
    <View style={styles.screen}>
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="close" size={20} color={Colors.ivory} />
          <Text style={styles.backText}>Quitter la partie</Text>
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>Niveau : {state.settings.difficulty}</Text>
        <TouchableOpacity onPress={onOpenSettings}>
          <Ionicons name="settings-outline" size={20} color={Colors.gold200} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {!started ? (
          <CobaltCard style={{ gap: 14, alignItems: 'center', padding: Spacing.lg }}>
            <Ionicons name="trophy" size={44} color={Colors.brandGold} />
            <Text style={styles.title}>Studio du Défi</Text>
            <Text style={styles.meta}>
              {players.length > 1 ? `Multijoueur (${players.join(' vs ')})` : 'Partie Solo'} ·{' '}
              {questions.length} questions · {state.settings.format}
            </Text>
            <Text style={styles.turnBanner}>{players[0].toUpperCase()} — À toi de jouer !</Text>
            <GoldButton
              title="LANCER"
              icon="play"
              onPress={() => setStarted(true)}
              style={{ width: '100%' }}
            />
          </CobaltCard>
        ) : finished ? (
          <CobaltCard style={{ gap: 14, alignItems: 'center', padding: Spacing.lg }}>
            <Ionicons name="ribbon" size={46} color={Colors.brandGold} />
            <Text style={styles.title}>Partie terminée !</Text>
            {players.map((p, idx) => (
              <View key={p} style={styles.scoreRow}>
                <Text style={styles.scorePlayer}>{p}</Text>
                <Text style={styles.scoreVal}>{scores[idx]} point(s)</Text>
              </View>
            ))}
            <Text style={styles.meta}>Vos étoiles ont été ajoutées au Parcours des tribus.</Text>
            <GoldButton title="Revenir à l’arène" onPress={onBack} style={{ width: '100%' }} />
          </CobaltCard>
        ) : (
          <View style={{ gap: 14 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.turnTag}>
                TOUR : {players[activePlayerIdx].toUpperCase()}
              </Text>
              <Text style={styles.qCount}>
                Question {qIndex + 1} / {questions.length}
              </Text>
            </View>

            <CobaltCard style={{ gap: 12 }}>
              <Text style={styles.eyebrow}>RETROUVEZ LA RÉFÉRENCE</Text>
              <Text style={styles.verseText}>« {currentQ.verse.text} »</Text>
            </CobaltCard>

            <View style={{ gap: 10 }}>
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isRight = idx === currentQ.correctIndex;
                let borderColor: string = Colors.cardBorder;
                if (selectedOpt !== null) {
                  if (isRight) borderColor = Colors.success;
                  else if (isSelected) borderColor = Colors.danger;
                }
                return (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.optionBtn, { borderColor }]}
                    onPress={() => handleAnswer(idx)}
                  >
                    <Text style={styles.optionText}>{opt}</Text>
                    {selectedOpt !== null && isRight && (
                      <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                    )}
                    {selectedOpt !== null && isSelected && !isRight && (
                      <Ionicons name="close-circle" size={20} color={Colors.danger} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.footerScore}>
              <Text style={styles.footerScoreText}>
                {players[activePlayerIdx]}, {scores[activePlayerIdx]} point(s)
              </Text>
            </View>
          </View>
        )}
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
  backText: { color: Colors.ivory, fontSize: 13, fontWeight: '600' },
  subHeaderTitle: { color: Colors.gold200, fontSize: 13, fontWeight: '700' },
  content: { padding: Spacing.md, paddingBottom: 36 },
  title: { color: Colors.ivory, fontSize: 24, fontWeight: '800' },
  meta: { color: Colors.ivory60, fontSize: 13, textAlign: 'center' },
  turnBanner: { color: Colors.brandGold, fontSize: 16, fontWeight: '700', marginVertical: 6 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  turnTag: { color: Colors.brandGold, fontSize: 13, fontWeight: '800' },
  qCount: { color: Colors.ivory80, fontSize: 13, fontWeight: '600' },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  verseText: {
    color: Colors.ivory,
    fontSize: 17,
    lineHeight: 26,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.navy900,
    borderWidth: 1.5,
    borderRadius: Radii.md,
    padding: 15,
  },
  optionText: { color: Colors.ivory, fontSize: 15, fontWeight: '700' },
  footerScore: { alignItems: 'center', marginTop: 8 },
  footerScoreText: { color: Colors.ivory60, fontSize: 13 },
  scoreRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.navy900,
    padding: 12,
    borderRadius: Radii.sm,
  },
  scorePlayer: { color: Colors.ivory, fontWeight: '700' },
  scoreVal: { color: Colors.brandGold, fontWeight: '800' },
});
