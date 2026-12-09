import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { VERSES_CORPUS } from '../data/verses';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { AppModal, CobaltCard, GoldButton, OutlineButton } from '../components/UI';

interface AvancerScreenProps {
  onOpenBible: () => void;
  onOpenCollection: () => void;
  onOpenPractice: (verseId?: string) => void;
  onOpenNewEngagement: () => void;
  onOpenSettings: () => void;
}

export const AvancerScreen: React.FC<AvancerScreenProps> = ({
  onOpenBible,
  onOpenCollection,
  onOpenPractice,
  onOpenNewEngagement,
  onOpenSettings,
}) => {
  const { state } = useApp();
  const [query, setQuery] = useState('');
  const [showExplorerModal, setShowExplorerModal] = useState(false);
  const [showTrainModal, setShowTrainModal] = useState(false);
  const [exerciseType, setExerciseType] = useState('Alterner les exercices');
  const [passagePool, setPassagePool] = useState('Tous les passages');

  const filteredVerses = query.trim()
    ? VERSES_CORPUS.filter(
        (v) =>
          v.reference.toLowerCase().includes(query.toLowerCase()) ||
          v.text.toLowerCase().includes(query.toLowerCase()) ||
          v.collection.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Avancer</Text>
      <Text style={styles.subtitle}>Un passage de plus, chaque jour.</Text>

      {/* Recherche */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={Colors.ivory60} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Rechercher un passage"
          placeholderTextColor={Colors.ivory40}
          style={styles.searchInput}
        />
        {query ? (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={18} color={Colors.ivory60} />
          </TouchableOpacity>
        ) : null}
      </View>

      {filteredVerses.length > 0 && (
        <CobaltCard style={{ gap: 8 }}>
          <Text style={styles.cardEyebrow}>RÉSULTATS ({filteredVerses.length})</Text>
          {filteredVerses.slice(0, 5).map((v) => (
            <TouchableOpacity
              key={v.id}
              style={styles.resultRow}
              onPress={() => onOpenPractice(v.id)}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.resultRef}>{v.reference}</Text>
                <Text style={styles.resultText} numberOfLines={2}>
                  {v.text}
                </Text>
              </View>
              <Ionicons name="play-circle-outline" size={22} color={Colors.brandGold} />
            </TouchableOpacity>
          ))}
        </CobaltCard>
      )}

      {/* Ma feuille de route */}
      <CobaltCard style={{ gap: 8 }}>
        <Text style={styles.sectionTitle}>Ma feuille de route</Text>
        <Text style={styles.bodyText}>
          Objectif : {state.masteredIds.length} / 40 extraits ancrés · {state.reinforceIds.length}{' '}
          à réviser
        </Text>
        <GoldButton
          title="Choisir mes premiers versets"
          icon="play-outline"
          onPress={() => setShowTrainModal(true)}
          style={{ marginTop: 6 }}
        />
      </CobaltCard>

      {/* Cartes principales */}
      <CobaltCard onPress={() => setShowExplorerModal(true)}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Explorer</Text>
            <Text style={styles.bodyText}>
              Catégories, livres, thèmes, popularité et difficulté
            </Text>
          </View>
          <Ionicons name="compass-outline" size={24} color={Colors.gold300} />
        </View>
      </CobaltCard>

      <CobaltCard onPress={onOpenNewEngagement}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Nouvel engagement</Text>
            <Text style={styles.bodyText}>5, 10, 20, 30 passages ou un nombre personnalisé</Text>
          </View>
          <Ionicons name="flag-outline" size={24} color={Colors.gold300} />
        </View>
      </CobaltCard>

      <CobaltCard onPress={onOpenBible}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Lire la Bible</Text>
            <Text style={styles.bodyText}>Accès direct aux 66 livres · Louis Segond 1910</Text>
          </View>
          <Ionicons name="book-outline" size={24} color={Colors.gold300} />
        </View>
      </CobaltCard>

      {/* Actions rapides */}
      <Text style={styles.eyebrow}>ACTIONS RAPIDES</Text>
      <View style={{ gap: 10 }}>
        <GoldButton title="M’entraîner" icon="fitness-outline" onPress={() => setShowTrainModal(true)} />
        <OutlineButton
          title="Collections et réglages"
          icon="albums-outline"
          onPress={onOpenCollection}
        />
        <OutlineButton title="Réglages du jeu" icon="options-outline" onPress={onOpenSettings} />
      </View>

      {/* Modale Explorer */}
      <AppModal
        visible={showExplorerModal}
        onClose={() => setShowExplorerModal(false)}
        title="Explorer"
        subtitle="Découvrir des passages"
      >
        <View style={{ gap: 10 }}>
          <GoldButton
            title="Chercher dans la Bible"
            icon="book-outline"
            onPress={() => {
              setShowExplorerModal(false);
              onOpenBible();
            }}
          />
          <OutlineButton
            title="Collections thématiques (21 albums)"
            icon="albums-outline"
            onPress={() => {
              setShowExplorerModal(false);
              onOpenCollection();
            }}
          />
          <OutlineButton
            title="Créer un engagement groupé"
            icon="add-circle-outline"
            onPress={() => {
              setShowExplorerModal(false);
              onOpenNewEngagement();
            }}
          />
        </View>
      </AppModal>

      {/* Modale M'entraîner */}
      <AppModal
        visible={showTrainModal}
        onClose={() => setShowTrainModal(false)}
        title="M’entraîner"
        subtitle="Séance sans note · 5 passage(s)"
      >
        <Text style={styles.modalLabel}>EXERCICE</Text>
        <View style={styles.chipWrap}>
          {[
            'Alterner les exercices',
            'Retrouver la référence',
            'Retrouver le passage',
            'Mots du verset',
          ].map((ex) => (
            <TouchableOpacity
              key={ex}
              style={[styles.chip, exerciseType === ex && styles.chipActive]}
              onPress={() => setExerciseType(ex)}
            >
              <Text style={[styles.chipText, exerciseType === ex && { color: Colors.gold200 }]}>
                {ex}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.modalLabel}>PASSAGES</Text>
        <View style={styles.chipWrap}>
          {['Mon engagement', 'À renforcer', 'Mes passages', 'Tous les passages'].map((pool) => (
            <TouchableOpacity
              key={pool}
              style={[styles.chip, passagePool === pool && styles.chipActive]}
              onPress={() => setPassagePool(pool)}
            >
              <Text style={[styles.chipText, passagePool === pool && { color: Colors.gold200 }]}>
                {pool}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <GoldButton
          title="Commencer l’entraînement"
          icon="play"
          onPress={() => {
            setShowTrainModal(false);
            onOpenPractice(VERSES_CORPUS[0].id);
          }}
          style={{ marginTop: 18 }}
        />
      </AppModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  content: { padding: Spacing.md, paddingBottom: 32, gap: 12 },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  subtitle: { color: Colors.ivory60, fontSize: 14, marginBottom: 6 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: { flex: 1, color: Colors.ivory, fontSize: 15 },
  cardEyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.ivory08,
  },
  resultRef: { color: Colors.brandGold, fontWeight: '700', fontSize: 14 },
  resultText: { color: Colors.ivory80, fontSize: 12, marginTop: 2 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  sectionTitle: { color: Colors.ivory, fontSize: 17, fontWeight: '700' },
  bodyText: { color: Colors.ivory60, fontSize: 13, marginTop: 3 },
  eyebrow: {
    color: Colors.ivory60,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 6,
  },
  modalLabel: {
    color: Colors.ivory60,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 8,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.navy900,
  },
  chipActive: {
    borderColor: Colors.brandGold,
    backgroundColor: 'rgba(208, 164, 89, 0.16)',
  },
  chipText: { color: Colors.ivory80, fontSize: 13, fontWeight: '600' },
});
