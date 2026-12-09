import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radii } from '../theme/tokens';
import { GoldButton, Panel, SheetModal } from './UI';
import { useApp } from '../store/AppContext';

export const ProfileModal: React.FC<{
  visible: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
  onOpenSettings: () => void;
}> = ({ visible, onClose, onOpenAuth, onOpenSettings }) => {
  const { state, setDisplayName } = useApp();
  const [name, setName] = useState(state.displayName);

  const level = Math.floor(state.masteredIds.length / 10) + 1;
  const initial = (state.displayName || 'I')[0].toUpperCase();

  const handleClose = () => {
    if (name.trim()) setDisplayName(name.trim());
    onClose();
  };

  return (
    <SheetModal
      visible={visible}
      title="Profil"
      subtitle="Profil de jeu"
      onClose={handleClose}
      footer={<GoldButton title="Fermer" onPress={handleClose} />}
    >
      <View style={styles.identityRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTxt}>{initial}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{state.displayName}</Text>
          <Text style={styles.meta}>
            Niveau {level} · {state.evaluationsCount} évaluations · membre depuis {state.memberSince}
          </Text>
        </View>
      </View>

      <Text style={styles.eyebrow}>NOM AFFICHÉ</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={(t) => {
          setName(t);
          if (t.trim()) setDisplayName(t.trim());
        }}
        placeholder="Votre nom"
        placeholderTextColor={Colors.ivory40}
      />

      <Text style={styles.eyebrow}>REPÈRES</Text>
      <View style={styles.kpiRow}>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiNum}>{state.masteredIds.length}</Text>
          <Text style={styles.kpiLbl}>PASSAGES MAÎTRISÉS</Text>
        </View>
        <View style={styles.kpiCard}>
          <Text style={styles.kpiNum}>{state.engagements.length}</Text>
          <Text style={styles.kpiLbl}>ENGAGEMENTS</Text>
        </View>
      </View>

      <Text style={styles.eyebrow}>PRÉFÉRENCES</Text>
      <TouchableOpacity
        style={styles.prefBtn}
        onPress={() => {
          handleClose();
          onOpenAuth();
        }}
      >
        <Ionicons name="person-outline" size={18} color={Colors.gold300} style={{ marginRight: 10 }} />
        <Text style={styles.prefTxt}>Créer un compte ou se connecter</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.prefBtn}
        onPress={() => {
          handleClose();
          onOpenSettings();
        }}
      >
        <Ionicons name="settings-outline" size={18} color={Colors.gold300} style={{ marginRight: 10 }} />
        <Text style={styles.prefTxt}>Paramètres, accessibilité et données</Text>
        <Ionicons name="chevron-forward" size={18} color={Colors.gold300} />
      </TouchableOpacity>

      <Text style={styles.footnote}>
        Le profil s’ouvre en modale : aucun cinquième onglet n’est ajouté à la navigation.
      </Text>
    </SheetModal>
  );
};

export const NotificationsModal: React.FC<{
  visible: boolean;
  onClose: () => void;
}> = ({ visible, onClose }) => {
  const { state } = useApp();

  return (
    <SheetModal
      visible={visible}
      title="Notifications"
      subtitle={state.masteredIds.length > 0 ? 'Activité récente' : 'Aucune alerte'}
      onClose={onClose}
      footer={<GoldButton title="Fermer" onPress={onClose} />}
    >
      {state.masteredIds.length === 0 ? (
        <View style={styles.emptyBox}>
          <View style={styles.bellCircle}>
            <Ionicons name="notifications-outline" size={26} color={Colors.gold300} />
          </View>
          <Text style={styles.emptyTitle}>Rien à signaler</Text>
          <Text style={styles.emptySub}>
            Le badge n’apparaît que pour un événement réel.
          </Text>
        </View>
      ) : (
        <Panel style={{ gap: 8 }}>
          <Text style={styles.name}>Progression enregistrée</Text>
          <Text style={styles.meta}>
            Vous avez ancré {state.masteredIds.length} passage(s) et cumulé {state.stars} ⭐.
          </Text>
        </Panel>
      )}
    </SheetModal>
  );
};

const HABIT_QUESTIONS = [
  'Combien de fois par semaine lisez-vous la Bible ?',
  'Mémorisez-vous plutôt le matin, le midi ou le soir ?',
  'Préférez-vous écouter le passage ou le lire silencieusement ?',
  'Avez-vous un objectif de passages par mois ?',
  'Souhaitez-vous activer un rappel quotidien ?',
  'Aimez-vous réviser en mode défi chronométré ?',
];

const HABIT_CHOICES = [
  ['1 à 2 fois', '3 à 5 fois', 'Tous les jours'],
  ['Le matin', 'Le midi', 'Le soir'],
  ['Écouter', 'Lire', 'Les deux'],
  ['5 passages', '10 passages', '20+ passages'],
  ['Oui', 'Plus tard', 'Non merci'],
  ['Oui avec chrono', 'Sans chrono', 'Alterner'],
];

export const HabitCheckModal: React.FC<{
  visible: boolean;
  onClose: () => void;
}> = ({ visible, onClose }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const handlePick = (choice: string) => {
    const next = [...answers];
    next[step] = choice;
    setAnswers(next);
    if (step < HABIT_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setStep(0);
      setAnswers([]);
      onClose();
    }
  };

  return (
    <SheetModal
      visible={visible}
      title="Fais le point"
      subtitle={`Question ${step + 1} sur ${HABIT_QUESTIONS.length}`}
      onClose={onClose}
    >
      <Text style={styles.habitQ}>{HABIT_QUESTIONS[step]}</Text>
      <View style={{ gap: 10, marginTop: 14 }}>
        {HABIT_CHOICES[step].map((c) => (
          <TouchableOpacity key={c} style={styles.habitOpt} onPress={() => handlePick(c)}>
            <Text style={styles.prefTxt}>{c}</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.gold300} />
          </TouchableOpacity>
        ))}
      </View>
    </SheetModal>
  );
};

const styles = StyleSheet.create({
  identityRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18, gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(13, 52, 102, 0.9)',
    borderWidth: 1.5,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: { color: Colors.gold200, fontWeight: '800', fontSize: 18 },
  name: { color: Colors.ivory, fontSize: 16.5, fontWeight: '800' },
  meta: { color: Colors.ivory60, fontSize: 12.5, marginTop: 2, lineHeight: 18 },
  eyebrow: {
    color: Colors.ivory60,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    marginTop: 12,
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(4, 16, 42, 0.92)',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#4c8dff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.ivory,
    fontSize: 15,
  },
  kpiRow: { flexDirection: 'row', gap: 10 },
  kpiCard: {
    flex: 1,
    backgroundColor: 'rgba(8, 28, 64, 0.9)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
  },
  kpiNum: { color: Colors.ivory, fontSize: 20, fontWeight: '800' },
  kpiLbl: { color: Colors.ivory60, fontSize: 10.5, fontWeight: '700', marginTop: 4 },
  prefBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 30, 68, 0.85)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 8,
  },
  prefTxt: { flex: 1, color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  footnote: {
    color: Colors.ivory60,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 10,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 30,
    gap: 10,
  },
  bellCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(10, 36, 78, 0.9)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '800' },
  emptySub: { color: Colors.ivory60, fontSize: 13, textAlign: 'center', lineHeight: 19 },
  habitQ: { color: Colors.ivory, fontSize: 17, fontWeight: '700', lineHeight: 24 },
  habitOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(8, 30, 68, 0.85)',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
