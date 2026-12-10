import React from 'react';
import {
  Alert,
  ImageBackground,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Gradients, Radii, Spacing } from '../theme/tokens';
import { ActionRow, GoldButton, Panel } from '../components/UI';
import { useApp } from '../store/AppContext';
import { VERSES_CORPUS } from '../data/verses';

const horizonImg = require('../../assets/images/horizon.webp');

interface FocusScreenProps {
  onNavigateTab: (tab: 'Avancer' | 'Parcours' | 'Défi' | 'Progression') => void;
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
  onOpenHabits,
}) => {
  const { state } = useApp();

  const masteredCount = state.masteredIds.length;
  const reinforceCount = state.reinforceIds.length;
  const inProgressCount = state.trainingIds.length;
  const level = Math.floor(masteredCount / 10) + 1;
  const toNextLevel = 10 - (masteredCount % 10);
  const levelProgress = (masteredCount % 10) / 10;

  const nextVerse = VERSES_CORPUS.find((v) => !state.masteredIds.includes(v.id)) || VERSES_CORPUS[0];

  const handleShare = async () => {
    try {
      await Share.share({
        message:
          'Je mémorise la Bible avec PRO VERSETS+ ! Rejoins-moi sur le parcours des douze tribus et les défis bibliques.',
      });
    } catch {
      Alert.alert('Partage', 'Impossible d’ouvrir la feuille de partage.');
    }
  };

  const trimmedName = state.displayName.trim();
  const hr = new Date().getHours();
  const timeGreeting = hr < 6 ? 'Bonne nuit' : hr < 12 ? 'Bonjour' : hr < 18 ? 'Bon après-midi' : 'Bonsoir';
  const focusTitle = trimmedName && trimmedName !== 'Invité' ? `${timeGreeting} ${trimmedName}` : 'Bienvenue';

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* En-tête Bienvenue */}
      <Text style={styles.title}>{focusTitle}</Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="stats-chart" size={16} color={Colors.ivory80} style={{ marginRight: 7 }} />
          <Text style={styles.metaText}>
            <Text style={styles.metaHighlight}>{state.evaluationsCount}</Text> évaluations sur 30 jours
          </Text>
        </View>
        <View style={styles.metaDivider} />
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={16} color={Colors.ivory80} style={{ marginRight: 7 }} />
          <View>
            <Text style={styles.metaLabelSmall}>Dernière activité</Text>
            <Text style={styles.metaHighlight}>{state.lastActivity || 'Aucune'}</Text>
          </View>
        </View>
      </View>

      {/* Carte Mon prochain pas */}
      <View style={styles.heroCardWrap}>
        <ImageBackground source={horizonImg} style={styles.heroBg} imageStyle={{ opacity: 0.24 }}>
          <LinearGradient
            colors={['rgba(12, 54, 108, 0.78)', 'rgba(6, 28, 66, 0.92)']}
            style={styles.heroInner}
          >
            <View style={styles.heroHeader}>
              <View style={styles.goldCircleIcon}>
                <Ionicons name="trophy-outline" size={18} color={Colors.gold300} />
              </View>
              <Text style={styles.heroTitle}>Mon prochain pas</Text>
            </View>
            <Text style={styles.heroDesc}>
              {masteredCount > 0
                ? `${nextVerse.reference} · un passage à ancrer aujourd’hui.`
                : 'Testez ce que vous avez appris en défi noté.'}
            </Text>
            <GoldButton
              title="Jouer"
              trailingIcon="arrow-forward"
              onPress={() => onNavigateTab('Défi')}
            />
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* Parcours des douze tribus */}
      <ActionRow
        title="Parcours des douze tribus"
        icon="ribbon-outline"
        onPress={() => onNavigateTab('Parcours')}
      />

      {/* Versets ancrés */}
      <Panel>
        <View style={styles.cardHeaderRow}>
          <View style={styles.goldCircleIcon}>
            <Ionicons name="book-outline" size={18} color={Colors.gold300} />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.cardTitleSerif}>Versets ancrés</Text>
            <Text style={styles.cardSub}>Maîtrise des passages et références</Text>
          </View>
          <TouchableOpacity
            onPress={() => onNavigateTab('Progression')}
            activeOpacity={0.8}
            style={styles.roundChevronBtn}
          >
            <Ionicons name="chevron-forward" size={18} color={Colors.ivory} />
          </TouchableOpacity>
        </View>

        <View style={styles.hr} />

        <View style={styles.aimGrid}>
          <TouchableOpacity
            style={[styles.aimTile, { backgroundColor: Colors.tileBlueBg, borderColor: Colors.tileBlueBorder }]}
            onPress={onOpenCollection}
            activeOpacity={0.85}
          >
            <Text style={[styles.aimNum, { color: '#99c2ff' }]}>{masteredCount}</Text>
            <Text style={styles.aimLabel}>Maîtrisés</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.aimTile, { backgroundColor: Colors.tileTealBg, borderColor: Colors.tileTealBorder }]}
            onPress={onOpenCollection}
            activeOpacity={0.85}
          >
            <Text style={[styles.aimNum, { color: '#5ce0b8' }]}>{masteredCount}</Text>
            <Text style={styles.aimLabel}>Nouveaux maîtrisés</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.aimTile, { backgroundColor: Colors.tileAmberBg, borderColor: Colors.tileAmberBorder }]}
            onPress={() => onOpenPractice(state.reinforceIds[0])}
            activeOpacity={0.85}
          >
            <Text style={[styles.aimNum, { color: '#f5a95c' }]}>{reinforceCount}</Text>
            <Text style={styles.aimLabel}>À renforcer</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.aimTile, { backgroundColor: Colors.tileIndigoBg, borderColor: Colors.tileIndigoBorder }]}
            onPress={() => onNavigateTab('Progression')}
            activeOpacity={0.85}
          >
            <Text style={[styles.aimNum, { color: '#9c9eff' }]}>{inProgressCount}</Text>
            <Text style={styles.aimLabel}>Progression</Text>
          </TouchableOpacity>
        </View>
      </Panel>

      {/* Carte Niveau 1 */}
      <Panel style={styles.levelPanel}>
        <LinearGradient colors={Gradients.goldTab} style={styles.levelBadge}>
          <Text style={styles.levelBadgeNum}>{level}</Text>
        </LinearGradient>
        <View style={{ flex: 1, marginHorizontal: 12 }}>
          <Text style={styles.levelTitleRow}>
            <Text style={styles.levelBold}>Niveau {level}</Text>
            <Text style={styles.levelMuted}>  {toNextLevel} passages avant le niveau {level + 1}</Text>
          </Text>
          <View style={styles.levelBarBg}>
            <View style={[styles.levelBarFill, { width: `${Math.max(4, levelProgress * 100)}%` }]} />
          </View>
        </View>
        <TouchableOpacity
          onPress={() => onNavigateTab('Parcours')}
          activeOpacity={0.8}
          style={styles.roundChevronBtn}
        >
          <Ionicons name="star-outline" size={18} color={Colors.ivory} />
        </TouchableOpacity>
      </Panel>

      {/* Mon engagement */}
      <Panel>
        <View style={styles.cardHeaderRow}>
          <View style={styles.goldCircleIcon}>
            <Ionicons name="disc-outline" size={18} color={Colors.gold300} />
          </View>
          <Text style={[styles.cardTitleSerif, { marginLeft: 12 }]}>Mon engagement</Text>
        </View>

        {state.engagements.length === 0 ? (
          <>
            <Text style={styles.engDesc}>
              Aucun engagement en cours. Choisissez un objectif (5, 10, 20, 30 passages) et une échéance pour structurer votre mémorisation.
            </Text>
            <TouchableOpacity
              onPress={onOpenNewEngagement}
              activeOpacity={0.8}
              style={styles.createEngBtn}
            >
              <Ionicons name="add" size={18} color={Colors.ivory} style={{ marginRight: 8 }} />
              <Text style={styles.createEngText}>Créer mon engagement</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={{ marginTop: 10, gap: 8 }}>
            {state.engagements.map((eng) => (
              <View key={eng.id} style={styles.engItem}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.engItemTitle}>{eng.title}</Text>
                  <Text style={styles.engItemCount}>
                    {eng.verseIds.length} / {eng.targetCount}
                  </Text>
                </View>
                <Text style={styles.engItemSub}>Échéance : {eng.deadlineDays} jours</Text>
              </View>
            ))}
            <TouchableOpacity onPress={onOpenNewEngagement} style={styles.createEngBtn}>
              <Ionicons name="add" size={18} color={Colors.ivory} style={{ marginRight: 8 }} />
              <Text style={styles.createEngText}>Nouvel engagement</Text>
            </TouchableOpacity>
          </View>
        )}
      </Panel>

      {/* Partager et inviter */}
      <ActionRow title="Partager et inviter" icon="gift-outline" onPress={handleShare} />

      {/* Faire le point sur mes habitudes */}
      <TouchableOpacity onPress={onOpenHabits} activeOpacity={0.82} style={styles.habitsBtn}>
        <Text style={styles.habitsBtnText}>Faire le point sur mes habitudes</Text>
      </TouchableOpacity>

      {/* Lire la Bible */}
      <ActionRow title="Lire la Bible" icon="book-outline" onPress={onOpenBible} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: 8,
    paddingBottom: 26,
    gap: 12,
  },
  title: {
    color: Colors.ivory,
    fontSize: 27,
    fontWeight: '700',
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  metaItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaDivider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(120, 189, 243, 0.28)',
    marginHorizontal: 10,
  },
  metaText: {
    color: Colors.ivory80,
    fontSize: 13,
    flexShrink: 1,
  },
  metaLabelSmall: {
    color: Colors.ivory80,
    fontSize: 12.5,
  },
  metaHighlight: {
    color: Colors.gold300,
    fontWeight: '800',
    fontSize: 13.5,
  },
  heroCardWrap: {
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: Colors.goldBorder,
    overflow: 'hidden',
  },
  heroBg: {
    width: '100%',
  },
  heroInner: {
    padding: 16,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  goldCircleIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(10, 38, 80, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    color: Colors.ivory,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
  },
  heroDesc: {
    color: Colors.ivory80,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTitleSerif: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 18,
    fontWeight: '700',
  },
  cardSub: {
    color: Colors.ivory60,
    fontSize: 12.5,
    marginTop: 2,
  },
  roundChevronBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(10, 36, 78, 0.75)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hr: {
    height: 1,
    backgroundColor: 'rgba(120, 189, 243, 0.16)',
    marginVertical: 14,
  },
  aimGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  aimTile: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 10,
  },
  aimNum: {
    fontSize: 21,
    fontWeight: '800',
  },
  aimLabel: {
    color: Colors.ivory,
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
  },
  levelPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },
  levelBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fff0a7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelBadgeNum: {
    color: Colors.goldInk,
    fontSize: 19,
    fontWeight: '900',
  },
  levelTitleRow: {
    fontSize: 13,
    marginBottom: 8,
  },
  levelBold: {
    color: Colors.ivory,
    fontWeight: '800',
  },
  levelMuted: {
    color: Colors.ivory60,
    fontSize: 12.5,
  },
  levelBarBg: {
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(246, 242, 230, 0.1)',
    overflow: 'hidden',
  },
  levelBarFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.brandGold,
  },
  engDesc: {
    color: Colors.ivory60,
    fontSize: 13.5,
    lineHeight: 20,
    marginTop: 12,
  },
  createEngBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingLeft: 6,
  },
  createEngText: {
    color: Colors.ivory,
    fontSize: 14.5,
    fontWeight: '700',
  },
  engItem: {
    backgroundColor: 'rgba(4, 16, 42, 0.65)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  engItemTitle: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 14,
  },
  engItemCount: {
    color: Colors.gold200,
    fontWeight: '700',
    fontSize: 13,
  },
  engItemSub: {
    color: Colors.ivory60,
    fontSize: 12,
    marginTop: 4,
  },
  habitsBtn: {
    backgroundColor: 'rgba(13, 38, 82, 0.72)',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(120, 189, 243, 0.18)',
    paddingVertical: 14,
    alignItems: 'center',
  },
  habitsBtnText: {
    color: Colors.ivory,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
