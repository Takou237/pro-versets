import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, CobaltCard, OutlineButton } from '../components/UI';

interface ProgressionScreenProps {
  onOpenCollection: () => void;
  onNavigateParcours: () => void;
}

export const ProgressionScreen: React.FC<ProgressionScreenProps> = ({
  onOpenCollection,
  onNavigateParcours,
}) => {
  const { state, dismissProgressionHelp } = useApp();
  const [period, setPeriod] = useState<'Jour' | 'Semaine' | 'Mois' | 'Période'>('Mois');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);

  const mastered = state.masteredIds.length;
  const inTraining = state.trainingIds.length;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>MAÎTRISE RÉELLE</Text>
      <Text style={styles.h1}>Progression</Text>
      <Text style={styles.subtitle}>
        Acquis, régressions et temps actif — sur données datées.
      </Text>

      {!state.hideProgressionHelp && (
        <View style={styles.helpBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.helpTitle}>Des chiffres qui s’expliquent</Text>
            <Text style={styles.helpBody}>
              Chaque passage ancré exige une mémorisation vérifiée dans le temps.
            </Text>
          </View>
          <TouchableOpacity onPress={dismissProgressionHelp} hitSlop={8}>
            <Ionicons name="close" size={18} color={Colors.ivory80} />
          </TouchableOpacity>
        </View>
      )}

      {/* Filtres temporels */}
      <View style={styles.filterRow}>
        {(['Jour', 'Semaine', 'Mois', 'Période'] as const).map((p) => {
          const active = period === p;
          return (
            <TouchableOpacity
              key={p}
              style={[styles.filterPill, active && styles.filterPillActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.filterText, active && { color: Colors.goldInk }]}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Citations ancrées */}
      <CobaltCard style={{ gap: 8 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.eyebrow}>CITATIONS ANCRÉES</Text>
          <View style={styles.statusPill}>
            <Text style={styles.statusPillText}>{mastered > 0 ? 'en hausse' : 'stable'}</Text>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.bigCount}>{mastered} / 40</Text>
          <TouchableOpacity onPress={() => setShowDetailsModal(true)}>
            <Text style={styles.linkText}>Détail</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartLabel}>ÉVOLUTION DU STOCK ({period.toUpperCase()})</Text>
          <View style={styles.barTrack}>
            <View
              style={[
                styles.barFill,
                { width: `${Math.min(100, Math.max(4, Math.round((mastered / 40) * 100)))}%` },
              ]}
            />
          </View>
        </View>
      </CobaltCard>

      {/* Activité et sceaux */}
      <CobaltCard style={{ gap: 12 }}>
        <Text style={styles.sectionTitle}>Activité et sceaux</Text>

        <View style={styles.subCard}>
          <Text style={styles.eyebrow}>ACTIVITÉ</Text>
          <Text style={styles.activityBig}>{state.activeMinutes} min</Text>
          <Text style={styles.bodyText}>
            {state.sessionsCount} séance{state.sessionsCount > 1 ? 's' : ''} ·{' '}
            {state.evaluationsCount} évaluation{state.evaluationsCount > 1 ? 's' : ''} · fidélité{' '}
            {state.sessionsCount > 0 ? 'active' : '—'}
          </Text>
        </View>

        <View style={styles.subCard}>
          <Text style={styles.eyebrow}>SCEAUX DE MÉMOIRE (OBJECTIF 40 PASSAGES)</Text>
          <View style={styles.sealsRow}>
            <View style={styles.sealBox}>
              <Text style={styles.sealVal}>{inTraining}</Text>
              <Text style={styles.sealLbl}>RETROUVÉ</Text>
            </View>
            <View style={styles.sealBox}>
              <Text style={styles.sealVal}>{mastered}</Text>
              <Text style={styles.sealLbl}>RETENU</Text>
            </View>
            <View style={styles.sealBox}>
              <Text style={styles.sealVal}>{mastered}</Text>
              <Text style={styles.sealLbl}>ANCRÉ</Text>
            </View>
          </View>
          <Text style={styles.ruleText}>
            Trois rappels autonomes sur trois jours distincts, dont le premier et le dernier à dix
            jours d’écart.
          </Text>
        </View>

        <View style={styles.subCard}>
          <Text style={styles.eyebrow}>RÉFÉRENCES RETROUVÉES</Text>
          <Text style={styles.bodyText}>{inTraining} En entraînement</Text>
        </View>
      </CobaltCard>

      {/* Bas de page */}
      <View style={styles.dualRow}>
        <OutlineButton
          title="Parcours des tribus"
          icon="map-outline"
          onPress={onNavigateParcours}
          style={{ flex: 1 }}
        />
        <OutlineButton
          title="Bilans et révisions"
          icon="analytics-outline"
          onPress={() => setShowReviewsModal(true)}
          style={{ flex: 1 }}
        />
      </View>

      <AppModal
        visible={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Détail des citations"
      >
        <Text style={styles.bodyText}>
          Passages ancrés : {mastered} / 40{'\n'}À renforcer : {state.reinforceIds.length}
          {'\n'}Chapitres bibliques lus : {state.readChapters.length}
        </Text>
      </AppModal>

      <AppModal
        visible={showReviewsModal}
        onClose={() => setShowReviewsModal(false)}
        title="Bilans et révisions"
      >
        <View style={{ gap: 10 }}>
          <OutlineButton
            title="Ma collection (21 albums)"
            icon="albums-outline"
            onPress={() => {
              setShowReviewsModal(false);
              onOpenCollection();
            }}
          />
          <OutlineButton
            title={`Passages à renforcer (${state.reinforceIds.length})`}
            icon="refresh-outline"
            onPress={() => setShowReviewsModal(false)}
          />
        </View>
      </AppModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.md, paddingBottom: 32, gap: 12 },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  subtitle: { color: Colors.ivory60, fontSize: 13 },
  helpBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(76, 141, 255, 0.14)',
    borderWidth: 1,
    borderColor: Colors.azure,
    borderRadius: Radii.md,
    padding: 12,
  },
  helpTitle: { color: Colors.ivory, fontSize: 14, fontWeight: '700' },
  helpBody: { color: Colors.ivory80, fontSize: 12, marginTop: 2 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.navy900,
    alignItems: 'center',
  },
  filterPillActive: { backgroundColor: Colors.gold300, borderColor: Colors.brandGold },
  filterText: { color: Colors.ivory80, fontSize: 12, fontWeight: '700' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusPill: {
    backgroundColor: Colors.navy900,
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  statusPillText: { color: Colors.ivory80, fontSize: 11, fontWeight: '600' },
  bigCount: { color: Colors.brandGold, fontSize: 28, fontWeight: '800' },
  linkText: { color: Colors.gold300, fontSize: 13, fontWeight: '700' },
  chartPlaceholder: {
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 8,
  },
  chartLabel: { color: Colors.ivory60, fontSize: 10, fontWeight: '700', letterSpacing: 0.8 },
  barTrack: { height: 10, borderRadius: 5, backgroundColor: Colors.navy800, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: Colors.brandGold, borderRadius: 5 },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  subCard: {
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    gap: 6,
  },
  activityBig: { color: Colors.ivory, fontSize: 24, fontWeight: '800' },
  bodyText: { color: Colors.ivory60, fontSize: 13, lineHeight: 19 },
  sealsRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  sealBox: {
    flex: 1,
    backgroundColor: Colors.navy800,
    borderRadius: Radii.sm,
    padding: 10,
    alignItems: 'center',
  },
  sealVal: { color: Colors.brandGold, fontSize: 20, fontWeight: '800' },
  sealLbl: { color: Colors.ivory60, fontSize: 10, fontWeight: '700', marginTop: 2 },
  ruleText: { color: Colors.ivory60, fontSize: 12, fontStyle: 'italic', marginTop: 4 },
  dualRow: { flexDirection: 'row', gap: 10 },
});
