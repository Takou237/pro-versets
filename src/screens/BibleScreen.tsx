import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CircleIconButton, GoldButton, Panel, Pill } from '../components/UI';
import { BIBLE_BOOKS, BibleBook, TOTAL_BIBLE_CHAPTERS } from '../data/bible';
import { VERSES_CORPUS } from '../data/verses';
import { useApp } from '../store/AppContext';

const logoImg = require('../../assets/images/logo.webp');
const studioBookImg = require('../../assets/images/studio-book.webp');

interface BibleScreenProps {
  onBack: () => void;
  onOpenNotifications?: () => void;
  onOpenEngagement?: () => void;
  onOpenProgression?: () => void;
  onOpenPractice?: () => void;
}

export const BibleScreen: React.FC<BibleScreenProps> = ({
  onBack,
  onOpenNotifications,
  onOpenEngagement,
  onOpenProgression,
  onOpenPractice,
}) => {
  const { state, toggleChapterRead } = useApp();
  const [viewMode, setViewMode] = useState<'hub' | 'books'>('hub');
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null);
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [search, setSearch] = useState('');
  const [testament, setTestament] = useState<'ALL' | 'AT' | 'NT'>('ALL');
  const [speaking, setSpeaking] = useState(false);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BIBLE_BOOKS.filter((b) => {
      const matchT = testament === 'ALL' || b.testament === testament;
      const matchQ = !q || b.name.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
      return matchT && matchQ;
    });
  }, [search, testament]);

  const readPct = Math.round((state.readChapters.length / TOTAL_BIBLE_CHAPTERS) * 100);
  const booksStarted = useMemo(() => {
    const set = new Set(state.readChapters.map((k) => k.split(':')[0]));
    return set.size;
  }, [state.readChapters]);

  const chapterKey = selectedBook ? `${selectedBook.id}-${selectedChapter}` : '';
  const isChapterRead = selectedBook ? state.readChapters.includes(chapterKey) : false;

  const chapterVerses = useMemo(() => {
    if (!selectedBook) return [];
    return VERSES_CORPUS.filter((v) => v.book === selectedBook.name);
  }, [selectedBook]);

  const handleListenChapter = () => {
    if (!selectedBook) return;
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    const textToRead =
      chapterVerses.length > 0
        ? chapterVerses.map((v) => `${v.reference}. ${v.text}`).join(' ')
        : `${selectedBook.name}, chapitre ${selectedChapter}. Méditez la Parole avec attention et prière.`;
    setSpeaking(true);
    Speech.speak(textToRead, {
      language: 'fr-FR',
      rate: 0.95,
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  if (selectedBook) {
    return (
      <View style={styles.root}>
        <View style={styles.readerHeader}>
          <CircleIconButton
            icon="arrow-back"
            onPress={() => {
              Speech.stop();
              setSpeaking(false);
              setSelectedBook(null);
            }}
            size={38}
          />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.readerTitle}>{selectedBook.name}</Text>
            <Text style={styles.readerSub}>
              Chapitre {selectedChapter} / {selectedBook.chapters} · Louis Segond 1910
            </Text>
          </View>
          <CircleIconButton
            icon={speaking ? 'volume-mute' : 'volume-high-outline'}
            onPress={handleListenChapter}
            size={38}
          />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => {
              const key = `${selectedBook.id}-${ch}`;
              const read = state.readChapters.includes(key);
              const active = ch === selectedChapter;
              return (
                <TouchableOpacity
                  key={ch}
                  onPress={() => setSelectedChapter(ch)}
                  style={[styles.chPill, active && styles.chPillActive, read && styles.chPillRead]}
                >
                  <Text style={[styles.chText, active && { color: Colors.gold200 }]}>{ch}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Panel style={{ gap: 12 }}>
            {chapterVerses.length > 0 ? (
              chapterVerses.map((v, idx) => (
                <Text key={v.id} style={styles.verseBody}>
                  <Text style={styles.verseNum}>{idx + 1} </Text>
                  {v.text}
                </Text>
              ))
            ) : (
              <Text style={styles.verseBody}>
                <Text style={styles.verseNum}>1 </Text>
                Lecture de {selectedBook.name} chapitre {selectedChapter} (Louis Segond 1910). Prenez un moment pour méditer ce passage.
              </Text>
            )}
          </Panel>

          <GoldButton
            title={isChapterRead ? 'Chapitre lu ✓' : 'Marquer ce chapitre comme lu'}
            onPress={() => toggleChapterRead(chapterKey)}
          />
        </ScrollView>
      </View>
    );
  }

  if (viewMode === 'books') {
    return (
      <View style={styles.root}>
        <View style={styles.readerHeader}>
          <CircleIconButton icon="arrow-back" onPress={() => setViewMode('hub')} size={38} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.readerTitle}>Livres de la Bible</Text>
            <Text style={styles.readerSub}>66 livres · 1189 chapitres</Text>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={18} color={Colors.ivory60} style={{ marginRight: 10 }} />
            <TextInput
              style={styles.searchInput}
              value={search}
              onChangeText={setSearch}
              placeholder="Rechercher un livre..."
              placeholderTextColor={Colors.ivory60}
            />
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pill label="Tous (66)" active={testament === 'ALL'} onPress={() => setTestament('ALL')} />
            <Pill label="Ancien T. (39)" active={testament === 'AT'} onPress={() => setTestament('AT')} />
            <Pill label="Nouveau T. (27)" active={testament === 'NT'} onPress={() => setTestament('NT')} />
          </View>
          <View style={styles.booksGrid}>
            {filteredBooks.map((book) => (
              <TouchableOpacity
                key={book.name}
                style={styles.bookTile}
                onPress={() => {
                  setSelectedBook(book);
                  setSelectedChapter(1);
                }}
              >
                <Text style={styles.bookAbbr}>{book.id.toUpperCase()}</Text>
                <Text style={styles.bookName} numberOfLines={1}>{book.name}</Text>
                <Text style={styles.bookCh}>{book.chapters} ch.</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    );
  }

  // Vue Hub Bible exacte (capture 09_bible.png)
  return (
    <View style={styles.root}>
      {/* Top bar centrée avec logo médaillon */}
      <View style={styles.hubTopBar}>
        <CircleIconButton icon="arrow-back" onPress={onBack} size={38} />
        <View style={styles.medallion}>
          <Image source={logoImg} style={styles.medallionLogo} resizeMode="contain" />
        </View>
        <CircleIconButton
          icon="notifications-outline"
          onPress={onOpenNotifications || onBack}
          size={38}
        />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.hubTitle}>Bible</Text>
        <Text style={styles.hubSub}>Lecture · Suivi · Méditation · Mémorisation</Text>

        {/* Barre de recherche */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={Colors.ivory60} style={{ marginRight: 10 }} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={() => setViewMode('books')}
            placeholder="Rechercher un passage, un mot, un thème..."
            placeholderTextColor={Colors.ivory60}
          />
          <Ionicons name="mic-outline" size={18} color={Colors.ivory60} />
        </View>

        {/* Carte Commencer ma lecture */}
        <View style={styles.heroCardWrap}>
          <ImageBackground source={studioBookImg} style={styles.heroBg} imageStyle={{ opacity: 0.78 }}>
            <LinearGradient
              colors={['rgba(8, 34, 78, 0.94)', 'rgba(8, 34, 78, 0.72)', 'rgba(8, 34, 78, 0.25)']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.heroInner}
            >
              <Text style={styles.heroEyebrow}>Commencer ma lecture</Text>
              <Text style={styles.heroVersion}>Louis Segond 1910</Text>
              <GoldButton
                title="Ouvrir la Bible"
                icon="play-outline"
                onPress={() => setViewMode('books')}
                style={{ marginTop: 14 }}
              />
            </LinearGradient>
          </ImageBackground>
        </View>

        {/* 4 tuiles rapides */}
        <View style={styles.quickGrid}>
          <TouchableOpacity style={styles.quickTile} onPress={() => setViewMode('books')}>
            <Ionicons name="book-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Lire un{'\n'}passage</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickTile}
            onPress={onOpenEngagement || (() => setViewMode('books'))}
          >
            <Ionicons name="disc-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Prendre un{'\n'}engagement</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickTile}
            onPress={onOpenPractice || (() => setViewMode('books'))}
          >
            <Ionicons name="bookmark-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Mes{'\n'}passages</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickTile} onPress={() => setSelectedBook(BIBLE_BOOKS[18])}>
            <Ionicons name="pencil-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Méditation</Text>
          </TouchableOpacity>
        </View>

        {/* Mon avancement global */}
        <Panel style={{ gap: 14 }}>
          <Text style={styles.cardTitle}>Mon avancement global</Text>
          <View style={styles.statsRow}>
            <View style={styles.pctRing}>
              <Text style={styles.pctText}>{readPct} %</Text>
            </View>
            <View style={styles.statCol}>
              <Ionicons name="stats-chart" size={16} color={Colors.gold300} />
              <Text style={styles.statVal}>{state.readChapters.length} / 1189</Text>
              <Text style={styles.statLbl}>Chapitres lus</Text>
            </View>
            <View style={styles.statVDivider} />
            <View style={styles.statCol}>
              <Ionicons name="book-outline" size={16} color={Colors.gold300} />
              <Text style={styles.statVal}>{booksStarted} / 66</Text>
              <Text style={styles.statLbl}>Livres lus</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.darkPillBtn}
            onPress={onOpenProgression || onBack}
            activeOpacity={0.82}
          >
            <Ionicons name="stats-chart" size={15} color={Colors.gold300} style={{ marginRight: 8 }} />
            <Text style={styles.darkPillText}>Voir ma progression</Text>
          </TouchableOpacity>
        </Panel>

        {/* Mes engagements */}
        <Panel style={{ gap: 12 }}>
          <Text style={styles.cardTitle}>Mes engagements</Text>
          <TouchableOpacity
            style={styles.darkPillBtn}
            onPress={onOpenEngagement || onBack}
            activeOpacity={0.82}
          >
            <Ionicons name="disc-outline" size={16} color={Colors.gold300} style={{ marginRight: 8 }} />
            <Text style={styles.darkPillText}>Voir mes engagements</Text>
          </TouchableOpacity>
        </Panel>

        {/* 4 tuiles bas */}
        <View style={styles.quickGrid}>
          <TouchableOpacity style={styles.quickTile} onPress={() => setViewMode('books')}>
            <Ionicons name="book-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Livres de la{'\n'}Bible</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickTile} onPress={onOpenProgression || onBack}>
            <Ionicons name="stats-chart" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Suivi et{'\n'}statistiques</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickTile} onPress={onOpenPractice || onBack}>
            <Ionicons name="disc-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Passages à{'\n'}mémoriser</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickTile} onPress={onOpenNotifications || onBack}>
            <Ionicons name="notifications-outline" size={20} color={Colors.gold300} />
            <Text style={styles.quickLabel}>Plans et{'\n'}rappels</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 },
  hubTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingTop: 8,
    paddingBottom: 4,
  },
  medallion: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(13, 52, 98, 0.9)',
    borderWidth: 1.5,
    borderColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medallionLogo: {
    width: 60,
    height: 44,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 28,
    gap: 12,
  },
  hubTitle: {
    color: Colors.ivory,
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  hubSub: {
    color: Colors.ivory80,
    fontSize: 12.5,
    textAlign: 'center',
    marginTop: -6,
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
    fontSize: 14,
  },
  heroCardWrap: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  heroBg: { width: '100%' },
  heroInner: {
    padding: 18,
  },
  heroEyebrow: {
    color: Colors.gold300,
    fontSize: 15,
    fontWeight: '700',
  },
  heroVersion: {
    color: Colors.ivory,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 4,
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  quickTile: {
    flex: 1,
    backgroundColor: 'rgba(9, 34, 74, 0.88)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    gap: 6,
  },
  quickLabel: {
    color: Colors.ivory,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 14,
  },
  cardTitle: {
    color: Colors.ivory,
    fontSize: 17,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pctRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: 'rgba(95, 160, 235, 0.45)',
    backgroundColor: 'rgba(5, 20, 48, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pctText: {
    color: Colors.ivory,
    fontWeight: '800',
    fontSize: 14,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  statVDivider: {
    width: 1,
    height: 38,
    backgroundColor: 'rgba(120, 189, 243, 0.25)',
  },
  statVal: {
    color: Colors.ivory,
    fontSize: 16,
    fontWeight: '800',
  },
  statLbl: {
    color: Colors.ivory60,
    fontSize: 11.5,
  },
  darkPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(6, 24, 56, 0.9)',
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 12,
  },
  darkPillText: {
    color: Colors.ivory,
    fontWeight: '700',
    fontSize: 14,
  },
  readerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
  },
  readerTitle: { color: Colors.ivory, fontSize: 19, fontWeight: '800' },
  readerSub: { color: Colors.ivory60, fontSize: 12.5 },
  chPill: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(8, 30, 68, 0.85)',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chPillActive: { borderColor: Colors.gold400, backgroundColor: 'rgba(208, 164, 89, 0.2)' },
  chPillRead: { borderColor: Colors.success },
  chText: { color: Colors.ivory, fontWeight: '700' },
  verseBody: { color: Colors.ivory, fontSize: 15, lineHeight: 24 },
  verseNum: { color: Colors.gold300, fontWeight: '800' },
  booksGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  bookTile: {
    width: '48%',
    backgroundColor: 'rgba(9, 34, 74, 0.88)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 12,
  },
  bookAbbr: { color: Colors.gold300, fontSize: 11, fontWeight: '800' },
  bookName: { color: Colors.ivory, fontSize: 14, fontWeight: '700', marginTop: 2 },
  bookCh: { color: Colors.ivory60, fontSize: 11.5, marginTop: 4 },
});
