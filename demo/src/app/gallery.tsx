import React from 'react';
import { ScrollView, View } from 'react-native';
import { Plant } from '@/components/Plant';
import { Micro } from '@/components/ui';
import { SPECIES, SpeciesId } from '@/lib/plants';
import { colors } from '@/lib/theme';

// Dev-only gallery: every plant at every stage. Open /gallery in the browser.
export default function Gallery() {
  return (
    <ScrollView style={{ backgroundColor: colors.forest }} contentContainerStyle={{ padding: 16, gap: 10 }}>
      {(Object.keys(SPECIES) as SpeciesId[]).map((id) => (
        <View key={id} style={{ gap: 4 }}>
          <Micro>{SPECIES[id].name}</Micro>
          <View style={{ flexDirection: 'row' }}>
            {([0, 1, 2, 3] as const).map((st) => (
              <Plant key={st} species={id} stage={st} size={100} />
            ))}
            <Plant species={id} stage={3} size={100} mood="sleepy" />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
