import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { TRIBES } from '../data/tribes';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, CobaltCard, GoldButton, OutlineButton } from '../components/UI';

interface ParcoursScreenProps {
  onStartChallenge: () => void;
}

export const ParcoursScreen: React.FC<ParcoursScreenProps> = ({ onStartChallenge }) => {
  const { state, currentTribe, nextTribe } = useApp();
  const [showAllTribes, setShowAllTribes] = useState(false);
  const [infoModal, setInfoModal] = useState<{ title: string; body: string } | null>(null);

  const starsInTribe = state.stars % 12;
  const remainingStars = 12 - starsInTribe;
  const progressPct = Math.min(100, Math.round((starsInTribe / 12) * 100));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Parcours</Text>

      {/* Tribu actuelle */}
      <CobaltCard style={{ gap: 10 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.eyebrow}>TRIBU ACTUELLE</Text>
          <View style={styles.modePill}>
            <Text style={styles.modePillText}>{state.settings.gameType}</Text>
          </View>
        </View>

        <Text style={styles.tribeName}>Tribu de {currentTribe.name.toUpperCase()}</Text>
        <Text style={styles.tribeMeta}>
          Niveau {currentTribe.level} / 12 · {currentTribe.subtitle} · {starsInTribe} / 12 étoiles
        </Text>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.max(4, progressPct)}%` }]} />
        </View>

        <Text style={styles.bodyText}>
          {nextTribe
            ? `Encore ${remainingStars} étoile${remainingStars > 1 ? 's' : ''} pour débloquer ${nextTribe.name}.`
            : 'Vous avez atteint le sommet des douze tribus !'}
        </Text>
      </CobaltCard>

      {/* Frise des tribus */}
      <View style={styles.rowBetween}>
        <Text style={styles.sectionTitle}>Frise des tribus</Text>
        <TouchableOpacity onPress={() => setShowAllTribes(true)}>
          <Text style={styles.linkText}>Toute la route</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {TRIBES.slice(0, 7).map((t) => {
          const unlocked = currentTribe.level >= t.level;
          const active = currentTribe.level === t.level;
          return (
            <TouchableOpacity
              key={t.level}
              onPress={() => setShowAllTribes(true)}
              style={[
                styles.tribeChip,
                active && styles.tribeChipActive,
                !unlocked && { opacity: 0.55 },
              ]}
            >
              <Text style={[styles.tribeChipNum, active && { color: Colors.goldInk }]}>
                {t.level} · {t.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Cartes parcours */}
      <View style={{ gap: 10, marginTop: 4 }}>
        <CobaltCard
          onPress={() =>
            setInfoModal({
              title: 'Ma prochaine étape',
              body: nextTribe
                ? `Atteindre ${currentTribe.starsRequired} étoiles au total pour débloquer la tribu de ${nextTribe.name}. Chaque défi ou séance réussie vous rapporte des étoiles.`
                : 'Vous avez complété les 12 paliers du parcours.',
            })
          }
        >
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.sectionTitle}>Ma prochaine étape</Text>
              <Text style={styles.bodyText}>Atteindre 12 étoiles par palier</Text>
            </View>
            <Ionicons name="star-outline" size={22} color={Colors.brandGold} />
          </View>
        </CobaltCard>

        <CobaltCard
          onPress={() =>
            setInfoModal({
              title: 'Mon activité',
              body: `Mode actif : ${state.settings.gameType}\nÉtoiles accumulées : ${state.stars}\nSéances complétées : ${state.sessionsCount}`,
            })
          }
        >
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.sectionTitle}>Mon activité</Text>
              <Text style={styles.bodyText}>{state.settings.gameType}</Text>
            </View>
            <Ionicons name="pulse-outline" size={22} color={Colors.gold300} />
          </View>
        </CobaltCard>

        <CobaltCard
          onPress={() =>
            setInfoModal({
              title: 'Mes récompenses',
              body: `Collection des douze tribus.\nSceau actuel : ${currentTribe.rewardTitle} (${currentTribe.name}).`,
            })
          }
        >
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.sectionTitle}>Mes récompenses</Text>
              <Text style={styles.bodyText}>Collection des douze tribus</Text>
            </View>
            <Ionicons name="ribbon-outline" size={22} color={Colors.gold300} />
          </View>
        </CobaltCard>
      </View>

      <View style={styles.dualRow}>
        <OutlineButton
          title="Comprendre mon parcours"
          onPress={() =>
            setInfoModal({
              title: 'Comprendre mon parcours',
              body: 'Le parcours des douze tribus transforme votre régularité en progression claire : 12 étoiles par tribu, de Ruben jusqu’à Juda.',
            })
          }
          style={{ flex: 1 }}
        />
        <OutlineButton
          title="Mon Évolution"
          onPress={() =>
            setInfoModal({
              title: 'Mon Évolution',
              body: `Total actuel : ${state.stars} étoiles · ${state.masteredIds.length} versets maîtrisés.`,
            })
          }
          style={{ flex: 1 }}
        />
      </View>

      <GoldButton title="Continuer" icon="play" onPress={onStartChallenge} />

      {/* Modale Les douze tribus */}
      <AppModal
        visible={showAllTribes}
        onClose={() => setShowAllTribes(false)}
        title="Les douze tribus"
        subtitle="12 niveaux de progression"
      >
        <View style={{ gap: 8 }}>
          {TRIBES.map((t) => {
            const isCurrent = t.level === currentTribe.level;
            const unlocked = currentTribe.level >= t.level;
            return (
              <View
                key={t.level}
                style={[styles.tribeListRow, isCurrent && styles.tribeListRowActive]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.tribeListTitle}>
                    {t.level} · {t.name}
                  </Text>
                  <Text style={styles.tribeListSub}>
                    {t.subtitle} · {t.description}
                  </Text>
                </View>
                <Ionicons
                  name={unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                  size={20}
                  color={unlocked ? Colors.brandGold : Colors.ivory40}
                />
              </View>
            );
          })}
        </View>
      </AppModal>

      {/* Modale d'info */}
      <AppModal
        visible={!!infoModal}
        onClose={() => setInfoModal(null)}
        title={infoModal?.title || ''}
      >
        <Text style={styles.modalBody}>{infoModal?.body}</Text>
      </AppModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.md, paddingBottom: 32, gap: 12 },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  modePill: {
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  modePillText: { color: Colors.ivory80, fontSize: 11, fontWeight: '600' },
  tribeName: { color: Colors.brandGold, fontSize: 22, fontWeight: '800' },
  tribeMeta: { color: Colors.ivory80, fontSize: 13 },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.navy900,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  progressFill: { height: '100%', backgroundColor: Colors.brandGold, borderRadius: 5 },
  bodyText: { color: Colors.ivory60, fontSize: 13 },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  linkText: { color: Colors.gold300, fontSize: 12, fontWeight: '700' },
  tribeChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    backgroundColor: Colors.navy800,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  tribeChipActive: {
    backgroundColor: Colors.gold300,
    borderColor: Colors.brandGold,
  },
  tribeChipNum: { color: Colors.ivory, fontWeight: '700', fontSize: 13 },
  dualRow: { flexDirection: 'row', gap: 10 },
  tribeListRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: Radii.md,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  tribeListRowActive: {
    borderColor: Colors.brandGold,
    backgroundColor: 'rgba(208, 164, 89, 0.14)',
  },
  tribeListTitle: { color: Colors.ivory, fontSize: 15, fontWeight: '700' },
  tribeListSub: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
  modalBody: { color: Colors.ivory80, fontSize: 14, lineHeight: 22 },
});
