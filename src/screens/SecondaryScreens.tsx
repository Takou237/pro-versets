import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLLECTIONS_ALBUMS, VERSES_CORPUS } from '../data/verses';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CobaltCard, GoldButton, OutlineButton } from '../components/UI';

const SubHeader: React.FC<{ title: string; onBack: () => void }> = ({ title, onBack }) => (
  <View style={styles.subHeader}>
    <TouchableOpacity style={styles.backBtn} onPress={onBack}>
      <Ionicons name="arrow-back" size={20} color={Colors.ivory} />
      <Text style={styles.backText}>Retour</Text>
    </TouchableOpacity>
    <Text style={styles.subHeaderTitle}>{title}</Text>
    <View style={{ width: 50 }} />
  </View>
);

/* 1. Collection (21 albums thématiques) */
export const CollectionScreen: React.FC<{
  onBack: () => void;
  onPractice: (verseId?: string) => void;
}> = ({ onBack, onPractice }) => {
  const { state } = useApp();

  return (
    <View style={styles.screen}>
      <SubHeader title="Ma collection" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <CobaltCard style={{ gap: 6 }}>
          <Text style={styles.eyebrow}>CORPUS THÉMATIQUE</Text>
          <Text style={styles.bigVal}>{state.masteredIds.length} / 700</Text>
          <Text style={styles.bodyText}>
            Passages répartis dans 21 albums thématiques (Louis Segond 1910).
          </Text>
          <GoldButton
            title="Réviser mes passages à confirmer"
            icon="refresh-outline"
            onPress={() => onPractice(state.reinforceIds[0] || VERSES_CORPUS[0].id)}
            style={{ marginTop: 8 }}
          />
        </CobaltCard>

        <View style={{ gap: 8 }}>
          {COLLECTIONS_ALBUMS.map((album) => {
            const masteredInAlbum = VERSES_CORPUS.filter(
              (v) => v.collection === album.title && state.masteredIds.includes(v.id)
            ).length;
            return (
              <TouchableOpacity
                key={album.id}
                style={styles.albumRow}
                onPress={() => {
                  const first = VERSES_CORPUS.find((v) => v.collection === album.title);
                  onPractice(first?.id || VERSES_CORPUS[0].id);
                }}
              >
                <View style={styles.albumIcon}>
                  <Ionicons
                    name={album.icon as keyof typeof Ionicons.glyphMap}
                    size={20}
                    color={Colors.brandGold}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.albumTitle}>{album.title}</Text>
                  <Text style={styles.albumSub}>
                    {masteredInAlbum} / {album.totalCount} passages
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.ivory60} />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

/* 2. Assistant Nouvel Engagement (4 étapes) */
export const NewEngagementScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { createEngagement } = useApp();
  const [step, setStep] = useState(1);
  const [targetCount, setTargetCount] = useState<number>(10);
  const [customCount, setCustomCount] = useState('10');
  const [deadlineDays, setDeadlineDays] = useState<number>(30);
  const [title, setTitle] = useState('Mon engagement quotidien');

  const handleConfirm = () => {
    const count = Math.max(1, Math.min(200, Number(customCount) || targetCount));
    createEngagement(count, deadlineDays, title.trim() || 'Mon engagement');
    onBack();
  };

  return (
    <View style={styles.screen}>
      <SubHeader title={`Nouvel engagement · Étape ${step}/4`} onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <CobaltCard style={{ gap: 14 }}>
          {step === 1 && (
            <>
              <Text style={styles.sectionTitle}>Combien de passages ?</Text>
              <Text style={styles.bodyText}>
                Choisissez un objectif (5, 10, 20, 30 passages) ou un nombre personnalisé de 1 à
                200.
              </Text>
              <View style={styles.chipWrap}>
                {[5, 10, 20, 30].map((n) => (
                  <TouchableOpacity
                    key={n}
                    style={[styles.chip, targetCount === n && styles.chipActive]}
                    onPress={() => {
                      setTargetCount(n);
                      setCustomCount(String(n));
                    }}
                  >
                    <Text style={[styles.chipText, targetCount === n && { color: Colors.goldInk }]}>
                      {n} passages
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TextInput
                value={customCount}
                onChangeText={setCustomCount}
                keyboardType="numeric"
                placeholder="Personnalisé (1-200)"
                placeholderTextColor={Colors.ivory40}
                style={styles.input}
              />
            </>
          )}

          {step === 2 && (
            <>
              <Text style={styles.sectionTitle}>Quelle échéance ?</Text>
              <View style={styles.chipWrap}>
                {[7, 14, 30, 60].map((d) => (
                  <TouchableOpacity
                    key={d}
                    style={[styles.chip, deadlineDays === d && styles.chipActive]}
                    onPress={() => setDeadlineDays(d)}
                  >
                    <Text style={[styles.chipText, deadlineDays === d && { color: Colors.goldInk }]}>
                      {d} jours
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          {step === 3 && (
            <>
              <Text style={styles.sectionTitle}>Nommer votre engagement</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Ex: Promesses du mois"
                placeholderTextColor={Colors.ivory40}
                style={styles.input}
              />
            </>
          )}

          {step === 4 && (
            <>
              <Text style={styles.sectionTitle}>Récapitulatif</Text>
              <Text style={styles.bodyText}>
                Titre : {title}
                {'\n'}Objectif : {Math.max(1, Math.min(200, Number(customCount) || targetCount))}{' '}
                passages
                {'\n'}Échéance : {deadlineDays} jours
              </Text>
            </>
          )}

          <View style={styles.dualRow}>
            {step > 1 && (
              <OutlineButton
                title="Précédent"
                onPress={() => setStep((s) => s - 1)}
                style={{ flex: 1 }}
              />
            )}
            {step < 4 ? (
              <GoldButton
                title="Suivant"
                onPress={() => setStep((s) => s + 1)}
                style={{ flex: 1 }}
              />
            ) : (
              <GoldButton title="Valider l’engagement" onPress={handleConfirm} style={{ flex: 1 }} />
            )}
          </View>
        </CobaltCard>
      </ScrollView>
    </View>
  );
};

/* 3. Défi Bonus Kids */
export const KidsScreen: React.FC<{
  onBack: () => void;
  onStartKidsChallenge: () => void;
}> = ({ onBack, onStartKidsChallenge }) => (
  <View style={styles.screen}>
    <SubHeader title="Défi Bonus Kids" onBack={onBack} />
    <ScrollView contentContainerStyle={styles.content}>
      <CobaltCard style={{ gap: 10, alignItems: 'center', padding: Spacing.lg }}>
        <Ionicons name="happy-outline" size={48} color={Colors.brandGold} />
        <Text style={styles.sectionTitle}>Une aventure dans la Bible</Text>
        <Text style={[styles.bodyText, { textAlign: 'center' }]}>
          Espace conçu pour les enfants : quiz adaptés, histoires bibliques et défis en famille.
        </Text>
      </CobaltCard>
      <View style={{ gap: 10 }}>
        <GoldButton title="Défi entre enfants" icon="play" onPress={onStartKidsChallenge} />
        <OutlineButton
          title="Espace parent"
          icon="shield-outline"
          onPress={() => Alert.alert('Espace parent', 'Suivi simplifié de la progression enfant.')}
        />
        <OutlineButton
          title="Créer un profil enfant"
          icon="person-add-outline"
          onPress={() => Alert.alert('Profil enfant', 'Profil prêt pour la prochaine partie !')}
        />
        <OutlineButton title="Découvrir Pro Versets+" icon="arrow-back" onPress={onBack} />
      </View>
    </ScrollView>
  </View>
);

/* 4. Connexion / Compte */
export const AuthScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { setDisplayName } = useApp();
  const [pseudo, setPseudo] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!pseudo.trim()) {
      Alert.alert('Champ requis', 'Veuillez saisir votre pseudo.');
      return;
    }
    setDisplayName(pseudo.trim());
    Alert.alert('Profil mis à jour', `Bienvenue ${pseudo.trim()} !`);
    onBack();
  };

  return (
    <View style={styles.screen}>
      <SubHeader title="Mon compte ProVersets+" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.content}>
        <CobaltCard style={{ gap: 12 }}>
          <Text style={styles.sectionTitle}>Se connecter</Text>
          <TextInput
            value={pseudo}
            onChangeText={setPseudo}
            placeholder="Pseudo"
            placeholderTextColor={Colors.ivory40}
            style={styles.input}
          />
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Mot de passe"
            placeholderTextColor={Colors.ivory40}
            secureTextEntry
            style={styles.input}
          />
          <GoldButton title="Continuer" onPress={handleLogin} />
          <OutlineButton title="Créer un compte" onPress={handleLogin} />
        </CobaltCard>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    backgroundColor: Colors.navy950,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(120, 189, 243, 0.16)',
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  subHeaderTitle: { color: Colors.gold200, fontSize: 15, fontWeight: '700' },
  content: { padding: Spacing.md, paddingBottom: 36, gap: 12 },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  bigVal: { color: Colors.brandGold, fontSize: 28, fontWeight: '800' },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700' },
  bodyText: { color: Colors.ivory60, fontSize: 13, lineHeight: 20 },
  albumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 13,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  albumIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.navy800,
    alignItems: 'center',
    justifyContent: 'center',
  },
  albumTitle: { color: Colors.ivory, fontSize: 14, fontWeight: '700' },
  albumSub: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  chipActive: { backgroundColor: Colors.gold300, borderColor: Colors.brandGold },
  chipText: { color: Colors.ivory80, fontSize: 13, fontWeight: '700' },
  input: {
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.sm,
    color: Colors.ivory,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 15,
  },
  dualRow: { flexDirection: 'row', gap: 10 },
});
