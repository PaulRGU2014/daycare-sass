export const themes = [
  { value: "honey", title: "Honey", background: "#fbe8b8", edge: "#ebcc8f", accent: "#f4a300", surface: "#faeccb", text: "#573d08" },
  { value: "ocean", title: "Ocean", background: "#e5f4fa", edge: "#b9dbe8", accent: "#166580", surface: "#edf8fc", text: "#173d4d" },
  { value: "forest", title: "Forest", background: "#e9f2df", edge: "#c5d9b7", accent: "#3d6939", surface: "#f1f8eb", text: "#253e26" },
  { value: "lavender", title: "Lavender", background: "#f2edf9", edge: "#d9cbe9", accent: "#67478c", surface: "#f8f3fc", text: "#3f3054" },
  { value: "rose", title: "Rose", background: "#fbecee", edge: "#eecdd2", accent: "#9b4657", surface: "#fff4f5", text: "#5b3038" },
  { value: "sunshine", title: "Sunshine", background: "#fff7d9", edge: "#f2df9e", accent: "#8a6100", surface: "#fffbea", text: "#51410f" },
  { value: "mint", title: "Mint", background: "#e5f5ee", edge: "#bce0d0", accent: "#28725c", surface: "#f1fbf6", text: "#23483b" },
  { value: "peach", title: "Peach", background: "#fff0e4", edge: "#efcfb8", accent: "#a14f2d", surface: "#fff7f0", text: "#593a2b" },
  { value: "sky", title: "Sky", background: "#edf3ff", edge: "#cbdaf2", accent: "#385f9b", surface: "#f5f8ff", text: "#2b3e5b" },
  { value: "sand", title: "Sand", background: "#f5f0e7", edge: "#dfd3bf", accent: "#775c39", surface: "#fbf8f2", text: "#463b2d" },
] as const;

export function resolveTheme(value: unknown) {
  return themes.find((theme) => theme.value === value) ?? themes[0];
}
