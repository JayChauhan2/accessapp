import { FontAwesome } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import React from 'react';
import { StatusBar, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle={"light-content"}/>
      <View style={{marginTop: 0}}>
        <TouchableOpacity>
          <FontAwesome name="microphone" size={50} color="white" />
        </TouchableOpacity>
      </View>
      <Tabs>
        <Tabs.Screen name="Something" />
        <Tabs.Screen name="j" />
        <Tabs.Screen name="indnex" />
        <Tabs.Screen name="n" />
        <Tabs.Screen name="inddex" />
        <Tabs.Screen name="indddex" />
      </Tabs>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0a0a0a"
  }
})