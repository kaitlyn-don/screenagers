import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Plant } from '@/components/Plant';
import { CoinIcon, CoinPill } from '@/components/Coins';
import { Body, Display, Glass, Micro, Num } from '@/components/ui';
import { PRIZE_ORDER, SHOP_ORDER, SPECIES, SpeciesId } from '@/lib/plants';
import { useSession } from '@/lib/session';
import { colors } from '@/lib/theme';

// Seed shop: spend coins on seeds. Prize seeds are shown locked.
export default function Shop() {
  const { coins, seeds, buy } = useSession();
  const [flash, setFlash] = useState<string | null>(null);
  const onBuy = (id: SpeciesId) => {
    if (buy(id)) {
      setFlash(`${SPECIES[id].name} seed added to your bag 🌱`);
      setTimeout(() => setFlash(null), 1800);
    }
  };
  const bag = (Object.keys(seeds) as SpeciesId[]).filter((k) => (seeds[k] ?? 0) > 0);

  return (
    <Screen back tabbed={false} right={<CoinPill amount={coins} />}>
      <View>
        <Micro color={colors.lime}>Spend coins · grow outside</Micro>
        <Display size={44} style={{ marginTop: 6 }}>
          Seed <Display size={44} italic color={colors.lime}>shop</Display>
        </Display>
        <Body style={{ marginTop: 4 }}>Earn coins by touching grass: 10 per hour, +5 for ending with your tag.</Body>
      </View>

      <Glass style={{ gap: 8 }}>
        <Micro>Your seed bag</Micro>
        <Body color={colors.text}>{bag.length ? bag.map((k) => `${SPECIES[k].name} ×${seeds[k]}`).join(' · ') : 'Empty. Buy a seed below.'}</Body>
      </Glass>

      <View style={styles.grid}>
        {SHOP_ORDER.map((id) => {
          const sp = SPECIES[id];
          const afford = coins >= sp.cost;
          return (
            <Glass key={id} style={styles.card}>
              <Plant species={id} stage={3} size={96} />
              <Display size={20}>{sp.name}</Display>
              <Body size={12} center>{sp.note}</Body>
              <Micro size={10} color={colors.lime}>⏱ {sp.hours}h outside to bloom</Micro>
              <Pressable onPress={() => onBuy(id)} disabled={!afford} style={[styles.buy, !afford && { opacity: 0.4 }]}>
                <CoinIcon size={16} />
                <Num size={15} color={colors.ink}>{sp.cost}</Num>
              </Pressable>
            </Glass>
          );
        })}
      </View>

      <Micro style={{ marginTop: 6 }}>Prize seeds · can't be bought</Micro>
      <View style={styles.grid}>
        {PRIZE_ORDER.map((id) => {
          const sp = SPECIES[id];
          return (
            <Glass key={id} style={[styles.card, { borderColor: 'rgba(243,198,75,0.45)' }]}>
              <View style={{ opacity: 0.85 }}>
                <Plant species={id} stage={3} size={96} />
              </View>
              <Display size={20} center>{sp.name}</Display>
              <Body size={12} center>{sp.note}</Body>
              <View style={[styles.buy, { backgroundColor: 'rgba(243,198,75,0.16)' }]}>
                <Body size={12} weight="semi" color="#F8D66E">🏆 {sp.prize}</Body>
              </View>
            </Glass>
          );
        })}
      </View>

      {flash && (
        <View style={styles.toast}>
          <Body color={colors.ink} weight="semi">{flash}</Body>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  card: { width: '48%', flexGrow: 1, alignItems: 'center', gap: 6, paddingVertical: 16, paddingHorizontal: 12 },
  buy: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4, backgroundColor: colors.lime, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99 },
  toast: { position: 'absolute', top: 0, alignSelf: 'center', backgroundColor: colors.lime, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 99 },
});
