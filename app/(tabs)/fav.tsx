import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const favorites = [
  { id: '1', title: 'Sapiens', author: 'Yuval Noah Harari', rating: '4.8' },
  { id: '2', title: 'Clean Code', author: 'Robert C. Martin', rating: '4.7' },
]

const Fav = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Favorites</Text>
          <Text style={styles.subtitle}>Your saved books</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{favorites.length}</Text>
        </View>
      </View>

      {favorites.map((item) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.cover}>
            <Text style={styles.coverText}>{item.title[0]}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.bookTitle}>{item.title}</Text>
            <Text style={styles.bookAuthor}>{item.author}</Text>
            <View style={styles.ratingRow}>
              <Image
                source={require('../../assets/images/react-logo.png')}
                style={styles.ratingIcon}
              />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.action}>
            <Text style={styles.actionText}>Open</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  )
}

export default Fav

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#111827',
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  row: {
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
  cover: {
    width: 52,
    height: 68,
    borderRadius: 12,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  coverText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  info: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  bookAuthor: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  ratingIcon: {
    width: 14,
    height: 14,
    marginRight: 6,
  },
  ratingText: {
    fontSize: 12,
    color: '#6b7280',
  },
  action: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#e0e7ff',
  },
  actionText: {
    color: '#3730a3',
    fontSize: 12,
    fontWeight: '600',
  },
})
