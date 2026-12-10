import React, { useMemo, useState } from 'react';
import { Image, ImageBackground, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { VERSES_CORPUS, VerseItem } from '../data/verses';
import { useApp } from '../store/AppContext';
import { Colors, Fonts, Gradients, Radii, Spacing } from '../theme/tokens';
import { CircleIconButton, CobaltCard, GoldButton } from '../components/UI';

const horizonImg = require('../../assets/images/horizon.webp');
const studioBookImg = require('../../assets/images/studio-book.webp');
const logoImg = require('../../assets/images/logo.webp');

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
  const players = challengers && challengers.length >= 2 ? challengers : [state.displayName || 'Invité'];
  const totalQ = state.settings.soloLength;
  const questions = useMemo(() => buildQuestions(totalQ), [totalQ]);

  const [started, setStarted] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState<number[]>(players.map(() => 0));
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const activePlayerIdx = qIndex % players.length;
  const currentQ = questions[qIndex];
  const totalPts = scores.reduce((a, b) => a + b, 0) * 10;
  const playerInitials =
    players[0]
      .split(' ')
      .map((p) => p[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'IN';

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

  const finalScore10 = ((scores.reduce((a, b) => a + b, 0) / Math.max(1, questions.length)) * 10).toFixed(1);

  return (
    <ImageBackground source={horizonImg} style={styles.screen} imageStyle={{ opacity: 0.2 }}>
      <LinearGradient
        colors={['rgba(5, 22, 54, 0.92)', 'rgba(3, 12, 32, 0.96)', 'rgba(4, 18, 46, 0.98)']}
        style={StyleSheet.absoluteFill}
      />

      {/* En-tête Studio / Quiz */}
      {!started ? (
        <View style={styles.studioTopBar}>
          <CircleIconButton icon="home-outline" onPress={onBack} size={38} />
          <View style={styles.studioBrandCenter}>
            <Text style={styles.studioBrandTitle}>PRO VERSETS+</Text>
            <Text style={styles.studioBrandSub}>Apprends • Relève le défi • Deviens champion</Text>
          </View>
          <CircleIconButton icon="settings-outline" onPress={onOpenSettings} size={38} />
        </View>
      ) : (
        <View style={styles.quizTopBar}>
          <CircleIconButton icon="chevron-back" onPress={onBack} size={36} />
          <View style={styles.quizBrandPill}>
            <Image source={logoImg} style={styles.quizLogo} resizeMode="contain" />
            <Text style={styles.quizBrandText}>Pro Versets+</Text>
            <View style={styles.quizModeBadge}>
              <Ionicons name="trophy" size={11} color={Colors.brandGold} style={{ marginRight: 4 }} />
              <Text style={styles.quizModeText}>Défi</Text>
            </View>
          </View>
          <CircleIconButton icon="settings-outline" onPress={onOpenSettings} size={36} />
        </View>
      )}

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {!started ? (
          <View style={styles.studioStage}>
            {/* 3 pilules statut */}
            <View style={styles.stagePillsRow}>
              <View style={styles.stagePill}>
                <Ionicons name="analytics-outline" size={12} color={Colors.gold300} style={{ marginRight: 4 }} />
                <Text style={styles.stagePillText}>Niveau : {state.settings.difficulty}</Text>
              </View>
              <View style={[styles.stagePill, styles.stagePillGold]}>
                <Text style={styles.stagePillGoldText}>TOUR 1/1</Text>
              </View>
              <View style={styles.stagePill}>
                <Text style={styles.stagePillText}>Question 1/{questions.length}</Text>
              </View>
            </View>

            {/* Médaillon central joueur + couronne */}
            <LinearGradient
              colors={['rgba(16, 62, 120, 0.78)', 'rgba(7, 26, 58, 0.92)']}
              style={styles.stageMedallionCard}
            >
              <View style={styles.crownWrap}>
                <Ionicons name="ribbon" size={24} color={Colors.brandGold} />
              </View>
              <View style={styles.avatarRingOuter}>
                <View style={styles.avatarRingInner}>
                  <Text style={styles.avatarText}>{playerInitials}</Text>
                </View>
              </View>
              <Text style={styles.playerHeroName}>{players[0].toUpperCase()}</Text>
              <Text style={styles.playerHeroSub}>
                {players.length > 1
                  ? `${players.join(' vs ')} · ${questions.length} questions`
                  : `À toi de jouer ! · ${questions.length} questions · ${state.settings.format}`}
              </Text>
            </LinearGradient>

            <GoldButton
              title="LANCER"
              icon="play"
              onPress={() => setStarted(true)}
              style={{ width: '100%' }}
            />

            {/* Podium joueur + livre doré */}
            <View style={styles.podiumCard}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{playerInitials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.podiumName}>{players[0]}</Text>
                <Text style={styles.podiumPts}>0 pts</Text>
              </View>
              <View style={styles.podiumDot} />
            </View>

            <Image source={studioBookImg} style={styles.studioBookImg} resizeMode="contain" />
          </View>
        ) : finished ? (
          <View style={{ gap: 14 }}>
            <LinearGradient colors={Gradients.cobaltPanel} style={styles.reportHeroCard}>
              <Text style={styles.eyebrow}>NOTE MOYENNE</Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={styles.reportScoreBig}>{finalScore10}</Text>
                <Text style={styles.reportScoreDenom}> / 10</Text>
              </View>
              <Text style={styles.meta}>
                {questions.length} questions · Niveau {state.settings.difficulty} · {totalPts} pts
              </Text>
            </LinearGradient>

            <CobaltCard style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Ionicons name="bulb-outline" size={24} color={Colors.brandGold} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.scorePlayer}>Ma prochaine action</Text>
                  <Text style={styles.metaLeft}>
                    Relis les passages manqués pour consolider ta maîtrise dans Progression.
                  </Text>
                </View>
              </View>
            </CobaltCard>

            {players.map((p, idx) => (
              <View key={p} style={styles.scoreRow}>
                <Text style={styles.scorePlayer}>{p}</Text>
                <Text style={styles.scoreVal}>{scores[idx] * 10} pts ({scores[idx]}/{questions.length})</Text>
              </View>
            ))}

            <GoldButton title="Revenir à l’arène" onPress={onBack} style={{ width: '100%', marginTop: 6 }} />
          </View>
        ) : (
          <View style={{ gap: 14 }}>
            {/* Barre Question + points + score total */}
            <View style={styles.quizStatusRow}>
              <View style={styles.quizDotsPill}>
                <Text style={styles.qCount}>
                  Question {qIndex + 1}/{questions.length}
                </Text>
                <View style={styles.dotsWrap}>
                  {questions.map((_, i) => (
                    <View
                      key={i}
                      style={[
                        styles.qDot,
                        i < qIndex && styles.qDotDone,
                        i === qIndex && styles.qDotCurrent,
                      ]}
                    />
                  ))}
                </View>
              </View>
              <View style={styles.totalPtsBadge}>
                <Text style={styles.totalPtsLabel}>TOTAL</Text>
                <Text style={styles.totalPtsVal}>{totalPts} pts</Text>
              </View>
            </View>

            <Text style={styles.quizPromptTitle}>Retrouvez la référence de ce passage :</Text>

            {/* Carte livre doré */}
            <LinearGradient
              colors={['rgba(16, 62, 120, 0.85)', 'rgba(8, 28, 66, 0.96)']}
              style={styles.bookQuestionCard}
            >
              <Text style={styles.verseText}>« {currentQ.verse.text} »</Text>
            </LinearGradient>

            {/* Choix de réponses */}
            <View style={{ gap: 10 }}>
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isRight = idx === currentQ.correctIndex;
                let borderColor: string = Colors.cobaltEdge;
                let bg = 'rgba(13, 54, 108, 0.78)';
                if (selectedOpt !== null) {
                  if (isRight) {
                    borderColor = Colors.success;
                    bg = 'rgba(47, 163, 107, 0.22)';
                  } else if (isSelected) {
                    borderColor = Colors.danger;
                    bg = 'rgba(209, 91, 91, 0.22)';
                  }
                }
                return (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.optionBtn, { borderColor, backgroundColor: bg }]}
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
          </View>
        )}
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  studioTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: 10,
    paddingBottom: 6,
  },
  studioBrandCenter: { alignItems: 'center', flex: 1, marginHorizontal: 8 },
  studioBrandTitle: {
    color: Colors.brandGold,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1.2,
    fontFamily: Fonts.serif,
  },
  studioBrandSub: { color: Colors.ivory80, fontSize: 10, marginTop: 2 },
  quizTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
  },
  quizBrandPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 42, 88, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.45)',
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 6,
  },
  quizLogo: { width: 22, height: 22 },
  quizBrandText: { color: Colors.ivory, fontSize: 13, fontWeight: '700' },
  quizModeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 200, 61, 0.16)',
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  quizModeText: { color: Colors.gold200, fontSize: 11, fontWeight: '700' },
  content: { padding: Spacing.md, paddingBottom: 36 },
  studioStage: { alignItems: 'center', gap: 14 },
  stagePillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  stagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(9, 36, 76, 0.86)',
    borderWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.4)',
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  stagePillText: { color: Colors.ivory, fontSize: 11, fontWeight: '700' },
  stagePillGold: {
    backgroundColor: 'rgba(255, 200, 61, 0.18)',
    borderColor: Colors.brandGold,
  },
  stagePillGoldText: { color: Colors.gold200, fontSize: 11, fontWeight: '800' },
  stageMedallionCard: {
    width: '100%',
    borderRadius: Radii.xl,
    borderWidth: 1.2,
    borderColor: 'rgba(112, 188, 255, 0.48)',
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  crownWrap: { marginBottom: 8 },
  avatarRingOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
    borderColor: Colors.brandGold,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(11, 46, 96, 0.85)',
    marginBottom: 12,
  },
  avatarRingInner: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#124687',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: Colors.ivory, fontSize: 22, fontWeight: '800' },
  playerHeroName: { color: Colors.ivory, fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  playerHeroSub: { color: Colors.gold300, fontSize: 13, marginTop: 4, textAlign: 'center' },
  podiumCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(8, 32, 70, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.38)',
    borderRadius: Radii.lg,
    padding: 12,
  },
  podiumAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#164d91',
    borderWidth: 1,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  podiumAvatarText: { color: Colors.ivory, fontWeight: '800', fontSize: 13 },
  podiumName: { color: Colors.ivory, fontWeight: '700', fontSize: 14 },
  podiumPts: { color: Colors.gold300, fontSize: 12, fontWeight: '700' },
  podiumDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.brandGold },
  studioBookImg: { width: '82%', height: 110, marginTop: 4 },
  quizStatusRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  quizDotsPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(8, 32, 70, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.38)',
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  qCount: { color: Colors.ivory, fontSize: 12, fontWeight: '700' },
  dotsWrap: { flexDirection: 'row', gap: 5 },
  qDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(246, 242, 230, 0.25)' },
  qDotDone: { backgroundColor: Colors.brandGold },
  qDotCurrent: { backgroundColor: Colors.gold200, transform: [{ scale: 1.2 }] },
  totalPtsBadge: {
    backgroundColor: 'rgba(255, 200, 61, 0.14)',
    borderWidth: 1,
    borderColor: Colors.goldBorder,
    borderRadius: Radii.md,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
  },
  totalPtsLabel: { color: Colors.gold300, fontSize: 9, fontWeight: '800' },
  totalPtsVal: { color: Colors.ivory, fontSize: 14, fontWeight: '900' },
  quizPromptTitle: { color: Colors.ivory, fontSize: 15, fontWeight: '700', textAlign: 'center' },
  bookQuestionCard: {
    borderRadius: Radii.xl,
    borderWidth: 1.5,
    borderColor: Colors.goldBorder,
    padding: 20,
  },
  verseText: {
    color: Colors.ivory,
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.2,
    borderRadius: Radii.md,
    padding: 15,
  },
  optionText: { color: Colors.ivory, fontSize: 15, fontWeight: '700' },
  reportHeroCard: {
    borderRadius: Radii.xl,
    borderWidth: 1.2,
    borderColor: Colors.goldBorder,
    padding: 20,
    alignItems: 'center',
  },
  reportScoreBig: { color: Colors.brandGold, fontSize: 42, fontWeight: '900' },
  reportScoreDenom: { color: Colors.ivory60, fontSize: 20, fontWeight: '700' },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  meta: { color: Colors.ivory60, fontSize: 13, textAlign: 'center', marginTop: 4 },
  metaLeft: { color: Colors.ivory80, fontSize: 13, marginTop: 2 },
  scoreRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    borderRadius: Radii.md,
  },
  scorePlayer: { color: Colors.ivory, fontWeight: '700' },
  scoreVal: { color: Colors.brandGold, fontWeight: '800' },
});
