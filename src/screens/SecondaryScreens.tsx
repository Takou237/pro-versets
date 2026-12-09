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
import { Colors, Fonts, Radii, Spacing } from '../theme/tokens';
import { CircleIconButton, GoldButton, Panel } from '../components/UI';
import { VERSES_CORPUS } from '../data/verses';
import { useApp } from '../store/AppContext';

const ALBUMS: { name: string; total: number }[] = [
  { name: 'Salut et grâce', total: 65 },
  { name: 'Sagesse', total: 51 },
  { name: 'Courage et combat spirituel', total: 35 },
  { name: 'Paix et consolation', total: 32 },
  { name: 'Foi et confiance', total: 58 },
  { name: 'Promesses', total: 52 },
  { name: 'Repentance et sainteté', total: 29 },
  { name: 'Prière et communion', total: 56 },
  { name: 'Espérance et résurrection', total: 42 },
  { name: 'Amour et service', total: 48 },
];

export const CollectionScreen: React.FC<{
  onBack: () => void;
  onPracticeVerse: (verseId: string) => void;
  hideTopBar?: boolean;
}> = ({ onBack, onPracticeVerse, hideTopBar }) => {
  const { state } = useApp();
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const masteredCount = state.masteredIds.length;
  const startedAlbums = ALBUMS.filter((a) =>
    VERSES_CORPUS.some((v) => v.collection === a.name && state.masteredIds.includes(v.id))
  ).length;

  return (
    <View style={styles.root}>
      {!hideTopBar ? (
        <View style={styles.subHeader}>
          <CircleIconButton icon="arrow-back" onPress={onBack} size={38} />
          <Text style={styles.subTitle}>Ma collection</Text>
        </View>
      ) : null}

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.countPillWrap}>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{masteredCount} / 700</Text>
          </View>
        </View>

        <Text style={styles.titleSerif}>Ma collection</Text>
        <Text style={styles.desc}>
          Chaque passage maîtrisé rejoint son album thématique. Un album est complet lorsque tous ses passages sont maîtrisés.
        </Text>

        {/* Carte Collection */}
        <Panel style={styles.collectionBanner}>
          <View>
            <Text style={styles.eyebrow}>COLLECTION</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
              <Text style={styles.bigGold}>{masteredCount}</Text>
              <Text style={styles.bigDenom}> / 700</Text>
            </View>
          </View>
          <View style={styles.albumsPill}>
            <Ionicons name="ribbon-outline" size={14} color={Colors.gold300} style={{ marginRight: 6 }} />
            <Text style={styles.albumsPillText}>{startedAlbums} albums entamés</Text>
          </View>
        </Panel>

        <Text style={[styles.eyebrow, { marginTop: 6 }]}>ALBUMS THÉMATIQUES</Text>

        <View style={styles.albumGrid}>
          {ALBUMS.map((album) => {
            const albumVerses = VERSES_CORPUS.filter((v) => v.collection === album.name);
            const done = albumVerses.filter((v) => state.masteredIds.includes(v.id)).length;
            const pct = Math.round((done / album.total) * 100);
            const isOpen = selectedAlbum === album.name;

            return (
              <TouchableOpacity
                key={album.name}
                style={[styles.albumCard, isOpen && { borderColor: Colors.gold400 }]}
                onPress={() => {
                  if (albumVerses.length > 0) {
                    setSelectedAlbum(isOpen ? null : album.name);
                  } else {
                    onPracticeVerse(VERSES_CORPUS[0].id);
                  }
                }}
                activeOpacity={0.85}
              >
                <Text style={styles.albumTitle} numberOfLines={2}>
                  {album.name}
                </Text>
                <Text style={styles.albumSub}>
                  {done} / {album.total} maîtrisés
                </Text>
                <View style={styles.albumTrack}>
                  <View style={[styles.albumFill, { width: `${Math.max(0, pct)}%` }]} />
                </View>
                <Text style={styles.albumPct}>{pct} %</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export const NewEngagementScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { createEngagement } = useApp();
  const [step, setStep] = useState(1);
  const [targetCount, setTargetCount] = useState(10);
  const [customCount, setCustomCount] = useState('');
  const [title, setTitle] = useState('Plan personnel');
  const [deadline, setDeadline] = useState('30 jours');

  const handleFinish = () => {
    const parsed = parseInt(customCount, 10);
    const finalCount = !isNaN(parsed) && parsed > 0 ? parsed : targetCount;
    const deadlineDays = parseInt(deadline, 10) || 30;
    createEngagement(finalCount, deadlineDays, title.trim() || `Objectif ${finalCount} passages`);
    Alert.alert('Engagement créé', `${finalCount} passages · Échéance ${deadline}.`);
    onBack();
  };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Retour + Étape X / 4 */}
        <View style={styles.stepTopRow}>
          <TouchableOpacity
            onPress={() => (step > 1 ? setStep(step - 1) : onBack())}
            style={styles.backTextBtn}
          >
            <Ionicons name="arrow-back" size={18} color={Colors.ivory} style={{ marginRight: 8 }} />
            <Text style={styles.backText}>Retour</Text>
          </TouchableOpacity>
          <Text style={styles.stepCounter}>Étape {step} / 4</Text>
        </View>

        {/* 4 segments */}
        <View style={styles.segmentsRow}>
          {[1, 2, 3, 4].map((s) => (
            <View key={s} style={[styles.seg, s <= step && styles.segActive]} />
          ))}
        </View>

        <Panel style={{ padding: 20, gap: 14 }}>
          {step === 1 ? (
            <>
              <Text style={styles.cardTitleSerif}>Combien de passages ?</Text>
              <Text style={styles.desc}>
                Un objectif réaliste vaut mieux qu’un objectif ambitieux abandonné.
              </Text>
              <View style={styles.countBoxesRow}>
                {[5, 10, 20, 30].map((n) => {
                  const active = targetCount === n && !customCount;
                  return (
                    <TouchableOpacity
                      key={n}
                      onPress={() => {
                        setTargetCount(n);
                        setCustomCount('');
                      }}
                      style={[styles.countBox, active && styles.countBoxActive]}
                    >
                      <Text style={styles.countBoxNum}>{n}</Text>
                      <Text style={styles.countBoxLbl}>passages</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.eyebrow}>OU UN NOMBRE PERSONNALISÉ</Text>
              <TextInput
                style={styles.input}
                value={customCount}
                onChangeText={setCustomCount}
                keyboardType="number-pad"
                placeholder="Nombre personnalisé"
                placeholderTextColor={Colors.ivory60}
              />

              <GoldButton
                title="Continuer"
                trailingIcon="arrow-forward"
                onPress={() => setStep(2)}
                style={{ marginTop: 4 }}
              />
            </>
          ) : null}

          {step === 2 ? (
            <>
              <Text style={styles.cardTitleSerif}>Quelle échéance ?</Text>
              <Text style={styles.desc}>Choisissez le rythme qui vous convient.</Text>
              <View style={{ gap: 10 }}>
                {['14 jours', '30 jours', '60 jours', '90 jours'].map((d) => (
                  <TouchableOpacity
                    key={d}
                    onPress={() => setDeadline(d)}
                    style={[styles.choiceRow, deadline === d && styles.countBoxActive]}
                  >
                    <Text style={styles.choiceText}>{d}</Text>
                    {deadline === d ? (
                      <Ionicons name="checkmark-circle" size={18} color={Colors.gold300} />
                    ) : null}
                  </TouchableOpacity>
                ))}
              </View>
              <GoldButton title="Continuer" trailingIcon="arrow-forward" onPress={() => setStep(3)} />
            </>
          ) : null}

          {step === 3 ? (
            <>
              <Text style={styles.cardTitleSerif}>Nommez votre engagement</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Ex : Psaumes de paix"
                placeholderTextColor={Colors.ivory60}
              />
              <GoldButton title="Continuer" trailingIcon="arrow-forward" onPress={() => setStep(4)} />
            </>
          ) : null}

          {step === 4 ? (
            <>
              <Text style={styles.cardTitleSerif}>Récapitulatif</Text>
              <Text style={styles.desc}>
                Titre : {title}{'\n'}
                Objectif : {parseInt(customCount, 10) > 0 ? customCount : targetCount} passages{'\n'}
                Échéance : {deadline}
              </Text>
              <GoldButton title="Valider l’engagement" onPress={handleFinish} />
            </>
          ) : null}
        </Panel>
      </ScrollView>
    </View>
  );
};

export const KidsScreen: React.FC<{ onBack: () => void; onPlayKids: () => void }> = ({
  onBack,
  onPlayKids,
}) => {
  const { state } = useApp();
  return (
    <View style={styles.root}>
      <View style={styles.subHeader}>
        <CircleIconButton icon="arrow-back" onPress={onBack} size={38} />
        <Text style={styles.subTitle}>Défi Bonus Kids</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Panel goldBorder style={{ gap: 12 }}>
          <Text style={styles.cardTitleSerif}>Parcours Junior (6 à 12 ans)</Text>
          <Text style={styles.desc}>
            Des versets courts, des questions ludiques et des étoiles à collectionner en famille.
          </Text>
          <Text style={{ color: Colors.gold300, fontWeight: '700' }}>
            Étoiles accumulées : {state.stars} ⭐
          </Text>
          <GoldButton title="Lancer une partie Kids" icon="play" onPress={onPlayKids} />
        </Panel>
      </ScrollView>
    </View>
  );
};

export const AuthScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { state, setDisplayName } = useApp();
  const [email, setEmail] = useState('');
  const [pseudo, setPseudo] = useState(state.displayName);

  const handleConnect = () => {
    if (pseudo.trim()) setDisplayName(pseudo.trim());
    Alert.alert('Profil mis à jour', 'Vos données restent sauvegardées localement sur votre appareil.');
    onBack();
  };

  return (
    <View style={styles.root}>
      <View style={styles.subHeader}>
        <CircleIconButton icon="arrow-back" onPress={onBack} size={38} />
        <Text style={styles.subTitle}>Connexion</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Panel style={{ gap: 12 }}>
          <Text style={styles.cardTitleSerif}>Créer un profil</Text>
          <Text style={styles.eyebrow}>PSEUDO</Text>
          <TextInput
            style={styles.input}
            value={pseudo}
            onChangeText={setPseudo}
            placeholder="Votre nom"
            placeholderTextColor={Colors.ivory60}
          />
          <Text style={styles.eyebrow}>ADRESSE E-MAIL (OPTIONNEL)</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="exemple@mail.com"
            placeholderTextColor={Colors.ivory60}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <GoldButton title="Enregistrer" onPress={handleConnect} style={{ marginTop: 6 }} />
        </Panel>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  subHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    gap: 12,
  },
  subTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 21,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 28,
    gap: 12,
  },
  countPillWrap: {
    alignItems: 'flex-end',
  },
  countPill: {
    backgroundColor: 'rgba(12, 42, 86, 0.88)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  countPillText: {
    color: Colors.ivory,
    fontSize: 13,
    fontWeight: '700',
  },
  titleSerif: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 28,
    fontWeight: '700',
    marginTop: -6,
  },
  desc: {
    color: Colors.ivory80,
    fontSize: 13.5,
    lineHeight: 20,
  },
  collectionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
  },
  eyebrow: {
    color: Colors.ivory60,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  bigGold: {
    color: Colors.gold300,
    fontSize: 32,
    fontWeight: '800',
  },
  bigDenom: {
    color: Colors.ivory60,
    fontSize: 16,
    fontWeight: '600',
  },
  albumsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(6, 22, 52, 0.85)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(208, 164, 89, 0.45)',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  albumsPillText: {
    color: Colors.ivory,
    fontSize: 12.5,
    fontWeight: '700',
  },
  albumGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  albumCard: {
    width: '48%',
    backgroundColor: 'rgba(9, 34, 74, 0.88)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 14,
    gap: 6,
  },
  albumTitle: {
    color: Colors.ivory,
    fontSize: 14.5,
    fontWeight: '800',
    lineHeight: 19,
  },
  albumSub: {
    color: Colors.ivory60,
    fontSize: 12,
  },
  albumTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(246, 242, 230, 0.12)',
    marginTop: 4,
    overflow: 'hidden',
  },
  albumFill: {
    height: '100%',
    backgroundColor: Colors.brandGold,
    borderRadius: 3,
  },
  albumPct: {
    color: Colors.gold300,
    fontSize: 12.5,
    fontWeight: '700',
    marginTop: 2,
  },
  stepTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  backTextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '700',
  },
  stepCounter: {
    color: Colors.ivory60,
    fontSize: 13,
  },
  segmentsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  seg: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(246, 242, 230, 0.15)',
  },
  segActive: {
    backgroundColor: Colors.gold300,
  },
  cardTitleSerif: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 23,
    fontWeight: '700',
  },
  countBoxesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  countBox: {
    flex: 1,
    backgroundColor: 'rgba(12, 42, 86, 0.85)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 14,
    alignItems: 'center',
  },
  countBoxActive: {
    borderColor: Colors.gold300,
    backgroundColor: 'rgba(208, 164, 89, 0.15)',
  },
  countBoxNum: {
    color: Colors.gold200,
    fontSize: 20,
    fontWeight: '800',
  },
  countBoxLbl: {
    color: Colors.ivory80,
    fontSize: 11.5,
    marginTop: 2,
  },
  input: {
    backgroundColor: 'rgba(5, 19, 46, 0.9)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.ivory,
    fontSize: 15,
  },
  choiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(10, 36, 78, 0.85)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  choiceText: {
    color: Colors.ivory,
    fontSize: 15,
    fontWeight: '700',
  },
});
