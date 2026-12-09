import React, { useMemo, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Speech from 'expo-speech';
import { Ionicons } from '@expo/vector-icons';
import { BIBLE_BOOKS, BibleBook, TOTAL_BIBLE_CHAPTERS, getChapterContent } from '../data/bible';
import { useApp } from '../store/AppContext';
import { Colors, Radii, Spacing } from '../theme/tokens';
import { CobaltCard, GoldButton, OutlineButton } from '../components/UI';

export const BibleScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { state, toggleChapterRead } = useApp();
  const [query, setQuery] = useState('');
  const [testament, setTestament] = useState<'ALL' | 'AT' | 'NT'>('ALL');
  const [selectedBook, setSelectedBook] = useState<BibleBook | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number>(1);
  const [speaking, setSpeaking] = useState(false);

  const filteredBooks = useMemo(() => {
    return BIBLE_BOOKS.filter((b) => {
      if (testament !== 'ALL' && b.testament !== testament) return false;
      if (query.trim() && !b.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [testament, query]);

  const booksStartedCount = useMemo(() => {
    const ids = new Set(state.readChapters.map((c) => c.split('-')[0]));
    return ids.size;
  }, [state.readChapters]);

  const pct = Math.round((state.readChapters.length / TOTAL_BIBLE_CHAPTERS) * 100);

  if (selectedBook) {
    const chapterKey = `${selectedBook.id}-${selectedChapter}`;
    const isRead = state.readChapters.includes(chapterKey);
    const lines = getChapterContent(selectedBook.id, selectedChapter);

    const handleSpeak = () => {
      if (speaking) {
        Speech.stop();
        setSpeaking(false);
        return;
      }
      setSpeaking(true);
      Speech.speak(lines.join(' '), {
        language: 'fr-FR',
        onDone: () => setSpeaking(false),
        onStopped: () => setSpeaking(false),
        onError: () => setSpeaking(false),
      });
    };

    return (
      <View style={styles.screen}>
        <View style={styles.subHeader}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              Speech.stop();
              setSpeaking(false);
              setSelectedBook(null);
            }}
          >
            <Ionicons name="arrow-back" size={20} color={Colors.ivory} />
            <Text style={styles.backText}>Livres</Text>
          </TouchableOpacity>
          <Text style={styles.subHeaderTitle}>
            {selectedBook.name} {selectedChapter}
          </Text>
          <TouchableOpacity onPress={handleSpeak} style={styles.iconBtn}>
            <Ionicons
              name={speaking ? 'volume-mute-outline' : 'volume-high-outline'}
              size={20}
              color={Colors.brandGold}
            />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.eyebrow}>CHAPITRES ({selectedBook.chapters})</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingVertical: 6 }}
          >
            {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((ch) => {
              const active = ch === selectedChapter;
              const chRead = state.readChapters.includes(`${selectedBook.id}-${ch}`);
              return (
                <TouchableOpacity
                  key={ch}
                  onPress={() => {
                    Speech.stop();
                    setSpeaking(false);
                    setSelectedChapter(ch);
                  }}
                  style={[
                    styles.chapPill,
                    active && styles.chapPillActive,
                    chRead && !active && { borderColor: Colors.success },
                  ]}
                >
                  <Text style={[styles.chapText, active && { color: Colors.goldInk }]}>{ch}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <CobaltCard style={{ gap: 12, marginTop: 8 }}>
            <Text style={styles.readerRef}>
              {selectedBook.name} · Chapitre {selectedChapter}
            </Text>
            {lines.map((line, i) => (
              <Text key={i} style={styles.readerLine}>
                {line}
              </Text>
            ))}
            <Text style={styles.versionTag}>Louis Segond 1910</Text>
          </CobaltCard>

          <GoldButton
            title={isRead ? 'Chapitre lu ✓' : 'Marquer ce chapitre comme lu'}
            icon={isRead ? 'checkmark-circle' : 'checkmark-circle-outline'}
            onPress={() => toggleChapterRead(chapterKey)}
            style={{ marginTop: 8 }}
          />
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.subHeader}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="arrow-back" size={20} color={Colors.ivory} />
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>
        <Text style={styles.subHeaderTitle}>Espace Bible</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.h1}>Bible</Text>
        <Text style={styles.subtitle}>Lecture · Suivi · Méditation · Mémorisation</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color={Colors.ivory60} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Rechercher un livre (ex: Genèse, Psaumes...)"
            placeholderTextColor={Colors.ivory40}
            style={styles.searchInput}
          />
        </View>

        <CobaltCard style={{ gap: 8 }}>
          <Text style={styles.eyebrow}>MON AVANCEMENT GLOBAL</Text>
          <View style={styles.statsRow}>
            <Text style={styles.bigPct}>{pct} %</Text>
            <View>
              <Text style={styles.statLine}>
                {state.readChapters.length} / {TOTAL_BIBLE_CHAPTERS} Chapitres lus
              </Text>
              <Text style={styles.statLine}>{booksStartedCount} / 66 Livres commencés</Text>
            </View>
          </View>
        </CobaltCard>

        <View style={styles.filterRow}>
          {[
            { id: 'ALL', label: 'Tous (66)' },
            { id: 'AT', label: 'Ancien Test. (39)' },
            { id: 'NT', label: 'Nouveau Test. (27)' },
          ].map((t) => {
            const active = testament === t.id;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => setTestament(t.id as 'ALL' | 'AT' | 'NT')}
                style={[styles.filterPill, active && styles.filterPillActive]}
              >
                <Text style={[styles.filterText, active && { color: Colors.goldInk }]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ gap: 8 }}>
          {filteredBooks.map((book) => (
            <TouchableOpacity
              key={book.id}
              style={styles.bookRow}
              onPress={() => {
                setSelectedBook(book);
                setSelectedChapter(1);
              }}
            >
              <View>
                <Text style={styles.bookName}>{book.name}</Text>
                <Text style={styles.bookMeta}>
                  {book.testament === 'AT' ? 'Ancien Testament' : 'Nouveau Testament'} ·{' '}
                  {book.chapters} chap.
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={Colors.ivory60} />
            </TouchableOpacity>
          ))}
        </View>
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
  subHeaderTitle: { color: Colors.gold200, fontSize: 16, fontWeight: '700' },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.ivory08,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { padding: Spacing.md, paddingBottom: 36, gap: 12 },
  h1: { color: Colors.ivory, fontSize: 32, fontWeight: '700' },
  subtitle: { color: Colors.ivory60, fontSize: 13 },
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
  searchInput: { flex: 1, color: Colors.ivory, fontSize: 14 },
  eyebrow: { color: Colors.gold300, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  bigPct: { color: Colors.brandGold, fontSize: 32, fontWeight: '800' },
  statLine: { color: Colors.ivory80, fontSize: 13 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    backgroundColor: Colors.navy900,
    alignItems: 'center',
  },
  filterPillActive: { backgroundColor: Colors.gold300, borderColor: Colors.brandGold },
  filterText: { color: Colors.ivory80, fontSize: 11, fontWeight: '700' },
  bookRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.navy900,
    borderRadius: Radii.md,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  bookName: { color: Colors.ivory, fontSize: 15, fontWeight: '700' },
  bookMeta: { color: Colors.ivory60, fontSize: 12, marginTop: 2 },
  chapPill: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.navy900,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapPillActive: { backgroundColor: Colors.brandGold, borderColor: Colors.brandGold },
  chapText: { color: Colors.ivory, fontWeight: '700' },
  readerRef: { color: Colors.brandGold, fontSize: 18, fontWeight: '700' },
  readerLine: {
    color: Colors.ivory,
    fontSize: 16,
    lineHeight: 25,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  versionTag: { color: Colors.ivory60, fontSize: 12, marginTop: 6 },
});
