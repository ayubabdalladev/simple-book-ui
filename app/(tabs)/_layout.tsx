import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons';


const _layout = () => {
  return (
     <Tabs screenOptions={{ headerShown: false }}>

        <Tabs.Screen name="index" options={{
          tabBarIcon: ({ color, size }) => (    
            <Ionicons name="book" size={size} color={color} />
          ),
        }} />

        <Tabs.Screen name="book" options={{
          tabBarLabel: 'Book',
          tabBarIcon: ({ color, size }) => (    
            <Ionicons name="book" size={size} color={color} />
          ),
        }} />
        <Tabs.Screen name="fav" options={{
          tabBarLabel: 'Favorites',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }} />
        <Tabs.Screen name="seting" options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }} />
      </Tabs>
  )
}

export default _layout
