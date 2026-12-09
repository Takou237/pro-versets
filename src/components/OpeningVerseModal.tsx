import React, { useState } from 'react';
import { Modal, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Speech from 'expo-speech';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { OPENING_VERSE } from '../data/verses';
import { Colors, Gradients, Radii, Spacing } from '../theme/tokens';
import { GoldButton, OutlineButton } from './UI';

interface OpeningVerseModalProps {
  visible: boolean;
  onContinue: () => void;
}

export const OpeningVerseModal: React.FC<OpeningVerseModalProps> = ({ visible, onContinue }) => {
  const [speaking, setSpeaking] = useState(false);

  const handleListen = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    Speech.speak(`${OPENING_VERSE.reference}. ${OPENING_VERSE.text}`, {
      language: 'fr-FR',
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
      <View style={styles.backdrop}>
        <LinearGradient colors={[...Gradients.cobaltPanel]} style={styles.card}>
          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}>
              <Ionicons name="book" size={26} color={Colors.brandGold} />
            </View>
            <Text style={styles.brand}>PRO VERSETS+</Text>
          </View>

          <Text style={styles.heading}>Verset d’ouverture</Text>
          <Text style={styles.reference}>{OPENING_VERSE.reference}</Text>
          <Text style={styles.verseText}>« {OPENING_VERSE.text} »</Text>
          <Text style={styles.version}>{OPENING_VERSE.version}</Text>

          <View style={styles.actions}>
            <OutlineButton
              title={speaking ? 'Arrêter' : 'Écouter'}
              icon={speaking ? 'volume-mute-outline' : 'volume-high-outline'}
              onPress={handleListen}
              active={speaking}
              style={{ flex: 1 }}
            />
            <GoldButton title="Continuer" onPress={handleContinue} style={{ flex: 1 }} />
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 7, 18, 0.88)',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  card: {
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Colors.cobaltEdge,
    padding: Spacing.lg,
    alignItems: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  logoCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.navy900,
    borderWidth: 1.5,
    borderColor: Colors.gold300,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  brand: {
    color: Colors.gold200,
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1.2,
  },
  heading: {
    color: Colors.ivory60,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  reference: {
    color: Colors.brandGold,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 14,
  },
  verseText: {
    color: Colors.ivory,
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    marginBottom: 12,
  },
  version: {
    color: Colors.ivory60,
    fontSize: 12,
    marginBottom: Spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
});
