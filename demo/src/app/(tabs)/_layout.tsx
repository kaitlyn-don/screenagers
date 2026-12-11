import React from 'react';
import { Tabs } from 'expo-router/js-tabs';
import { GlassTabBar } from '@/components/GlassTabBar';
import { colors } from '@/lib/theme';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <GlassTabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.ink } }}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="lawn" />
      <Tabs.Screen name="groups" />
      <Tabs.Screen name="you" />
    </Tabs>
  );
}
