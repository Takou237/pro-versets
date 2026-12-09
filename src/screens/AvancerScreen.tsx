import React, { useMemo, useState } from 'react';
import {
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Radii, Spacing } from '../theme/tokens';
import { ActionRow, GoldButton, Panel, Pill } from '../components/UI';
import { VERSES_CORPUS } from '../data/verses';
import { useApp } from '../store/AppContext';

const studioBookImg = require('../../assets/images/studio-book.webp');

interface AvancerScreenProps {
  onOpenBible: () => void;
  onOpenCollection: () => void;
  onOpenPractice: (verseId?: string, count?: number) => void;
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
  const [showExplorer, setShowExplorer] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<string>('Tous');
  const [showTrainModal, setShowTrainModal] = useState(false);
  const [trainMode, setTrainMode] = useState('Alterner les exercices');
  const [trainScope, setTrainScope] = useState('Tous les passages');

  const themes = useMemo(() => ['Tous', ...Array.from(new Set(VERSES_CORPUS.map((v) => v.collection)))], []);

  const filteredVerses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERSES_CORPUS.filter((v) => {
      const matchTheme = selectedTheme === 'Tous' || v.collection === selectedTheme;
      const matchQuery =
        !q ||
        v.reference.toLowerCase().includes(q) ||
        v.text.toLowerCase().includes(q) ||
        v.collection.toLowerCase().includes(q) ||
        v.book.toLowerCase().includes(q);
      return matchTheme && matchQuery;
    });
  }, [query, selectedTheme]);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Carte Héro Avancer */}
      <View style={styles.heroWrap}>
        <ImageBackground source={studioBookImg} style={styles.heroBg} imageStyle={{ opacity: 0.72 }}>
          <LinearGradient
            colors={['rgba(7, 29, 68, 0.95)', 'rgba(8, 34, 78, 0.78)', 'rgba(8, 34, 78, 0.25)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.heroInner}
          >
            <View style={styles.heroTitleRow}>
              <Ionicons name="book-outline" size={22} color={Colors.gold300} style={{ marginRight: 10 }} />
              <Text style={styles.heroTitle}>Avancer</Text>
            </View>
            <Text style={styles.heroSub}>Un passage de plus, chaque jour.</Text>
          </LinearGradient>
        </ImageBackground>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={Colors.ivory60} style={{ marginRight: 10 }} />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Référence, mots, thème, livre..."
          placeholderTextColor={Colors.ivory60}
        />
        <TouchableOpacity onPress={() => setShowExplorer((v) => !v)}>
          <Ionicons
            name="funnel-outline"
            size={18}
            color={showExplorer ? Colors.gold300 : Colors.ivory60}
          />
        </TouchableOpacity>
      </View>

      {(query.trim().length > 0 || showExplorer) && (
        <Panel style={{ gap: 10 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {themes.map((t) => (
              <Pill key={t} label={t} active={selectedTheme === t} onPress={() => setSelectedTheme(t)} />
            ))}
          </ScrollView>
          {filteredVerses.slice(0, 6).map((v) => (
            <TouchableOpacity
              key={v.id}
              style={styles.verseItem}
              onPress={() => onOpenPractice(v.id)}
              activeOpacity={0.85}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.verseRef}>{v.reference}</Text>
                <Text style={styles.verseTheme}>{v.collection}</Text>
              </View>
              <Text style={styles.verseText} numberOfLines={2}>
                {v.text}
              </Text>
            </TouchableOpacity>
          ))}
        </Panel>
      )}

      {/* Grille 2 colonnes : Ma feuille de route | Explorer */}
      <View style={styles.twoCol}>
        <Panel style={styles.colCard}>
          <View style={styles.squareIcon}>
            <Ionicons name="sunny-outline" size={18} color={Colors.ivory80} />
          </View>
          <Text style={styles.colTitle}>Ma feuille de route</Text>
          <Text style={styles.colDesc}>
            Objectif : {state.masteredIds.length} / 40 extraits ancrés
          </Text>

          <TouchableOpacity
            onPress={() => onOpenPractice(state.reinforceIds[0])}
            style={styles.outlineGoldPill}
          >
            <Text style={styles.outlineGoldText}>{state.reinforceIds.length} à réviser</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onOpenPractice()}
            style={styles.outlineGoldPill}
          >
            <Text style={styles.outlineGoldText}>Choisir mes premiers versets</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onOpenPractice()}
            style={styles.playPill}
            activeOpacity={0.82}
          >
            <Ionicons name="play-circle-outline" size={28} color={Colors.ivory} style={{ marginRight: 8 }} />
            <Text style={styles.playPillText}>État{'\n'}des{'\n'}lieux</Text>
          </TouchableOpacity>
        </Panel>

        <Panel style={styles.colCard}>
          <View style={styles.squareIcon}>
            <Ionicons name="book-outline" size={18} color={Colors.ivory80} />
          </View>
          <Text style={styles.colTitle}>Explorer</Text>
          <Text style={styles.colDesc}>
            Catégories, livres, thèmes, popularité et difficulté.
          </Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity
            onPress={() => setShowExplorer(true)}
            style={styles.parcourirBtn}
            activeOpacity={0.82}
          >
            <Text style={styles.parcourirText}>Parcourir</Text>
          </TouchableOpacity>
        </Panel>
      </View>

      {/* Carte Nouvel engagement */}
      <Panel style={styles.engCard}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={styles.engTitle}>Nouvel engagement</Text>
          <Text style={styles.engSub}>5, 10, 20, 30 passages ou un nombre personnalisé.</Text>
        </View>
        <TouchableOpacity onPress={onOpenNewEngagement} style={styles.createBtn} activeOpacity={0.82}>
          <Text style={styles.createBtnText}>Créer</Text>
        </TouchableOpacity>
      </Panel>

      {/* 4 ActionRows */}
      <ActionRow title="Lire la Bible" icon="book-outline" onPress={onOpenBible} />
      <ActionRow title="Mes passages et engagements" icon="bookmark-outline" onPress={onOpenCollection} />
      <ActionRow title="M’entraîner" icon="eye-outline" onPress={() => setShowTrainModal(true)} />
      <ActionRow title="Collections et réglages" icon="layers-outline" onPress={onOpenSettings} />

      {/* Modale M'entraîner (capture 15_practice.png) */}
      <Modal
        visible={showTrainModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowTrainModal(false)}
      >
        <View style={styles.modalBackdrop}>
          <LinearGradient colors={['#0d3269', '#071d45', '#051432']} style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>M’entraîner</Text>
              <TouchableOpacity onPress={() => setShowTrainModal(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={20} color={Colors.ivory} />
              </TouchableOpacity>
            </View>

            <Text style={styles.fieldLabel}>Exercice</Text>
            <TouchableOpacity
              style={styles.selectBox}
              onPress={() =>
                setTrainMode((m) =>
                  m === 'Alterner les exercices' ? 'Texte à trous / Récitation' : 'Alterner les exercices'
                )
              }
            >
              <Text style={styles.selectText}>{trainMode}</Text>
              <Ionicons name="chevron-down" size={18} color={Colors.ivory80} />
            </TouchableOpacity>

            <Text style={styles.fieldLabel}>Passages</Text>
            <TouchableOpacity
              style={styles.selectBox}
              onPress={() =>
                setTrainScope((s) =>
                  s === 'Tous les passages' ? 'À renforcer uniquement' : 'Tous les passages'
                )
              }
            >
              <Text style={styles.selectText}>{trainScope}</Text>
              <Ionicons name="chevron-down" size={18} color={Colors.ivory80} />
            </TouchableOpacity>

            <Text style={styles.sessionMeta}>Séance sans note · 5 passage(s)</Text>

            <TouchableOpacity
              style={styles.customBox}
              onPress={() => {
                setShowTrainModal(false);
                onOpenPractice(undefined, 5);
              }}
            >
              <Ionicons name="play" size={13} color={Colors.ivory80} style={{ marginRight: 8 }} />
              <Text style={styles.selectText}>Personnaliser la séance</Text>
            </TouchableOpacity>

            <GoldButton
              title="Commencer l’entraînement"
              onPress={() => {
                setShowTrainModal(false);
                onOpenPractice(undefined, 5);
              }}
              style={{ marginTop: 18 }}
            />
          </LinearGradient>
        </View>
      </Modal>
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
  heroWrap: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  heroBg: {
    width: '100%',
  },
  heroInner: {
    paddingHorizontal: 18,
    paddingVertical: 20,
  },
  heroTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontStyle: 'italic',
    fontSize: 27,
    fontWeight: '700',
  },
  heroSub: {
    color: Colors.ivory80,
    fontSize: 14,
    marginTop: 6,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(6, 25, 58, 0.85)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.42)',
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  searchInput: {
    flex: 1,
    color: Colors.ivory,
    fontSize: 14.5,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  colCard: {
    flex: 1,
    padding: 14,
    gap: 8,
  },
  squareIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(12, 46, 94, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(111, 173, 217, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  colTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 16.5,
    fontWeight: '700',
  },
  colDesc: {
    color: Colors.ivory60,
    fontSize: 12.5,
    lineHeight: 18,
  },
  outlineGoldPill: {
    alignSelf: 'flex-start',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.gold400,
    backgroundColor: 'rgba(5, 22, 52, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  outlineGoldText: {
    color: Colors.ivory,
    fontSize: 11.5,
    fontWeight: '700',
  },
  playPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 22,
    backgroundColor: 'rgba(15, 45, 92, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 2,
  },
  playPillText: {
    color: Colors.ivory,
    fontSize: 12.5,
    fontWeight: '700',
    lineHeight: 15,
  },
  parcourirBtn: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(15, 45, 92, 0.85)',
    borderRadius: Radii.pill,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  parcourirText: {
    color: Colors.ivory,
    fontSize: 12.5,
    fontWeight: '700',
  },
  engCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  engTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 17,
    fontWeight: '700',
  },
  engSub: {
    color: Colors.ivory60,
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 4,
  },
  createBtn: {
    backgroundColor: 'rgba(14, 48, 96, 0.9)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  createBtnText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 14,
  },
  verseItem: {
    backgroundColor: 'rgba(5, 21, 50, 0.72)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  verseRef: { color: Colors.gold200, fontWeight: '800', fontSize: 14 },
  verseTheme: { color: Colors.ivory60, fontSize: 11.5 },
  verseText: { color: Colors.ivory80, fontSize: 13, marginTop: 4, lineHeight: 18 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3, 11, 28, 0.78)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: Radii.xl,
    borderTopRightRadius: Radii.xl,
    borderTopWidth: 1.5,
    borderColor: 'rgba(112, 188, 255, 0.45)',
    padding: Spacing.lg,
    paddingBottom: 28,
  },
  modalHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(246, 242, 230, 0.3)',
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  modalTitle: {
    color: Colors.ivory,
    fontFamily: Fonts.serif,
    fontSize: 22,
    fontWeight: '700',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(8, 35, 76, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: {
    color: Colors.ivory80,
    fontSize: 14,
    marginBottom: 8,
    marginTop: 6,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(6, 26, 62, 0.9)',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#4c8dff',
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 10,
  },
  selectText: {
    color: Colors.ivory,
    fontSize: 14.5,
  },
  sessionMeta: {
    color: Colors.ivory80,
    fontSize: 14,
    marginTop: 6,
    marginBottom: 10,
  },
  customBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 30, 68, 0.85)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
});
