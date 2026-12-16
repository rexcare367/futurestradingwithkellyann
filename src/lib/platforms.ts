/** Platform logos in public/images/platforms. `full` logos bring their own background. */
export const PLATFORM_LOGOS: Record<string, { file: string; full?: boolean }> = {
  "E8 Terminal": { file: "e8.webp", full: true },
  NinjaTrader: { file: "ninjatrader.webp" },
  Tradovate: { file: "tradovate.webp" },
  TradingView: { file: "tradingview.webp", full: true },
  Rithmic: { file: "rithmic.webp" },
  Quantower: { file: "quantower.webp", full: true },
  ATAS: { file: "atas.webp" },
  Volumetrica: { file: "volumetrica.webp" },
  DeepCharts: { file: "deepcharts.webp" },
  "Sierra Chart": { file: "sierra-chart.webp" },
  MotiveWave: { file: "motivewave.webp" },
  Tradesea: { file: "tradesea.webp" },
}

/** Letters on the tile of a platform without a logo file. */
export const PLATFORM_LETTERS: Record<string, string> = {
  DEX: "DEX",
  Blackarrow: "BA",
  EdgeProX: "EPX",
  Onyx: "ON",
  Finamark: "FM",
  "Breakout Terminal": "BT",
  "DX Feed": "DXF",
}
