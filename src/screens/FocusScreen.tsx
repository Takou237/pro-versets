import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { VERSES_CORPUS } from '../data/verses';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, CobaltCard, GoldButton, OutlineButton } from '../components/UI';

interface FocusScreenProps {
  onNavigateTab: (tab: 'Focus' | 'Avancer' | 'Parcours' | 'Défi' | 'Progression') => void;
  onOpenBible: () => void;
  onOpenCollection: () => void;
  onOpenPractice: (verseId?: string) => void;
  onOpenNewEngagement: () => void;
  onOpenAuth: () => void;
  onOpenHabits: () => void;
}

export const FocusScreen: React.FC<FocusScreenProps> = ({
  onNavigateTab,
  onOpenBible,
  onOpenCollection,
  onOpenPractice,
  onOpenNewEngagement,
  onOpenAuth,
  onOpenHabits,
}) => {
  const { state, currentTribe } = useApp();
  const [showVerseProgressModal, setShowVerseProgressModal] = useState(false);

  const nextVerse =
    VERSES_CORPUS.find((v) => !state.masteredIds.includes(v.id)) || VERSES_CORPUS[0];
  const masteredCount = state.masteredIds.length;
  const reinforceCount = state.reinforceIds.length;
  const remainingForNextLevel = Math.max(0, 10 - (masteredCount % 10));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* En-tête Bienvenue */}
      <View style={styles.headerBlock}>
        <Text style={styles.h1}>Bienvenue</Text>
        <Text style={styles.metaText}>
          {state.evaluationsCount} évaluation{state.evaluationsCount > 1 ? 's' : ''} sur 30 jours
        </Text>
        <Text style={styles.metaText}>
          Dernière activité : {state.lastActivity || 'Aucune'}
        </Text>
      </View>

      {/* Mon prochain pas */}
      <CobaltCard style={styles.sectionCard}>
        <Text style={styles.cardEyebrow}>MON PROCHAIN PAS</Text>
        <Text style={styles.cardTitle}>
          {nextVerse.reference} · une citation à découvrir aujourd’hui.
        </Text>
        <View style={{ gap: 10, marginTop: 12 }}>
          <GoldButton
            title="Découvrir une citation"
            icon="sparkles-outline"
            onPress={() => onOpenPractice(nextVerse.id)}
          />
          <OutlineButton
            title="Parcours des douze tribus"
            icon="map-outline"
            onPress={() => onNavigateTab('Parcours')}
          />
        </View>
      </CobaltCard>

      {/* Versets ancrés */}
      <CobaltCard style={styles.sectionCard}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.sectionTitle}>Versets ancrés</Text>
            <Text style={styles.sectionSubtitle}>Maîtrise des passages et références</Text>
          </View>
          <TouchableOpacity onPress={() => setShowVerseProgressModal(true)}>
            <Text style={styles.linkText}>Voir la progression</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid4}>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{masteredCount}</Text>
            <Text style={styles.metricLbl}>Maîtrisés</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{masteredCount}</Text>
            <Text style={styles.metricLbl}>Nouveaux</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{reinforceCount}</Text>
            <Text style={styles.metricLbl}>À renforcer</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricVal}>{state.trainingIds.length}</Text>
            <Text style={styles.metricLbl}>Progression</Text>
          </View>
        </View>

        <View style={styles.levelBanner}>
          <Ionicons name="shield-checkmark-outline" size={20} color={Colors.brandGold} />
          <View style={{ flex: 1 }}>
            <Text style={styles.levelTitle}>
              Niveau {currentTribe.level} · Tribu de {currentTribe.name}
            </Text>
            <Text style={styles.levelSub}>
              {remainingForNextLevel} passage{remainingForNextLevel > 1 ? 's' : ''} avant le palier
              suivant
            </Text>
          </View>
        </View>
      </CobaltCard>

      {/* Ma collection & Mon engagement */}
      <CobaltCard style={styles.sectionCard} onPress={onOpenCollection}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Ionicons name="albums-outline" size={22} color={Colors.gold300} />
            <View>
              <Text style={styles.sectionTitle}>Ma collection</Text>
              <Text style={styles.sectionSubtitle}>{masteredCount} / 700 passages ancrés</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.ivory60} />
        </View>
      </CobaltCard>

      <CobaltCard style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Mon engagement</Text>
        {state.engagements.length === 0 ? (
          <Text style={styles.bodyText}>
            Aucun engagement en cours. Choisissez un objectif (5, 10, 20, 30 passages) et une
            échéance pour structurer votre mémorisation.
          </Text>
        ) : (
          <View style={{ gap: 6, marginVertical: 6 }}>
            {state.engagements.slice(0, 2).map((eng) => (
              <View key={eng.id} style={styles.engRow}>
                <Ionicons name="flag-outline" size={16} color={Colors.brandGold} />
                <Text style={styles.engText}>
                  {eng.title} · {eng.targetCount} passages ({eng.deadlineDays} j)
                </Text>
              </View>
            ))}
          </View>
        )}
        <OutlineButton
          title="Créer mon engagement"
          icon="add-circle-outline"
          onPress={onOpenNewEngagement}
          style={{ marginTop: 10 }}
        />
      </CobaltCard>

      {/* Partager & Habitudes */}
      <View style={styles.dualRow}>
        <OutlineButton
          title="Partager et inviter"
          icon="share-social-outline"
          onPress={onOpenAuth}
          style={{ flex: 1 }}
        />
        <OutlineButton
          title="Mes habitudes"
          icon="clipboard-outline"
          onPress={onOpenHabits}
          style={{ flex: 1 }}
        />
      </View>

      {/* Prêt pour un défi ? */}
      <CobaltCard style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Prêt pour un défi ?</Text>
        <Text style={styles.sectionSubtitle}>
          Mesurez votre maîtrise en solo ou entre amis, ou ouvrez la Bible.
        </Text>
        <View style={[styles.dualRow, { marginTop: 12 }]}>
          <GoldButton
            title="Jouer"
            icon="trophy-outline"
            onPress={() => onNavigateTab('Défi')}
            style={{ flex: 1 }}
          />
          <OutlineButton
            title="Lire la Bible"
            icon="book-outline"
            onPress={onOpenBible}
            style={{ flex: 1 }}
          />
        </View>
      </CobaltCard>

      {/* Modale Progression des versets */}
      <AppModal
        visible={showVerseProgressModal}
        onClose={() => setShowVerseProgressModal(false)}
        title="Progression des versets"
        subtitle="Période sur 30 jours"
      >
        <Text style={styles.bodyText}>
          Progression nette : {masteredCount} ({masteredCount} gains, {reinforceCount} retours à
          renforcer).
        </Text>
        <GoldButton
          title="Analyser dans Progression"
          onPress={() => {
            setShowVerseProgressModal(false);
            onNavigateTab('Progression');
          }}
          style={{ marginTop: 16 }}
        />
      </AppModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.md, paddingBottom: 32, gap: 14 },
  headerBlock: { marginBottom: 4 },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  metaText: { color: Colors.ivory60, fontSize: 13, marginTop: 2 },
  sectionCard: { gap: 6 },
  cardEyebrow: {
    color: Colors.gold300,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardTitle: { color: Colors.ivory, fontSize: 16, fontWeight: '600', lineHeight: 22 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  sectionSubtitle: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
  linkText: { color: Colors.gold300, fontSize: 12, fontWeight: '700' },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  metricBox: {
    width: '48.5%',
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  metricVal: { color: Colors.brandGold, fontSize: 22, fontWeight: '700' },
  metricLbl: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
  levelBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(208, 164, 89, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.35)',
    borderRadius: Radii.md,
    padding: 12,
    marginTop: 10,
  },
  levelTitle: { color: Colors.gold200, fontSize: 14, fontWeight: '700' },
  levelSub: { color: Colors.ivory80, fontSize: 12, marginTop: 1 },
  bodyText: { color: Colors.ivory80, fontSize: 13, lineHeight: 20, marginTop: 4 },
  engRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  engText: { color: Colors.gold200, fontSize: 13, fontWeight: '600' },
  dualRow: { flexDirection: 'row', gap: 10 },
});
