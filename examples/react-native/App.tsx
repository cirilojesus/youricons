import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StatusBar, StyleSheet, Text, TextInput, View, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Un solo componente para todos los iconos:
import { YIcon } from 'youricons/react-native';
import { names } from 'youricons/all';

type Weight = 'thin' | 'light' | 'regular' | 'bold' | 'heavy';
type Variant = 'outline' | 'solid' | 'duotone' | 'pixel' | 'sketch' | 'ink' | 'bubble' | 'shadow' | '3d' | 'neon' | 'gradient';
type Corners = 'sharp' | 'round' | 'soft' | 'rounder';

const COLORS = ['#4f46e5', '#e11d48', '#059669', '#d97706', '#0ea5e9'];
const WEIGHTS: [Weight, string][] = [['thin', 'XS'], ['light', 'S'], ['regular', 'M'], ['bold', 'L'], ['heavy', 'XL']];
const VARIANTS: [Variant, string][] = [['outline', 'Outline'], ['solid', 'Solid'], ['duotone', 'Duo'], ['pixel', 'Pixel'], ['sketch', 'Sketch'], ['ink', 'Ink'], ['bubble', 'Bubble'], ['shadow', 'Shadow'], ['3d', '3D'], ['neon', 'Neón'], ['gradient', 'Degradado']];
const CORNERS: [Corners, string][] = [['sharp', 'Afilado'], ['round', 'Normal'], ['soft', 'Suave'], ['rounder', 'Redondo']];

export default function App() {
  const dark = useColorScheme() === 'dark';
  const t = dark ? theme.dark : theme.light;
  const [mode, setMode] = useState<'svg' | 'font'>('svg');
  const [q, setQ] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const [weight, setWeight] = useState<Weight>('regular');
  const [variant, setVariant] = useState<Variant>('outline');
  const [corners, setCorners] = useState<Corners>('round');
  const list = useMemo(() => names.filter((n) => n.includes(q.trim().toLowerCase())), [q]);
  const look = { variant, weight, corners };

  const Seg = <T extends string>({ items, value, onChange }: { items: [T, string][]; value: T; onChange: (v: T) => void }) => (
    <View style={[s.seg, { backgroundColor: t.card }]}>
      {items.map(([k, label]) => (
        <Pressable key={k || 'all'} onPress={() => onChange(k)} style={[s.segBtn, value === k && { backgroundColor: color }]}>
          <Text style={{ color: value === k ? '#fff' : t.muted, fontWeight: '600', fontSize: 13 }}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={[s.root, { backgroundColor: t.bg }]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      <Text style={[s.title, { color: t.text }]}>youricons · React Native</Text>

      <View style={[s.card, { backgroundColor: t.card }]}>
        <Text style={[s.label, { color: t.muted }]}>{'<YIcon name="..." />'} · SVG</Text>
        <View style={s.row}>
          {(['home', 'search', 'settings', 'heart', 'star', 'rocket'] as const).map((n) => (
            <YIcon key={n} name={n} size={32} color={t.text} {...look} />
          ))}
        </View>
        <Text style={[s.label, { color: t.muted }]}>mode="font" (misma fuente que la web)</Text>
        <View style={s.row}>
          {(['home', 'search', 'settings', 'heart', 'star', 'rocket'] as const).map((n) => (
            <YIcon key={n} name={n} size={32} color={color} variant={variant} weight={weight} mode="font" />
          ))}
        </View>
        <Text style={[s.label, { color: t.muted }]}>Mis proyectos</Text>
        <View style={s.row}>
          <YIcon name="gudwy" size={32} color="#3381F5" />
          <YIcon name="godex" size={32} color="#7c5cff" />
          <YIcon name="requezaft" size={32} color="#1FAA63" />
          <YIcon name="easynat" size={32} color="#e84393" />
          <YIcon name="epc-tracker" size={32} color="#1565c0" />
          <YIcon name="logosquest" size={32} color="#b8923a" />
        </View>
      </View>

      <View style={s.controls}>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder={`Buscar en ${names.length} iconos…`}
          placeholderTextColor={t.muted}
          style={[s.search, { backgroundColor: t.card, color: t.text }]}
        />
        <Seg items={[['svg', 'SVG'], ['font', 'Fuente']]} value={mode} onChange={setMode} />
      </View>
      <View style={s.filters}>
        <Seg items={VARIANTS} value={variant} onChange={setVariant} />
        <Seg items={WEIGHTS} value={weight} onChange={setWeight} />
        <Seg items={CORNERS} value={corners} onChange={setCorners} />
        {COLORS.map((c) => (
          <Pressable key={c} onPress={() => setColor(c)} style={[s.swatch, { backgroundColor: c }, c === color && s.swatchOn]} />
        ))}
      </View>

      <FlatList
        data={list}
        keyExtractor={(n) => n}
        numColumns={4}
        contentContainerStyle={s.grid}
        renderItem={({ item }) => (
          <View style={[s.cell, { backgroundColor: t.card }]}>
            <YIcon name={item} size={28} color={color} {...look} mode={mode} />
            <Text numberOfLines={1} style={[s.name, { color: t.muted }]}>{item}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const theme = {
  light: { bg: '#f4f4f6', card: '#ffffff', text: '#16161a', muted: '#6b6b76' },
  dark: { bg: '#0f0f12', card: '#1b1b20', text: '#ececf1', muted: '#9a9aa6' },
};

const s = StyleSheet.create({
  root: { flex: 1 },
  title: { fontSize: 20, fontWeight: '700', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  card: { marginHorizontal: 16, borderRadius: 14, padding: 14, gap: 8 },
  label: { fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  controls: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginTop: 12 },
  search: { flex: 1, borderRadius: 10, paddingHorizontal: 12, height: 42 },
  seg: { flexDirection: 'row', flexWrap: 'wrap', borderRadius: 10, padding: 3, maxWidth: '100%' },
  segBtn: { paddingHorizontal: 10, height: 34, justifyContent: 'center', borderRadius: 8 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, marginTop: 10, alignItems: 'center' },
  swatch: { width: 26, height: 26, borderRadius: 13 },
  swatchOn: { borderWidth: 3, borderColor: '#ffffff', elevation: 3 },
  grid: { padding: 12 },
  cell: { flex: 1, margin: 4, borderRadius: 12, alignItems: 'center', paddingVertical: 14, gap: 6 },
  name: { fontSize: 10, paddingHorizontal: 4 },
});
