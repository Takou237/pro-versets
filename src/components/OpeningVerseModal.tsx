import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Gradients, Radii, Spacing } from '../theme/tokens';
import { GoldButton } from './UI';
import { useApp } from '../store/AppContext';

const openingBg = require('../../assets/images/verset-ouverture.jpg');
const logoImg = require('../../assets/images/logo.webp');

interface OpeningVerseModalProps {
  visible: boolean;
  onContinue: () => void;
}

export const OpeningVerseModal: React.FC<OpeningVerseModalProps> = ({ visible, onContinue }) => {
  const { state } = useApp();
  const [speaking, setSpeaking] = useState(false);

  const verseText =
    'Que ce livre de la loi ne s’éloigne point de ta bouche ; médite-le jour et nuit, pour agir fidèlement selon tout ce qui y est écrit ; car c’est alors que tu auras du succès dans tes entreprises, c’est alors que tu réussiras.';

  const handleListen = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`Josué chapitre 1 verset 8. ${verseText}`, {
      language: 'fr-FR',
      rate: 0.95,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  const handleContinue = () => {
    Speech.stop();
    setSpeaking(false);
    onContinue();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleContinue}>
      <ImageBackground source={openingBg} style={styles.root} resizeMode="cover">
        <LinearGradient
          colors={['rgba(3, 14, 38, 0.72)', 'rgba(5, 22, 56, 0.25)', 'rgba(3, 12, 32, 0.65)']}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.content}>
          {/* Logo officiel PRO VERSETS+ */}
          <View style={styles.logoWrap}>
            <Image source={logoImg} style={styles.logoImg} resizeMode="contain" />
            <LinearGradient
              colors={['transparent', 'rgba(255, 215, 110, 0.85)', 'transparent']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.goldDivider}
            />
          </View>

          {/* Badge doré Verset d'ouverture avec traits latéraux */}
          <View style={styles.pillRow}>
            <View style={styles.sideLine} />
            <LinearGradient colors={Gradients.goldButton} style={styles.badge}>
              <Ionicons name="book-outline" size={14} color={Colors.goldInk} style={{ marginRight: 6 }} />
              <Text style={styles.badgeText}>Verset d’ouverture</Text>
            </LinearGradient>
            <View style={styles.sideLine} />
          </View>

          {/* Carte centrale du verset */}
          <View style={styles.verseCard}>
            <View style={styles.refRow}>
              <Ionicons name="leaf-outline" size={16} color={Colors.gold300} style={{ transform: [{ scaleX: -1 }] }} />
              <View style={styles.refPill}>
                <Text style={styles.refText}>Josué 1:8</Text>
              </View>
              <Ionicons name="leaf-outline" size={16} color={Colors.gold300} />
            </View>

            <Text style={styles.verseText}>{verseText}</Text>

            <View style={styles.versionRow}>
              <View style={styles.versionLine} />
              <Text style={styles.version}>Louis Segond 1910</Text>
              <View style={styles.versionLine} />
            </View>
          </View>

          {/* Espace pour laisser apparaître la Bible ouverte illuminée */}
          <View style={{ flex: 1 }} />

          {/* Boutons bas */}
          <View style={styles.actions}>
            <TouchableOpacity
              onPress={handleListen}
              activeOpacity={0.82}
              style={styles.listenBtn}
            >
              <Ionicons
                name={speaking ? 'volume-mute' : 'volume-high-outline'}
                size={18}
                color={Colors.ivory}
                style={{ marginRight: 8 }}
              />
              <Text style={styles.listenText}>{speaking ? 'Arrêter' : 'Écouter'}</Text>
            </TouchableOpacity>

            <GoldButton
              title="Continuer"
              icon="play"
              onPress={handleContinue}
              style={{ flex: 1.1 }}
            />
          </View>
        </View>
      </ImageBackground>
    </Modal>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: 44,
    paddingBottom: 34,
    alignItems: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  logoImg: {
    width: 215,
    height: 110,
  },
  goldDivider: {
    width: '78%',
    height: 2,
    marginTop: -4,
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
    gap: 10,
  },
  sideLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(240, 217, 164, 0.45)',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: '#fff0a7',
  },
  badgeText: {
    color: Colors.goldInk,
    fontWeight: '800',
    fontSize: 13,
  },
  verseCard: {
    width: '100%',
    backgroundColor: 'rgba(6, 30, 74, 0.72)',
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: 'rgba(130, 198, 255, 0.65)',
    paddingHorizontal: 18,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#4ca6ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  refRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  refPill: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(10, 44, 96, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(120, 189, 243, 0.55)',
  },
  refText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 16,
  },
  verseText: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 16.5,
    lineHeight: 25,
    textAlign: 'center',
    marginBottom: 16,
  },
  versionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '72%',
    gap: 10,
  },
  versionLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(240, 217, 164, 0.35)',
  },
  version: {
    color: Colors.ivory80,
    fontStyle: 'italic',
    fontSize: 12.5,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  listenBtn: {
    flex: 0.9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(8, 34, 78, 0.85)',
    borderWidth: 1.2,
    borderColor: '#4c8dff',
  },
  listenText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 15,
  },
});
