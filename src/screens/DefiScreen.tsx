import React, { useState } from 'react';
import {
  Alert,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Radii, Spacing } from '../theme/tokens';
import { GoldButton, Panel, SheetModal } from '../components/UI';

const horizonImg = require('../../assets/images/horizon.webp');

interface DefiScreenProps {
  onOpenStudio: (challengers?: number) => void;
  onOpenKids: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onNavigateParcours: () => void;
}

export const DefiScreen: React.FC<DefiScreenProps> = ({
  onOpenStudio,
  onOpenKids,
  onOpenSettings,
  onNavigateParcours,
}) => {
  const [showFriendsModal, setShowFriendsModal] = useState(false);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Carte En-tête Défi */}
      <Panel style={styles.headerCard}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="trophy-outline" size={22} color={Colors.brandGold} style={{ marginRight: 10 }} />
            <Text style={styles.headerTitle}>Défi</Text>
          </View>
          <Text style={styles.headerSub}>Prêt à relever le défi ?</Text>
        </View>
        <TouchableOpacity onPress={onOpenSettings} style={styles.gearBtn} activeOpacity={0.8}>
          <Ionicons name="settings-outline" size={20} color={Colors.gold300} />
        </TouchableOpacity>
      </Panel>

      {/* Grande carte Entrer dans l'arène */}
      <LinearGradient
        colors={['rgba(14, 52, 102, 0.88)', 'rgba(7, 26, 58, 0.94)', 'rgba(6, 20, 48, 0.98)']}
        style={styles.arenaCard}
      >
        <Ionicons name="ribbon-outline" size={32} color={Colors.gold300} style={{ marginBottom: 10 }} />
        <Text style={styles.arenaTitle}>Entrer dans l’arène</Text>
        <Text style={styles.arenaSub}>Joue, défie-toi et mesure ta maîtrise.</Text>

        <GoldButton
          title="Jouer en solo"
          icon="play-outline"
          onPress={() => onOpenStudio(1)}
          style={{ width: '82%', marginVertical: 18 }}
        />

        <View style={styles.arenaBottomBar}>
          <TouchableOpacity
            onPress={() => setShowFriendsModal(true)}
            activeOpacity={0.82}
            style={styles.arenaHalfBtn}
          >
            <Ionicons name="people-outline" size={18} color={Colors.gold300} style={{ marginRight: 8 }} />
            <Text style={styles.arenaHalfText}>Entre amis</Text>
          </TouchableOpacity>
          <View style={styles.arenaDivider} />
          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                'Défi à distance',
                'Connectez-vous ou partagez un code de salon pour affronter un ami à distance.'
              )
            }
            activeOpacity={0.82}
            style={styles.arenaHalfBtn}
          >
            <Ionicons name="git-branch-outline" size={18} color={Colors.gold300} style={{ marginRight: 8 }} />
            <Text style={styles.arenaHalfText}>À distance</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Carte Défi Bonus Kids */}
      <TouchableOpacity onPress={onOpenKids} activeOpacity={0.88} style={styles.kidsWrap}>
        <ImageBackground source={horizonImg} style={styles.kidsBg} imageStyle={{ opacity: 0.25 }}>
          <LinearGradient
            colors={['rgba(10, 48, 92, 0.92)', 'rgba(42, 46, 118, 0.85)', 'rgba(18, 72, 108, 0.92)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.kidsInner}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.kidsEyebrow}>Pour les enfants</Text>
              <Text style={styles.kidsTitle}>Défi Bonus Kids</Text>
              <Text style={styles.kidsSub}>Parcours et défis entre enfants</Text>
              <View style={styles.kidsLinkRow}>
                <Text style={styles.kidsLink}>Découvrir</Text>
                <Ionicons name="arrow-forward" size={15} color={Colors.gold300} style={{ marginLeft: 6 }} />
              </View>
            </View>
            <View style={styles.kidsBookBadge}>
              <Ionicons name="book" size={44} color="#fff1c4" />
            </View>
          </LinearGradient>
        </ImageBackground>
      </TouchableOpacity>

      {/* Liens bas */}
      <TouchableOpacity onPress={() => onOpenStudio(1)} activeOpacity={0.82} style={styles.footerRow}>
        <Ionicons name="sunny-outline" size={20} color={Colors.ivory80} style={{ marginRight: 14 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.footerTitle}>Conseil du jour</Text>
          <Text style={styles.footerSub}>Une suggestion liée à vos passages à renforcer</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Colors.ivory60} />
      </TouchableOpacity>

      <TouchableOpacity onPress={onNavigateParcours} activeOpacity={0.82} style={styles.footerRow}>
        <Ionicons name="ribbon-outline" size={20} color={Colors.ivory80} style={{ marginRight: 14 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.footerTitle}>Parcours des douze tribus</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Colors.ivory60} />
      </TouchableOpacity>

      {/* Modale Entre amis */}
      <SheetModal
        visible={showFriendsModal}
        title="Défi Entre amis"
        subtitle="Passer-et-jouer sur le même appareil"
        onClose={() => setShowFriendsModal(false)}
      >
        <View style={{ gap: 10 }}>
          {[2, 3, 4].map((n) => (
            <TouchableOpacity
              key={n}
              style={styles.friendOption}
              onPress={() => {
                setShowFriendsModal(false);
                onOpenStudio(n);
              }}
            >
              <Text style={styles.friendText}>{n} Challengers en local</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.gold300} />
            </TouchableOpacity>
          ))}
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
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  headerTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontStyle: 'italic',
    fontSize: 25,
    fontWeight: '700',
  },
  headerSub: {
    color: Colors.ivory80,
    fontSize: 13.5,
    marginTop: 4,
  },
  gearBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(10, 38, 82, 0.9)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arenaCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 18,
    alignItems: 'center',
  },
  arenaTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  arenaSub: {
    color: Colors.ivory80,
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
  },
  arenaBottomBar: {
    flexDirection: 'row',
    width: '100%',
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(10, 34, 74, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  arenaHalfBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },
  arenaHalfText: {
    color: Colors.ivory,
    fontSize: 14.5,
    fontWeight: '700',
  },
  arenaDivider: {
    width: 1,
    backgroundColor: 'rgba(120, 189, 243, 0.25)',
  },
  kidsWrap: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(125, 224, 255, 0.45)',
    overflow: 'hidden',
  },
  kidsBg: { width: '100%' },
  kidsInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
  },
  kidsEyebrow: {
    color: '#69dcff',
    fontSize: 12.5,
    fontWeight: '800',
    marginBottom: 4,
  },
  kidsTitle: {
    color: Colors.ivory,
    fontSize: 22,
    fontWeight: '900',
  },
  kidsSub: {
    color: Colors.ivory80,
    fontSize: 13,
    marginTop: 4,
  },
  kidsLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  kidsLink: {
    color: Colors.gold300,
    fontWeight: '700',
    fontSize: 14,
  },
  kidsBookBadge: {
    width: 74,
    height: 74,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  footerTitle: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '700',
  },
  footerSub: {
    color: Colors.ivory60,
    fontSize: 12.5,
    marginTop: 2,
  },
  friendOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(8, 30, 68, 0.9)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  friendText: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '700',
  },
});
