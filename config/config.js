
window.ORADO_CONFIG = {
  STORAGE_KEY: "orado_2026_lms_state_v1",
  EDITION: "ORADO 2026 Revisi",
  AUDIENCE: "Semua Pemain Domino",
  TARGET_SET_POINTS: 101,
  TURN_LIMIT_SECONDS: 30,
  PASS_SCORE_THRESHOLD: 80,

  ASSETS: {
    logo: "./assets/logo-orado.png",
    signature: "./assets/ttd-ketua.png"
  },

  SUPABASE: {
    ENABLED: true,
    URL: "https://qxurflsadbtcclocjcjm.supabase.co/rest/v1/",
    PUBLISHABLE_KEY: "sb_publishable_k9Kb9MewAQO7yR_b-djbuQ_gKpbzW1b",
    TABLES: {
      progress: "player_progress",
      rounds: "match_rounds"
    }
  },

  CALCULATOR_POLICY: {
    double: "Resmi ORADO 2026 (Tim Merah vs Tim Biru)",
    single: "Latihan / Simulasi Internal (Biru A, Biru B, Merah A, Merah B)"
  }
};