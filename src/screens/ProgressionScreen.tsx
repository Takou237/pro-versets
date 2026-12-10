import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Radii, Spacing } from '../theme/tokens';
import { ActionRow, Panel, SheetModal } from '../components/UI';
import { useApp } from '../store/AppContext';

type Period = 'Jour' | 'Semaine' | 'Mois' | 'Période';

interface ProgressionScreenProps {
  onOpenCollection: () => void;
  onNavigateParcours: () => void;
}

export const ProgressionScreen: React.FC<ProgressionScreenProps> = ({
  onOpenCollection,
  onNavigateParcours,
}) => {
  const { state } = useApp();
  const [period, setPeriod] = useState<Period>('Mois');
  const [showHint, setShowHint] = useState(true);
  const [showDetail, setShowDetail] = useState(false);

  const mastered = state.masteredIds.length;
  const reinforce = state.reinforceIds.length;
  const inProgress = state.trainingIds.length;

  const formatDateFr = (d: Date) =>
    d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
  const now = new Date();
  const start = new Date(now);
  if (period === 'Semaine') start.setDate(now.getDate() - 6);
  else if (period === 'Mois') start.setDate(now.getDate() - 29);
  else if (period === 'Période') start.setDate(now.getDate() - 89);

  const dateRangeText =
    period === 'Jour'
      ? `Aujourd’hui, ${formatDateFr(now)} · ${tz}`
      : `Du ${formatDateFr(start)} au ${formatDateFr(now)} · ${tz}`;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {showHint ? (
        <View style={styles.hintCard}>
          <Ionicons name="information-circle-outline" size={18} color={Colors.gold300} style={{ marginTop: 2 }} />
          <View style={{ flex: 1, marginHorizontal: 10 }}>
            <Text style={styles.hintTitle}>Des chiffres qui s’expliquent</Text>
            <Text style={styles.hintDesc}>
              Touchez « Détail », un point de courbe ou la durée : chaque valeur ouvre son calcul et ses composants.
            </Text>
          </View>
          <TouchableOpacity onPress={() => setShowHint(false)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close" size={18} color={Colors.ivory60} />
          </TouchableOpacity>
        </View>
      ) : null}

      <Text style={styles.eyebrow}>MAÎTRISE RÉELLE</Text>
      <Text style={styles.title}>Progression</Text>
      <Text style={styles.sub}>Acquis, régressions et temps actif — sur données datées.</Text>

      {/* Sélecteur de période */}
      <View style={styles.segmentWrap}>
        {(['Jour', 'Semaine', 'Mois', 'Période'] as Period[]).map((p) => {
          const active = period === p;
          return (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              style={[styles.segmentBtn, active && styles.segmentBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{p}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.dateRange}>{dateRangeText}</Text>

      {/* Carte Citations ancrées */}
      <Panel goldBorder style={{ padding: 18 }}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardEyebrow}>CITATIONS ANCRÉES</Text>
          <TouchableOpacity onPress={() => setShowDetail(true)}>
            <Text style={styles.detailLink}>Détail</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bigStatRow}>
          <Text style={styles.bigGoldNum}>{mastered}</Text>
          <Text style={styles.bigDenom}> / 40</Text>
          <View style={styles.stablePill}>
            <Ionicons name="stats-chart" size={12} color={Colors.ivory80} style={{ marginRight: 5 }} />
            <Text style={styles.stableText}>stable</Text>
          </View>
        </View>
      </Panel>

      {/* Carte Évolution du stock */}
      <Panel style={{ padding: 18 }}>
        <View style={styles.cardTopRow}>
          <Text style={styles.cardEyebrow}>ÉVOLUTION DU STOCK</Text>
          <Text style={styles.maxLabel}>max {mastered}</Text>
        </View>

        <View style={styles.emptyChartBox}>
          <View style={styles.chartCircle}>
            <Ionicons name="stats-chart" size={24} color={Colors.gold300} />
          </View>
          <Text style={styles.emptyChartText}>
            La courbe évolue quand vos rappels autonomes aboutissent à un ancrage.
          </Text>
        </View>
      </Panel>

      {/* Activité et temps */}
      <ActionRow
        title="Activité et temps"
        subtitle={`${state.evaluationsCount} évaluations · ${state.sessionsCount} session(s)`}
        icon="time-outline"
        onPress={() => setShowDetail(true)}
      />

      {/* Sceaux de mémoire */}
      <ActionRow
        title="Ma collection"
        subtitle={`${mastered} / 700 passages ancrés`}
        icon="albums-outline"
        onPress={onOpenCollection}
      />

      <ActionRow
        title="Sceaux de mémoire · 12 Tribus"
        subtitle={`${state.stars} ⭐ cumulées`}
        icon="ribbon-outline"
        onPress={onNavigateParcours}
      />

      <SheetModal
        visible={showDetail}
        title="Détail des calculs"
        subtitle={`Période : ${period}`}
        onClose={() => setShowDetail(false)}
      >
        <View style={{ gap: 10 }}>
          <Panel>
            <Text style={styles.detailItem}>Passages maîtrisés : {mastered}</Text>
            <Text style={styles.detailItem}>En progression : {inProgress}</Text>
            <Text style={styles.detailItem}>À renforcer : {reinforce}</Text>
            <Text style={styles.detailItem}>Chapitres lus : {state.readChapters.length} / 1189</Text>
          </Panel>
        </View>
      </SheetModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: 6,
    paddingBottom: 26,
    gap: 12,
  },
  hintCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(10, 32, 68, 0.72)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
  },
  hintTitle: {
    color: Colors.ivory,
    fontSize: 13.5,
    fontWeight: '700',
  },
  hintDesc: {
    color: Colors.ivory60,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  eyebrow: {
    color: Colors.ivory60,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginTop: 2,
  },
  title: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 28,
    fontWeight: '700',
    marginTop: -4,
  },
  sub: {
    color: Colors.ivory80,
    fontSize: 13.5,
    lineHeight: 19,
  },
  segmentWrap: {
    flexDirection: 'row',
    backgroundColor: 'rgba(5, 18, 44, 0.85)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.25)',
    padding: 4,
    marginTop: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: Radii.pill,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: 'rgba(208, 164, 89, 0.14)',
    borderWidth: 1,
    borderColor: Colors.gold400,
  },
  segmentText: {
    color: Colors.ivory80,
    fontSize: 13,
    fontWeight: '700',
  },
  segmentTextActive: {
    color: Colors.gold300,
  },
  dateRange: {
    color: Colors.ivory60,
    fontSize: 12,
    marginBottom: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardEyebrow: {
    color: Colors.ivory60,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  detailLink: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 13.5,
  },
  bigStatRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 14,
  },
  bigGoldNum: {
    color: Colors.gold300,
    fontSize: 38,
    fontWeight: '800',
  },
  bigDenom: {
    color: Colors.ivory60,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12,
  },
  stablePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(24, 52, 94, 0.85)',
    borderRadius: Radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'center',
  },
  stableText: {
    color: Colors.ivory80,
    fontSize: 12,
    fontWeight: '700',
  },
  maxLabel: {
    color: Colors.ivory60,
    fontSize: 12,
  },
  emptyChartBox: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 12,
    gap: 14,
  },
  chartCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(10, 36, 78, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyChartText: {
    color: Colors.ivory60,
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
  },
  detailItem: {
    color: Colors.ivory,
    fontSize: 14,
    lineHeight: 22,
  },
});
