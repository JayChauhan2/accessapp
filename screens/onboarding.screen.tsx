import { Redirect } from 'expo-router'
import React from 'react'
import { View } from 'react-native'

export default function OnBoardingScreen() {
  return (
    <View>
      <Redirect href="/(routes)/onboarding/home" />
    </View>
  )
}