import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, CobaltCard, GoldButton, OutlineButton } from '../components/UI';

interface DefiScreenProps {
  onOpenStudio: (challengers?: string[]) => void;
  onOpenKids: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onNavigateParcours: () => void;
}

export const DefiScreen: React.FC<DefiScreenProps> = ({
  onOpenStudio,
  onOpenKids,
  onOpenSettings,
  onOpenAuth,
  onNavigateParcours,
}) => {
  const { state, currentTribe } = useApp();
  const [showFriendsModal, setShowFriendsModal] = useState(false);
  const [challengerInput, setChallengerInput] = useState('');
  const [challengers, setChallengers] = useState<string[]>([]);

  const addChallenger = () => {
    const name = challengerInput.trim();
    if (!name || challengers.length >= 4) return;
    setChallengers((prev) => [...prev, name]);
    setChallengerInput('');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.rowBetween}>
        <Text style={styles.h1}>Défi</Text>
        <TouchableOpacity style={styles.settingsChip} onPress={onOpenSettings}>
          <Ionicons name="options-outline" size={16} color={Colors.gold200} />
          <Text style={styles.settingsChipText}>Réglages du jeu</Text>
        </TouchableOpacity>
      </View>

      {/* Entrer dans l'arène */}
      <CobaltCard style={{ gap: 10 }}>
        <Text style={styles.eyebrow}>ENTRER DANS L’ARÈNE</Text>
        <Text style={styles.sectionTitle}>Joue, défie-toi et mesure ta maîtrise.</Text>
        <Text style={styles.bodyText}>
          Mode : {state.settings.gameType} · Difficulté : {state.settings.difficulty} ·{' '}
          {state.settings.soloLength} questions
        </Text>

        <View style={{ gap: 10, marginTop: 6 }}>
          <GoldButton title="Jouer en solo" icon="play" onPress={() => onOpenStudio()} />
          <OutlineButton
            title="Entre amis (même appareil)"
            icon="people-outline"
            onPress={() => setShowFriendsModal(true)}
          />
          <OutlineButton
            title="À distance (compte requis)"
            icon="globe-outline"
            onPress={onOpenAuth}
          />
        </View>
      </CobaltCard>

      {/* Défi Bonus Kids */}
      <CobaltCard onPress={onOpenKids} style={{ gap: 6 }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>POUR LES ENFANTS</Text>
            <Text style={styles.sectionTitle}>Ouvrir Défi Bonus Kids</Text>
            <Text style={styles.bodyText}>Une aventure ludique dans la Bible</Text>
          </View>
          <Ionicons name="happy-outline" size={28} color={Colors.brandGold} />
        </View>
      </CobaltCard>

      {/* Conseil du jour & Parcours */}
      <CobaltCard style={{ gap: 6 }}>
        <Text style={styles.sectionTitle}>Conseil du jour</Text>
        <Text style={styles.bodyText}>
          {state.reinforceIds.length > 0
            ? `Vous avez ${state.reinforceIds.length} passage(s) à renforcer. Lancez une partie courte pour les ancrer.`
            : 'Commencez par une partie solo de 5 questions en mode Facile pour gagner vos premières étoiles.'}
        </Text>
      </CobaltCard>

      <CobaltCard onPress={onNavigateParcours}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.sectionTitle}>Parcours des douze tribus</Text>
            <Text style={styles.bodyText}>
              {state.stars} étoiles · Tribu de {currentTribe.name}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.ivory60} />
        </View>
      </CobaltCard>

      {/* Modale Défi entre amis */}
      <AppModal
        visible={showFriendsModal}
        onClose={() => setShowFriendsModal(false)}
        title="Défi entre amis"
        subtitle={`Multijoueur local · ${challengers.length} / 4 challengers · 2 minimum`}
      >
        <View style={styles.inputRow}>
          <TextInput
            value={challengerInput}
            onChangeText={setChallengerInput}
            placeholder="Nom du challenger"
            placeholderTextColor={Colors.ivory40}
            style={styles.input}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addChallenger}>
            <Text style={styles.addBtnText}>Ajouter</Text>
          </TouchableOpacity>
        </View>

        <View style={{ gap: 8, marginVertical: 12 }}>
          {challengers.map((c, idx) => (
            <View key={`${c}-${idx}`} style={styles.challengerRow}>
              <Text style={styles.challengerName}>
                {idx + 1}. {c}
              </Text>
              <TouchableOpacity
                onPress={() => setChallengers((prev) => prev.filter((_, i) => i !== idx))}
              >
                <Ionicons name="trash-outline" size={18} color={Colors.danger} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <GoldButton
          title="Lancer le défi"
          disabled={challengers.length < 2}
          onPress={() => {
            setShowFriendsModal(false);
            onOpenStudio(challengers);
          }}
        />
      </AppModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.md, paddingBottom: 32, gap: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  settingsChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.navy800,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  settingsChipText: { color: Colors.gold200, fontSize: 12, fontWeight: '600' },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  bodyText: { color: Colors.ivory60, fontSize: 13, lineHeight: 19 },
  inputRow: { flexDirection: 'row', gap: 8 },
  input: {
    flex: 1,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.sm,
    color: Colors.ivory,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addBtn: {
    backgroundColor: Colors.gold,
    borderRadius: Radii.sm,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  addBtnText: { color: Colors.goldInk, fontWeight: '700' },
  challengerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.navy900,
    padding: 10,
    borderRadius: Radii.sm,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  challengerName: { color: Colors.ivory, fontWeight: '600' },
});
