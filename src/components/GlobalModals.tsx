import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { HABIT_QUESTIONS } from '../data/verses';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, GoldButton, OutlineButton } from './UI';

export const ProfileModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
  onOpenSettings: () => void;
}> = ({ visible, onClose, onOpenAuth, onOpenSettings }) => {
  const { state, currentTribe, setDisplayName } = useApp();
  const [nameInput, setNameInput] = useState(state.displayName);

  const initials = state.displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'I';

  const handleSaveName = () => {
    setDisplayName(nameInput);
  };

  return (
    <AppModal visible={visible} onClose={onClose} title="Profil" subtitle="Profil de jeu">
      <View style={styles.profileHead}>
        <View style={styles.avatarLg}>
          <Text style={styles.avatarLgText}>{initials}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.profileName}>{state.displayName}</Text>
          <Text style={styles.profileMeta}>
            Niveau {currentTribe.level} · {state.evaluationsCount} évaluations · membre depuis{' '}
            {state.memberSince}
          </Text>
        </View>
      </View>

      <Text style={styles.label}>NOM AFFICHÉ</Text>
      <View style={styles.inputRow}>
        <TextInput
          value={nameInput}
          onChangeText={setNameInput}
          onBlur={handleSaveName}
          placeholder="Invité"
          placeholderTextColor={Colors.ivory40}
          style={styles.input}
        />
        <TouchableOpacity style={styles.saveChip} onPress={handleSaveName}>
          <Text style={styles.saveChipText}>OK</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>REPÈRES</Text>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{state.masteredIds.length}</Text>
          <Text style={styles.statCaption}>PASSAGES MAÎTRISÉS</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{state.engagements.length}</Text>
          <Text style={styles.statCaption}>ENGAGEMENTS</Text>
        </View>
      </View>

      <Text style={styles.label}>PRÉFÉRENCES</Text>
      <View style={{ gap: 10 }}>
        <GoldButton
          title="Créer un compte ou se connecter"
          icon="person-add-outline"
          onPress={() => {
            onClose();
            onOpenAuth();
          }}
        />
        <OutlineButton
          title="Paramètres, accessibilité et données"
          icon="settings-outline"
          onPress={() => {
            onClose();
            onOpenSettings();
          }}
        />
      </View>
    </AppModal>
  );
};

export const NotificationsModal: React.FC<{ visible: boolean; onClose: () => void }> = ({
  visible,
  onClose,
}) => (
  <AppModal visible={visible} onClose={onClose} title="Notifications">
    <View style={styles.emptyBox}>
      <Ionicons name="notifications-off-outline" size={38} color={Colors.gold300} />
      <Text style={styles.emptyTitle}>Aucune alerte</Text>
      <Text style={styles.emptyText}>
        Rien à signaler. Le badge n’apparaît que pour un événement réel.
      </Text>
    </View>
  </AppModal>
);

export const HabitCheckModal: React.FC<{ visible: boolean; onClose: () => void }> = ({
  visible,
  onClose,
}) => {
  const { state, setHabitAnswer } = useApp();
  const [step, setStep] = useState(0);
  const choices = ['Souvent', 'Parfois', 'Rarement', 'Jamais'];
  const currentAnswer = state.habitAnswers[step];

  return (
    <AppModal
      visible={visible}
      onClose={onClose}
      title="Fais le point"
      subtitle={`Six questions, sans score · Question ${step + 1} / ${HABIT_QUESTIONS.length}`}
    >
      <Text style={styles.habitQuestion}>{HABIT_QUESTIONS[step]}</Text>
      <View style={{ gap: 8, marginBottom: Spacing.md }}>
        {choices.map((c) => {
          const selected = currentAnswer === c;
          return (
            <TouchableOpacity
              key={c}
              style={[styles.choiceBtn, selected && styles.choiceBtnActive]}
              onPress={() => setHabitAnswer(step, c)}
            >
              <Text style={[styles.choiceText, selected && { color: Colors.gold200 }]}>{c}</Text>
              {selected && <Ionicons name="checkmark-circle" size={18} color={Colors.brandGold} />}
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.habitFooter}>
        <OutlineButton
          title="Précédent"
          onPress={() => setStep((s) => Math.max(0, s - 1))}
          style={{ flex: 1 }}
        />
        {step < HABIT_QUESTIONS.length - 1 ? (
          <GoldButton title="Suivant" onPress={() => setStep((s) => s + 1)} style={{ flex: 1 }} />
        ) : (
          <GoldButton title="Terminer" onPress={onClose} style={{ flex: 1 }} />
        )}
      </View>
    </AppModal>
  );
};

const styles = StyleSheet.create({
  profileHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: Spacing.md,
  },
  avatarLg: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.navy700,
    borderWidth: 1.5,
    borderColor: Colors.gold300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLgText: {
    color: Colors.gold200,
    fontWeight: '700',
    fontSize: 18,
  },
  profileName: {
    color: Colors.ivory,
    fontSize: 17,
    fontWeight: '700',
  },
  profileMeta: {
    color: Colors.ivory60,
    fontSize: 12,
    marginTop: 2,
  },
  label: {
    color: Colors.ivory60,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.sm,
    color: Colors.ivory,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  saveChip: {
    backgroundColor: Colors.gold,
    borderRadius: Radii.sm,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  saveChipText: {
    color: Colors.goldInk,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  statValue: {
    color: Colors.brandGold,
    fontSize: 22,
    fontWeight: '700',
  },
  statCaption: {
    color: Colors.ivory60,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 2,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: 8,
  },
  emptyTitle: {
    color: Colors.ivory,
    fontSize: 16,
    fontWeight: '700',
  },
  emptyText: {
    color: Colors.ivory60,
    fontSize: 13,
    textAlign: 'center',
  },
  habitQuestion: {
    color: Colors.ivory,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 23,
    marginBottom: 14,
  },
  choiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 13,
    borderRadius: Radii.md,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  choiceBtnActive: {
    borderColor: Colors.brandGold,
    backgroundColor: 'rgba(208, 164, 89, 0.14)',
  },
  choiceText: {
    color: Colors.ivory,
    fontSize: 14,
    fontWeight: '600',
  },
  habitFooter: {
    flexDirection: 'row',
    gap: 10,
  },
});
