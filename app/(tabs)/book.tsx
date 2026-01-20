import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'

const books = [
  { id: '1', title: 'Atomic Habits', author: 'James Clear' },
  { id: '2', title: 'Deep Work', author: 'Cal Newport' },
  { id: '3', title: 'The Alchemist', author: 'Paulo Coelho' },
]

const categories = ['Popular', 'New', 'Business', 'Design', 'Tech']

const Book = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Books</Text>
          <Text style={styles.subtitle}>Find your next read</Text>
        </View>
        <Image
          source={require('../../assets/images/Study.png')}
          style={styles.headerImage}
        />
      </View>

      <View style={styles.searchWrap}>
        <TextInput placeholder="Search books or authors" style={styles.searchInput} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((item) => (
            <TouchableOpacity key={item} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending</Text>
        {books.map((bookItem) => (
          <TouchableOpacity key={bookItem.id} style={styles.card}>
            <View style={styles.cardCover}>
              <Text style={styles.cardInitial}>{bookItem.title[0]}</Text>
            </View>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{bookItem.title}</Text>
              <Text style={styles.cardAuthor}>{bookItem.author}</Text>
            </View>
            <Text style={styles.cardTag}>Read</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}

export default Book

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  headerImage: {
    width: 72,
    height: 72,
    resizeMode: 'contain',
  },
  searchWrap: {
    backgroundColor: '#f3f4f6',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 18,
  },
  searchInput: {
    fontSize: 14,
    color: '#111827',
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
  },
  chip: {
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 10,
  },
  chipText: {
    fontSize: 13,
    color: '#374151',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardCover: {
    width: 52,
    height: 68,
    borderRadius: 10,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardInitial: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  cardAuthor: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  cardTag: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },
})
