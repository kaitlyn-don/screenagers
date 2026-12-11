import React from 'react';
import { Pressable, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Sheet } from '@/components/Sheet';
import { Plant } from '@/components/Plant';
import { Progress } from '@/components/Progress';
import { Body, Button, Display, Micro } from '@/components/ui';
import { SPECIES, STAGE_NAMES, SpeciesId, stageOf } from '@/lib/plants';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

// Tap a garden spot: plant a seed, or check on what's growing.
export default function PlotSheet() {
  const { i } = useLocalSearchParams<{ i: string }>();
  const index = Number(i ?? 0);
  const { plots, seeds, plant } = useSession();
  const p = plots[index];

  if (p) {
    const sp = SPECIES[p.species];
    const stage = stageOf(p.progress, sp.hours);
    const done = stage === 3;
    return (
      <Sheet>
        <View style={{ alignItems: 'center', gap: 6 }}>
          <Plant species={p.species} stage={stage} size={150} />
          <Micro color={colors.lime}>{STAGE_NAMES[stage]}</Micro>
          <Display size={34}>{sp.name}</Display>
        </View>
        <View style={{ gap: 8 }}>
          <Progress value={p.progress / sp.hours} height={8} />
          <Body center size={13}>
            {done ? 'Fully bloomed ✨ It stays in your yard forever.' : `${p.progress.toFixed(1)} of ${sp.hours}h outside · ${(sp.hours - p.progress).toFixed(1)}h to go`}
          </Body>
        </View>
        {!done && (
          <Body center size={12} color={colors.textFaint}>
            It only grows while you're touching grass. Skip a few days and it gets sleepy.
          </Body>
        )}
        <Button label="Nice" onPress={() => router.back()} />
      </Sheet>
    );
  }

  const bag = (Object.keys(seeds) as SpeciesId[]).filter((k) => (seeds[k] ?? 0) > 0);
  return (
    <Sheet>
      <Micro color={colors.lime}>Empty spot</Micro>
      <Display size={32}>
        Plant a <Display size={32} italic color={colors.lime}>seed</Display>
      </Display>
      {bag.length === 0 ? (
        <Body>Your seed bag is empty. Grab one from the shop.</Body>
      ) : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {bag.map((id) => (
            <Pressable
              key={id}
              onPress={() => {
                plant(index, id);
                router.back();
              }}
              style={{ width: '30%', flexGrow: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 20, backgroundColor: 'rgba(241,240,228,0.06)', borderWidth: 1, borderColor: colors.hairline }}
            >
              <Plant species={id} stage={3} size={70} />
              <Body size={13} color={colors.text} weight="semi">{SPECIES[id].name}</Body>
              <Micro size={9}>×{seeds[id]} seeds · {SPECIES[id].hours}h to bloom</Micro>
            </Pressable>
          ))}
        </View>
      )}
      <Button kind="glass" label="Go to seed shop" onPress={() => router.replace('/shop')} />
    </Sheet>
  );
}
