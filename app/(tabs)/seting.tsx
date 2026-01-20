import { StyleSheet, Switch, Text, View } from 'react-native'
import React, { useState } from 'react'

const Seting = () => {
  const [notifications, setNotifications] = useState(true)
  const [downloads, setDownloads] = useState(false)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Customize your experience</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.rowTitle}>Notifications</Text>
            <Text style={styles.rowDesc}>Reading reminders and updates</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>
        <View style={styles.row}>
          <View>
            <Text style={styles.rowTitle}>Offline downloads</Text>
            <Text style={styles.rowDesc}>Save books for later</Text>
          </View>
          <Switch value={downloads} onValueChange={setDownloads} />
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.linkRow}>
          <Text style={styles.rowTitle}>Account</Text>
          <Text style={styles.linkHint}>Edit</Text>
        </View>
        <View style={styles.linkRow}>
          <Text style={styles.rowTitle}>Language</Text>
          <Text style={styles.linkHint}>English</Text>
        </View>
        <View style={styles.linkRow}>
          <Text style={styles.rowTitle}>Help & Support</Text>
          <Text style={styles.linkHint}>FAQ</Text>
        </View>
      </View>
    </View>
  )
}

export default Seting

const styles = StyleSheet.create({
  container: {
    padding: 20,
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
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  rowDesc: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  linkHint: {
    fontSize: 12,
    color: '#2563eb',
    fontWeight: '600',
  },
})
