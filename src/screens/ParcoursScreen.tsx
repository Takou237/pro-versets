import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Gradients, Radii, Spacing } from '../theme/tokens';
import { GoldButton, Panel, SheetModal } from '../components/UI';
import { TRIBES, Tribe } from '../data/tribes';
import { useApp } from '../store/AppContext';

const horizonImg = require('../../assets/images/horizon.webp');
const rubenBannerImg = require('../../assets/images/banniere-ruben.webp');

interface ParcoursScreenProps {
  onStartChallenge: () => void;
}

export const ParcoursScreen: React.FC<ParcoursScreenProps> = ({ onStartChallenge }) => {
  const { state } = useApp();
  const [selectedTribe, setSelectedTribe] = useState<Tribe | null>(null);
  const [showAllRoute, setShowAllRoute] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const currentTribeIndex = Math.min(
    TRIBES.length - 1,
    Math.floor(state.stars / 12)
  );
  const currentTribe = TRIBES[currentTribeIndex];
  const nextTribe = TRIBES[Math.min(TRIBES.length - 1, currentTribeIndex + 1)];
  const starsInTribe = state.stars % 12;
  const starsNeeded = Math.max(0, 12 - starsInTribe);

  // 7 premières tribus affichées sur la route (de 7 en haut à 1 en bas)
  const routeTribes = TRIBES.slice(0, 7).slice().reverse();

  return (
    <ImageBackground source={horizonImg} style={styles.bg} resizeMode="cover">
      <LinearGradient
        colors={['rgba(6, 26, 62, 0.72)', 'rgba(8, 36, 48, 0.58)', 'rgba(5, 20, 48, 0.88)']}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Carte supérieure Tribu active */}
        <LinearGradient
          colors={['rgba(12, 52, 102, 0.92)', 'rgba(6, 26, 62, 0.96)']}
          style={styles.heroCard}
        >
          <View style={styles.heroTopRow}>
            <View style={styles.shieldBox}>
              <Image source={rubenBannerImg} style={styles.shieldImg} resizeMode="contain" />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.tribePrefix}>Tribu de</Text>
              <Text style={styles.tribeName}>{currentTribe.name.toUpperCase()}</Text>
              <View style={styles.badgeRow}>
                <View style={styles.levelChip}>
                  <Text style={styles.levelChipText}>Niveau {currentTribe.level} / 12</Text>
                </View>
                <LinearGradient colors={Gradients.goldTab} style={styles.themeChip}>
                  <Text style={styles.themeChipText}>{currentTribe.subtitle}</Text>
                </LinearGradient>
              </View>
            </View>
          </View>

          <View style={styles.starHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="star" size={18} color={Colors.brandGold} style={{ marginRight: 6 }} />
              <Text style={styles.starCountText}>{starsInTribe} étoile</Text>
            </View>
            <Text style={styles.starCountText}>{starsInTribe} / 12</Text>
          </View>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.max(2, (starsInTribe / 12) * 100)}%` },
              ]}
            />
          </View>

          <Text style={styles.unlockText}>
            Encore {starsNeeded} étoiles pour débloquer{' '}
            <Text style={{ color: Colors.gold300, fontWeight: '700' }}>{nextTribe.name}</Text>
          </Text>

          <TouchableOpacity
            onPress={() => setSelectedTribe(currentTribe)}
            activeOpacity={0.85}
            style={styles.motsBtn}
          >
            <Ionicons name="book-outline" size={16} color={Colors.gold300} style={{ marginRight: 8 }} />
            <Text style={styles.motsBtnText}>Mots & référence</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Zone Centrale : Sentier à gauche + 3 cartes à droite */}
        <View style={styles.middleGrid}>
          {/* Sentier sinueux des tribus */}
          <View style={styles.trailCol}>
            {routeTribes.map((tribe, idx) => {
              const isCurrent = tribe.level === currentTribe.level;
              const unlocked = state.stars >= tribe.starsRequired;
              const offset = [28, 28, 22, 14, 4, 0, 14][idx] || 0;

              return (
                <TouchableOpacity
                  key={tribe.level}
                  onPress={() => setSelectedTribe(tribe)}
                  activeOpacity={0.85}
                  style={[styles.pinRow, { marginLeft: offset }]}
                >
                  <View
                    style={[
                      styles.pinCircle,
                      isCurrent && styles.pinCircleActive,
                      !unlocked && styles.pinCircleLocked,
                    ]}
                  >
                    <Text style={styles.pinNum}>{tribe.level}</Text>
                  </View>
                  <View
                    style={[
                      styles.pinLabelPill,
                      isCurrent && styles.pinLabelActive,
                    ]}
                  >
                    <Text style={styles.pinLabelText}>{tribe.name}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              onPress={() => setShowAllRoute(true)}
              style={styles.allRouteBtn}
              activeOpacity={0.82}
            >
              <Text style={styles.allRouteText}>Toute la route</Text>
              <Ionicons name="chevron-forward" size={14} color={Colors.ivory} style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>

          {/* 3 cartes à droite */}
          <View style={styles.sideCardsCol}>
            <TouchableOpacity
              onPress={onStartChallenge}
              activeOpacity={0.85}
              style={styles.sideCard}
            >
              <View style={styles.sideCardTop}>
                <View style={styles.sideIconCircle}>
                  <Ionicons name="disc-outline" size={16} color={Colors.gold300} />
                </View>
                <Text style={styles.sideCardTitle}>Ma prochaine{'\n'}étape</Text>
                <Ionicons name="chevron-forward" size={15} color={Colors.ivory60} />
              </View>
              <Text style={styles.sideCardSub}>Atteindre 12 étoiles</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setSelectedTribe(currentTribe)}
              activeOpacity={0.85}
              style={styles.sideCard}
            >
              <View style={styles.sideCardTop}>
                <View style={styles.sideIconCircle}>
                  <Ionicons name="book-outline" size={16} color={Colors.gold300} />
                </View>
                <Text style={styles.sideCardTitle}>Mon activité</Text>
                <Ionicons name="chevron-forward" size={15} color={Colors.ivory60} />
              </View>
              <Text style={styles.sideCardSub}>Mots & référence</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowAllRoute(true)}
              activeOpacity={0.85}
              style={styles.sideCard}
            >
              <View style={styles.sideCardTop}>
                <View style={styles.sideIconCircle}>
                  <Ionicons name="trophy-outline" size={16} color={Colors.gold300} />
                </View>
                <Text style={styles.sideCardTitle}>Mes{'\n'}récompenses</Text>
                <Ionicons name="chevron-forward" size={15} color={Colors.ivory60} />
              </View>
              <Text style={styles.sideCardSub}>Collection des douze tribus</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Boutons bas */}
        <View style={styles.bottomPillsRow}>
          <TouchableOpacity onPress={() => setShowInfo(true)} style={styles.bottomPill} activeOpacity={0.82}>
            <Ionicons name="information-circle-outline" size={15} color={Colors.ivory80} style={{ marginRight: 6 }} />
            <Text style={styles.bottomPillText}>Comprendre mon parcours</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowAllRoute(true)} style={styles.bottomPill} activeOpacity={0.82}>
            <Ionicons name="stats-chart" size={14} color={Colors.ivory80} style={{ marginRight: 6 }} />
            <Text style={styles.bottomPillText}>Mon Évolution</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.journeyDock}>
        <GoldButton
          title="Continuer"
          icon="play"
          onPress={onStartChallenge}
        />
      </View>

      {/* Modale détail tribu */}
      <SheetModal
        visible={!!selectedTribe}
        title={selectedTribe ? `Tribu de ${selectedTribe.name}` : ''}
        subtitle={selectedTribe?.subtitle}
        onClose={() => setSelectedTribe(null)}
        footer={
          selectedTribe ? (
            <GoldButton
              title="Lancer un défi pour cette tribu"
              icon="play"
              onPress={() => {
                setSelectedTribe(null);
                onStartChallenge();
              }}
            />
          ) : null
        }
      >
        {selectedTribe ? (
          <View style={{ gap: 12 }}>
            <Panel>
              <Text style={styles.modalLabel}>RÉCOMPENSE</Text>
              <Text style={styles.modalRef}>{selectedTribe.rewardTitle}</Text>
              <Text style={styles.modalDesc}>{selectedTribe.description}</Text>
            </Panel>
            <Panel>
              <Text style={styles.modalLabel}>PROGRESSION</Text>
              <Text style={styles.modalDesc}>
                Seuil : {selectedTribe.starsRequired} étoiles · Vos étoiles : {state.stars} ⭐
              </Text>
            </Panel>
          </View>
        ) : null}
      </SheetModal>

      {/* Modale Toute la route (12 tribus) */}
      <SheetModal
        visible={showAllRoute}
        title="Les douze tribus"
        subtitle="Progression complète sur la route"
        onClose={() => setShowAllRoute(false)}
      >
        <View style={{ gap: 10 }}>
          {TRIBES.map((t) => {
            const unlocked = state.stars >= t.starsRequired;
            return (
              <TouchableOpacity
                key={t.level}
                onPress={() => {
                  setShowAllRoute(false);
                  setSelectedTribe(t);
                }}
                style={styles.routeItem}
              >
                <View style={[styles.pinCircle, unlocked && styles.pinCircleActive]}>
                  <Text style={styles.pinNum}>{t.level}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.routeName}>{t.name}</Text>
                  <Text style={styles.routeSub}>
                    {t.subtitle} · {t.starsRequired} ⭐
                  </Text>
                </View>
                <Ionicons
                  name={unlocked ? 'checkmark-circle' : 'lock-closed-outline'}
                  size={18}
                  color={unlocked ? Colors.success : Colors.ivory60}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </SheetModal>

      {/* Modale Comprendre mon parcours */}
      <SheetModal
        visible={showInfo}
        title="Comprendre mon parcours"
        subtitle="Fonctionnement des 12 tribus"
        onClose={() => setShowInfo(false)}
      >
        <Text style={styles.modalDesc}>
          Chaque défi réussi et chaque passage ancré vous rapportent des étoiles. Atteignez 12 étoiles par palier pour débloquer la tribu suivante, de Ruben jusqu’à Juda.
        </Text>
      </SheetModal>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: 14,
    paddingBottom: 16,
    gap: 12,
  },
  journeyDock: {
    paddingHorizontal: Spacing.md,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: 'rgba(4, 16, 42, 0.82)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(112, 188, 255, 0.2)',
  },
  heroCard: {
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: 'rgba(112, 188, 255, 0.55)',
    padding: 16,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  shieldBox: {
    width: 82,
    height: 92,
    borderRadius: 12,
    backgroundColor: 'rgba(8, 30, 68, 0.7)',
    borderWidth: 1,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  shieldImg: {
    width: 78,
    height: 88,
  },
  tribePrefix: {
    color: Colors.ivory,
    fontStyle: 'italic',
    fontSize: 16,
    fontWeight: '600',
  },
  tribeName: {
    color: '#ffe07d',
    fontSize: 30,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  levelChip: {
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(112, 188, 255, 0.55)',
    backgroundColor: 'rgba(8, 36, 78, 0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  levelChipText: {
    color: Colors.ivory,
    fontSize: 12,
    fontWeight: '700',
  },
  themeChip: {
    borderRadius: Radii.pill,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  themeChipText: {
    color: Colors.goldInk,
    fontSize: 12,
    fontWeight: '800',
  },
  starHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  starCountText: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: 'rgba(246, 242, 230, 0.45)',
    backgroundColor: 'rgba(5, 18, 42, 0.85)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.brandGold,
    borderRadius: 5,
  },
  unlockText: {
    color: Colors.ivory80,
    fontStyle: 'italic',
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  motsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.55)',
    backgroundColor: 'rgba(5, 22, 54, 0.85)',
    paddingVertical: 11,
  },
  motsBtnText: {
    color: Colors.ivory,
    fontWeight: '800',
    fontStyle: 'italic',
    fontSize: 14.5,
  },
  middleGrid: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  trailCol: {
    flex: 1.05,
    gap: 8,
    paddingTop: 4,
  },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pinCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#12366b',
    borderWidth: 1.5,
    borderColor: '#7ebeff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinCircleActive: {
    backgroundColor: '#8d6420',
    borderColor: '#ffe07d',
  },
  pinCircleLocked: {
    opacity: 0.9,
  },
  pinNum: {
    color: Colors.ivory,
    fontWeight: '800',
    fontSize: 13,
  },
  pinLabelPill: {
    backgroundColor: 'rgba(10, 32, 68, 0.9)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(120, 189, 243, 0.45)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pinLabelActive: {
    backgroundColor: 'rgba(118, 82, 22, 0.92)',
    borderColor: '#ffe07d',
  },
  pinLabelText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontStyle: 'italic',
    fontSize: 12,
  },
  allRouteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: 'rgba(10, 32, 68, 0.88)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(120, 189, 243, 0.45)',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  allRouteText: {
    color: Colors.ivory,
    fontSize: 12,
    fontWeight: '700',
  },
  sideCardsCol: {
    flex: 0.95,
    gap: 10,
  },
  sideCard: {
    backgroundColor: 'rgba(9, 36, 78, 0.88)',
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: 'rgba(112, 188, 255, 0.5)',
    padding: 11,
  },
  sideCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sideIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(6, 24, 56, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideCardTitle: {
    flex: 1,
    color: Colors.ivory,
    fontWeight: '800',
    fontStyle: 'italic',
    fontSize: 13,
    lineHeight: 16,
  },
  sideCardSub: {
    color: Colors.ivory80,
    fontStyle: 'italic',
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: 6,
  },
  bottomPillsRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  bottomPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 30, 68, 0.88)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  bottomPillText: {
    color: Colors.ivory,
    fontSize: 12,
    fontWeight: '600',
  },
  modalLabel: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  modalRef: { color: Colors.ivory, fontSize: 17, fontWeight: '700', marginTop: 4, marginBottom: 6 },
  modalDesc: { color: Colors.ivory80, fontSize: 14, lineHeight: 20 },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 30, 68, 0.85)',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  routeName: { color: Colors.ivory, fontSize: 15, fontWeight: '700' },
  routeSub: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
});
