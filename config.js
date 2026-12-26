// PROTOTYPE - NOT FOR PRODUCTION
// Question: Apakah bertarung bersama pet yang tumbuh, dengan perlengkapan yang mengubah tampilan dan jurus, terasa seru?
// Date: 2026-12-24
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
const v_ = (value, min, max, step) => ({ value, min, max, step });
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: v_(0.5, 0, 1, 0.05),
  // Paladin (pixels per second, seconds, points)
  hero_speed: v_(78, 40, 180, 2), run_speed: v_(150, 60, 300, 2), walk_stride: v_(1.2, 0.4, 4, 0.05), run_stride: v_(2.75, 0.8, 6, 0.05), hero_hp: v_(110, 40, 300, 5), hp_per_level: v_(6, 0, 40, 1), hp_point: v_(14, 0, 60, 1), level_power: v_(0.05, 0, 0.5, 0.01), level_cap: v_(40, 2, 60, 1), level_kuat: v_(1.075, 1, 1.4, 0.005), ikut_level: v_(0.65, 0, 1, 0.05), longgar_level: v_(2, 0, 20, 1), jauh_level: v_(2, 0, 8, 1), lunak_maks: v_(5, 0, 12, 1), status_points: v_(2, 1, 9, 1),
  dodge_speed: v_(265, 120, 450, 5), dodge_time: v_(0.26, 0.1, 0.6, 0.02), dodge_wait: v_(0.6, 0.1, 2, 0.05),
  // Jump: seconds in the air, height and longest leap in paces, height from which ground blows miss; the blow from the air
  // Light graphics: pixels drawn, side of the shadow map, pictures a second, share of the grass and of the drifting specks
  mutu_piksel: v_(550000, 200000, 1700000, 10000), mutu_bayang: v_(768, 256, 2048, 256), mutu_gambar: v_(30, 20, 60, 5), mutu_rumput: v_(.55, 0, 1, .05), mutu_butir: v_(.5, 0, 1, .05),
  kamera_jauh: v_(1.4, 1.1, 1.8, .05), macet_waktu: v_(0.35, 0.1, 2, 0.05), jalan_cari: v_(2600, 200, 9000, 100), kiru_loncat: v_(3.4, 0, 8, 0.1), monster_loncat: v_(2.6, 0, 8, 0.1),
  lompat_time: v_(0.62, 0.3, 1.4, 0.02), lompat_tinggi: v_(1.45, 0.5, 3, 0.05), lompat_jauh: v_(3.6, 1, 8, 0.1), lompat_aman: v_(0.5, 0, 2, 0.05), udara_power: v_(1.6, 0.2, 6, 0.1), udara_luas: v_(1.9, 0.5, 5, 0.1), udara_cari: v_(3.6, 1, 8, 0.1), udara_limbung: v_(0.5, 0, 3, 0.1),
  guard_max: v_(100, 30, 300, 5), guard_back: v_(26, 5, 100, 1), guard_cut: v_(0.18, 0, 1, 0.02), perfect_time: v_(0.2, 0.05, 0.5, 0.01), guard_slow: v_(0.45, 0.1, 1, 0.05),
  potions: v_(3, 0, 9, 1), potion_heal: v_(0.4, 0.1, 1, 0.05), crit_chance: v_(0.12, 0, 1, 0.01), crit_power: v_(1.7, 1, 4, 0.1),
  str_point: v_(0.12, 0, 0.5, 0.01), def_point: v_(4, 0, 20, 1), bond_point: v_(0.38, 0, 1, 0.01), xp_first: v_(40, 5, 200, 1), xp_growth: v_(1.28, 1, 3, 0.02), xp_landai: v_(20, 2, 60, 1), xp_growth2: v_(1.1, 1, 3, 0.01), xp_story: v_(12, 0, 100, 1), xp_beetle: v_(7, 0, 200, 1), xp_spitter: v_(9, 0, 200, 1), xp_prowler: v_(15, 0, 200, 1), xp_golem: v_(30, 0, 200, 1), xp_mother: v_(110, 0, 900, 5), xp_king: v_(170, 0, 900, 5), xp_gerhana: v_(260, 0, 900, 5),
  // Weapons: damage, seconds a swing, reach in pixels
  pedang_dmg: v_(13, 1, 80, 1), pedang_time: v_(0.34, 0.15, 1.2, 0.02), pedang_reach: v_(42, 15, 120, 1),
  palu_dmg: v_(27, 1, 120, 1), palu_time: v_(0.62, 0.2, 1.6, 0.02), palu_reach: v_(46, 15, 120, 1),
  tombak_dmg: v_(16, 1, 80, 1), tombak_time: v_(0.38, 0.15, 1.2, 0.02), tombak_reach: v_(62, 15, 140, 1),
  third_power: v_(1.7, 1, 5, 0.1), third_time: v_(1.35, 1, 3, 0.05), skill_wait: v_(5, 0.5, 20, 0.5), skill_power: v_(2.4, 0.5, 8, 0.1),
  // Armour and accessories
  jaga_def: v_(12, 0, 60, 1), akar_def: v_(9, 0, 60, 1), akar_regen: v_(1.4, 0, 10, 0.1), bara_def: v_(7, 0, 60, 1), bara_atk: v_(0.22, 0, 1, 0.01), fajar_def: v_(18, 0, 60, 1), fajar_atk: v_(0.3, 0, 1, 0.01),
  jubah_def: v_(4, 0, 30, 1), jubah_dodge: v_(0.65, 0.2, 1, 0.05), sayap_speed: v_(0.17, 0, 1, 0.01), sayap_pet: v_(0.25, 0, 1, 0.05), halo_wait: v_(0.75, 0.2, 1, 0.05), halo_orb: v_(0.8, 0, 4, 0.1),
  // Kiru, the pet
  pet_dmg: v_(5, 0, 50, 1), pet_level: v_(0.9, 0, 10, 0.1), pet_wait: v_(1.7, 0.3, 6, 0.1), pet_first: v_(3, 1, 20, 1), pet_more: v_(1, 0, 10, 0.5), pet_teen: v_(4, 2, 20, 1), pet_adult: v_(8, 3, 30, 1), teen_power: v_(1.9, 0.5, 6, 0.1), adult_power: v_(3, 0.5, 9, 0.1),
  // Kiru growing: potions the fire gives for nothing (and after a fall), sari in one potion, most potions brewed; price of another form
  ramuan_api: v_(1, 0, 9, 1), ramuan_mati: v_(3, 0, 9, 1), ramuan_maks: v_(6, 1, 20, 1), ganti_keping: v_(150, 0, 900, 5), ganti_sari: v_(20, 0, 200, 1), cium_luas: v_(5.5, 1, 12, 0.5),
  // The three forms: bites that follow and their strength; blow taken, lure; healing each second; bite of the other two against Taring
  taring_kali: v_(2, 0, 6, 1), taring_seri: v_(0.85, 0.1, 2, 0.05), tameng_wait: v_(8, 1, 30, 0.5), pancing_wait: v_(14, 1, 30, 0.5), pancing_lama: v_(2, 0.5, 8, 0.1), pancing_luas: v_(4.6, 1, 10, 0.2), embun_pulih: v_(0.015, 0, 0.1, 0.001), wujud_lain: v_(0.75, 0.1, 2, 0.05),
  // The trials: flames of the lamp, Kiru's courage, his speed and that of the shadows (paces a second)
  uji_api: v_(7, 1, 12, 1), uji_hati: v_(3, 1, 9, 1), uji_laju: v_(5, 1, 12, 0.1), uji_musuh: v_(1.9, 0.3, 6, 0.1),
  // The skill tree: seconds between uses, blow against the sword's own, and what each one adds
  tingkat_kuat: v_(0.25, 0, 1, 0.01), tingkat_jeda: v_(0.08, 0, 0.3, 0.01), sari_jurus2: v_(30, 0, 400, 5), sari_jurus3: v_(80, 0, 900, 5), dinding_perih: v_(0.4, 0, 3, 0.05), kubah_ledak: v_(2.6, 0, 10, 0.1),
  oli_waktu: v_(60, 5, 300, 5), oli_bakar: v_(0.16, 0, 2, 0.02), bom_power: v_(1.5, 0, 10, 0.1), bom_jeda: v_(8, 0, 60, 1), bom_luas: v_(2.6, 0.5, 8, 0.1), cendawan_chance: v_(0.4, 0, 1, 0.05), harga_cendawan: v_(12, 0, 200, 1),
  cahaya_wait: v_(5, 0.5, 60, 0.5), putar_wait: v_(6, 0.5, 60, 0.5), hujan_wait: v_(11, 0.5, 60, 0.5), hakim_wait: v_(16, 0.5, 60, 0.5), hantam_wait: v_(6, 0.5, 60, 0.5), dinding_wait: v_(14, 0.5, 60, 0.5), kubah_wait: v_(24, 0.5, 90, 0.5), terkam_wait: v_(9, 0.5, 60, 0.5), lolong_wait: v_(18, 0.5, 60, 0.5), purba_wait: v_(32, 0.5, 120, 0.5), akar_wait: v_(40, 0.5, 120, 0.5),
  putar_power: v_(1.1, 0.1, 8, 0.1), ganda_power: v_(0.35, 0, 2, 0.05), hujan_power: v_(1.2, 0.1, 8, 0.1), hakim_power: v_(5.5, 0.5, 20, 0.1), hakim_weak: v_(1.4, 1, 4, 0.1), hantam_power: v_(1.8, 0.1, 8, 0.1), hantam_stun: v_(1.7, 0.2, 5, 0.1), baja_def: v_(8, 0, 60, 1), baja_guard: v_(0.6, 0.1, 1, 0.05), balas_power: v_(2, 0.1, 8, 0.1), dinding_time: v_(5, 1, 20, 0.5), kubah_time: v_(6, 1, 20, 0.5), kubah_heal: v_(0.04, 0, 0.3, 0.01), kubah_cut: v_(0.4, 0, 1, 0.05),
  terkam_power: v_(2, 0.1, 8, 0.1), terkam_bite: v_(1.6, 0.1, 8, 0.1), ikatan_heal: v_(0.015, 0, 0.2, 0.005), lolong_stun: v_(1.9, 0.2, 5, 0.1), roar_power: v_(0.3, 0, 2, 0.05), roar_time: v_(8, 1, 30, 0.5), kilat_power: v_(0.6, 0, 3, 0.05), purba_time: v_(11, 2, 40, 0.5), purba_power: v_(2, 1, 8, 0.1), akar_power: v_(2.4, 0.2, 10, 0.1),
  // Things in the bag
  mp_awal: v_(100, 20, 400, 5), mp_level: v_(1.5, 0, 20, 0.5), mp_point: v_(10, 0, 60, 1), rb_pulih: v_(0.4, 0, 1, 0.05), rb_jeda: v_(15, 0, 60, 1), rb_maks: v_(6, 1, 99, 1), rb_awal: v_(2, 0, 9, 1), rb_bab: v_(4, 0, 9, 1), embun_mpk: v_(1.2, 0, 20, 0.1), ingatan_mpk: v_(1.3, 0, 20, 0.1), perak_mpt: v_(7, 0, 40, 0.5), baraya_mpk: v_(1.4, 0, 20, 0.1), kaca_mpk: v_(1.3, 0, 20, 0.1), bbaraya_mpk: v_(1.5, 0, 20, 0.1), spora_mpt: v_(4, 0, 40, 0.5), fajar_mpt: v_(5, 0, 40, 0.5), zjaga_mpt: v_(7, 0, 40, 0.5), halo_mpr: v_(0.4, 0, 10, 0.1), saku_mpr: v_(0.5, 0, 10, 0.1), cincinnama_mpr: v_(0.6, 0, 10, 0.1), ringan_bab1: v_(0.6, 0, 1, 0.05), jeda_jurus: v_(0.65, 0.1, 2, 0.05),
  sp_hindar: v_(22, 0, 100, 1), sp_berat: v_(18, 0, 100, 1), sp_udara: v_(15, 0, 100, 1), sp_tepis: v_(8, 0, 100, 1), sp_lari: v_(8, 0, 60, 1), sp_jeda: v_(0.45, 0, 3, 0.05), sp_lelah: v_(1.1, 0, 5, 0.1), harga_ramuanbiru: v_(30, 0, 200, 1),
  cahaya_mp: v_(12, 0, 200, 1), putar_mp: v_(18, 0, 200, 1), hujan_mp: v_(32, 0, 200, 1), hakim_mp: v_(36, 0, 200, 1), hantam_mp: v_(12, 0, 200, 1), dinding_mp: v_(20, 0, 200, 1), kubah_mp: v_(32, 0, 200, 1), terkam_mp: v_(14, 0, 200, 1), lolong_mp: v_(24, 0, 200, 1), purba_mp: v_(45, 0, 200, 1), akar_mp: v_(60, 0, 200, 1),
  kbtebas_mp: v_(12, 0, 200, 1), kbkilat_mp: v_(14, 0, 200, 1), kbpusar_mp: v_(18, 0, 200, 1), kbbelah_mp: v_(22, 0, 200, 1), kbsurya_mp: v_(36, 0, 200, 1), kbamarah_mp: v_(28, 0, 200, 1), kbnama_mp: v_(60, 0, 200, 1),
  roti_power: v_(0.2, 0, 1, 0.05), roti_time: v_(45, 5, 200, 5), sari_feed: v_(4, 1, 20, 1), drop_chance: v_(0.18, 0, 1, 0.02), embun_atk: v_(0.14, 0, 1, 0.01), embun_wait: v_(0.85, 0.2, 1, 0.05), pbara_atk: v_(0.32, 0, 1, 0.01), kalung_pet: v_(0.4, 0, 2, 0.05),
  // Forge: chance of each step after the first, what a failure adds to the next try, what a step gives
  tempa_2: v_(0.9, 0, 1, 0.05), tempa_3: v_(0.75, 0, 1, 0.05), tempa_4: v_(0.55, 0, 1, 0.05), tempa_5: v_(0.4, 0, 1, 0.05), tempa_untung: v_(0.1, 0, 0.5, 0.05), tempa_atk: v_(0.09, 0, 0.5, 0.01), tempa_def: v_(3, 0, 20, 1),
  // Coins and materials: what foes leave, what the shelf costs
  keping_beetle: v_(3, 0, 50, 1), keping_spitter: v_(4, 0, 50, 1), keping_prowler: v_(6, 0, 50, 1), keping_golem: v_(14, 0, 90, 1), bahan_chance: v_(0.55, 0, 1, 0.05), emas_chance: v_(0.07, 0, 1, 0.01), harga_ramuan: v_(16, 0, 200, 1), harga_embun: v_(24, 0, 200, 1), harga_roti: v_(20, 0, 200, 1), harga_sari: v_(28, 0, 200, 1), harga_garam: v_(80, 0, 400, 5), harga_jimat: v_(70, 0, 400, 5),
  plumut_atk: v_(0.24, 0, 1, 0.01), plumut_regen: v_(1, 0, 10, 0.1), spora_def: v_(14, 0, 60, 1), spora_dodge: v_(0.8, 0.2, 1, 0.05), kantong_keping: v_(0.5, 0, 3, 0.05),
  // Nests grow stronger each time they are cleared; the marsh golem; waves in the village and in the tree
  lumpur_laju: v_(6, 1, 20, 0.5), lumpur_dmg: v_(0.5, 0, 2, 0.05), sarang_kuat: v_(0.12, 0, 1, 0.02), elite_hp: v_(2.1, 1, 6, 0.1), pelita_kuat: v_(1.2, 0.5, 4, 0.1), jalan_lama: v_(2.2, 0.6, 6, 0.1), jalan_sela: v_(1.1, 0.4, 4, 0.1), serbu_pow: v_(3.8, 0.5, 8, 0.1), bayang_pow: v_(5, 0.5, 8, 0.1),
  // Touch: how wide grass and leaves part (paces), how much room a body needs (read when a land is built), leaves shaken loose
  sibak: v_(1.0, 0.2, 2, 0.05), badan: v_(0.4, 0.1, 0.9, 0.05), daun: v_(3, 0, 12, 1), celah: v_(0.4, 0, 1.2, 0.1),
  // Light: how far the world dims for a skill, how strong its light, its flash and the cloud shadows are
  remang: v_(1, 0, 1.2, 0.05), sinar: v_(0.9, 0, 3, 0.1), kilat: v_(1, 0, 2, 0.1), film_masuk: v_(1.5, .2, 4, .1), film_keluar: v_(1.3, .2, 4, .1), lampu_naik: v_(14, 2, 60, 1), lampu_turun: v_(9, 2, 60, 1), awan: v_(0.8, 0, 1, 0.05),
  // Tutorial: seconds of rest between two cards
  arahan_jeda: v_(2.2, 0, 10, 0.2),
  // Foes: health, damage, speed, wind-up warning in seconds
  beetle_hp: v_(52, 5, 300, 1), beetle_dmg: v_(17, 0, 80, 1), beetle_speed: v_(46, 5, 160, 1), beetle_warn: v_(0.55, 0.1, 2, 0.05),
  spitter_hp: v_(62, 5, 300, 1), spitter_dmg: v_(18, 0, 80, 1), spitter_shot: v_(112, 20, 300, 2), spitter_warn: v_(0.65, 0.1, 2, 0.05),
  prowler_hp: v_(120, 5, 400, 1), prowler_dmg: v_(29, 0, 80, 1), prowler_speed: v_(84, 5, 220, 1), prowler_warn: v_(0.5, 0.1, 2, 0.05),
  golem_hp: v_(320, 20, 900, 5), golem_dmg: v_(48, 0, 120, 1), golem_speed: v_(27, 5, 100, 1), golem_warn: v_(0.95, 0.2, 3, 0.05),
  mother_hp: v_(3000, 100, 9000, 10), mother_dmg: v_(66, 0, 120, 1), mother_rest: v_(0.95, 0.2, 4, 0.05),
  king_hp: v_(5200, 100, 12000, 10), king_dmg: v_(70, 0, 120, 1), king_speed: v_(58, 5, 200, 1), king_rest: v_(0.95, 0.2, 4, 0.05),
  gerhana_hp: v_(8600, 100, 20000, 10), gerhana_dmg: v_(80, 0, 160, 1), gerhana_speed: v_(50, 5, 200, 1), gerhana_rest: v_(0.9, 0.2, 4, 0.05), gerhana_warn: v_(0.75, 0.2, 3, 0.05), pgerhana_atk: v_(0.45, 0, 2, 0.01),
  // Tebing Abu: seconds from one heavy ash fall to the next; wind on the bridge (seconds between gusts, push in paces a second), what a fall costs
  abu_siklus: v_(46, 10, 200, 1), abu_tebal: v_(1.1, 0, 3, 0.05), angin_jeda: v_(4.2, 1, 20, 0.1), angin_kuat: v_(1.5, 0, 6, 0.1), jatuh_luka: v_(0.12, 0, 0.9, 0.01),
  // Who lives there; Laras and the moth are bosses; what the towers, the fire bowls and her help are worth
  kadal_hp: v_(66, 5, 400, 1), kadal_dmg: v_(20, 0, 90, 1), kadal_speed: v_(54, 5, 160, 1), kadal_warn: v_(0.6, 0.1, 2, 0.05), xp_kadal: v_(9, 0, 200, 1), keping_kadal: v_(4, 0, 50, 1),
  hantu_hp: v_(54, 5, 400, 1), hantu_dmg: v_(20, 0, 90, 1), hantu_speed: v_(40, 5, 160, 1), hantu_warn: v_(0.75, 0.1, 2, 0.05), xp_hantu: v_(10, 0, 200, 1), keping_hantu: v_(5, 0, 50, 1),
  nasar_hp: v_(76, 5, 400, 1), nasar_dmg: v_(26, 0, 90, 1), nasar_speed: v_(76, 5, 160, 1), nasar_warn: v_(0.6, 0.1, 2, 0.05), xp_nasar: v_(14, 0, 200, 1), keping_nasar: v_(7, 0, 50, 1),
  kepiting_hp: v_(250, 5, 900, 1), kepiting_dmg: v_(44, 0, 140, 1), kepiting_speed: v_(30, 5, 160, 1), kepiting_warn: v_(0.9, 0.1, 2, 0.05), xp_kepiting: v_(28, 0, 200, 1), keping_kepiting: v_(15, 0, 90, 1),
  penempa_hp: v_(290, 5, 900, 1), penempa_dmg: v_(46, 0, 140, 1), penempa_speed: v_(36, 5, 160, 1), penempa_warn: v_(0.85, 0.1, 2, 0.05), xp_penempa: v_(34, 0, 200, 1), keping_penempa: v_(17, 0, 90, 1),
  kelelawar_hp: v_(64, 5, 400, 1), kelelawar_dmg: v_(24, 0, 90, 1), kelelawar_speed: v_(84, 5, 160, 1), kelelawar_warn: v_(0.55, 0.1, 2, 0.05), xp_kelelawar: v_(13, 0, 200, 1), keping_kelelawar: v_(6, 0, 50, 1),
  puputan_hp: v_(200, 5, 900, 1), puputan_dmg: v_(34, 0, 140, 1), puputan_speed: v_(38, 5, 160, 1), puputan_warn: v_(1.1, 0.1, 3, 0.05), xp_puputan: v_(26, 0, 200, 1), keping_puputan: v_(13, 0, 90, 1), puputan_tarik: v_(2.1, 0, 8, 0.1), puputan_dorong: v_(8, 0, 20, 0.5),
  // Lembah Putih: who woke in the snow, the storm, and how cold it gets
  penggali_hp: v_(150, 5, 900, 1), penggali_dmg: v_(42, 0, 140, 1), penggali_speed: v_(82, 5, 200, 1), penggali_warn: v_(0.75, 0.1, 2, 0.05), penggali_lama: v_(1.9, 0.3, 6, 0.1), xp_penggali: v_(25, 0, 200, 1), keping_penggali: v_(12, 0, 90, 1),
  bekuan_hp: v_(330, 5, 1200, 1), bekuan_dmg: v_(52, 0, 140, 1), bekuan_speed: v_(32, 5, 160, 1), bekuan_warn: v_(0.95, 0.1, 2, 0.05), bekuan_kulit: v_(6, 0, 30, 1), bekuan_tahan: v_(0.35, 0.05, 1, 0.05), xp_bekuan: v_(40, 0, 200, 1), keping_bekuan: v_(20, 0, 90, 1),
  landak_hp: v_(190, 5, 900, 1), landak_dmg: v_(38, 0, 140, 1), landak_speed: v_(42, 5, 160, 1), landak_warn: v_(0.75, 0.1, 2, 0.05), landak_guling: v_(0.95, 0.2, 3, 0.05), landak_laju: v_(8.5, 1, 25, 0.5), xp_landak: v_(29, 0, 200, 1), keping_landak: v_(14, 0, 90, 1),
  pencuri_hp: v_(110, 5, 900, 1), pencuri_dmg: v_(30, 0, 140, 1), pencuri_speed: v_(60, 5, 160, 1), pencuri_warn: v_(0.7, 0.1, 2, 0.05), pencuri_curi: v_(2.2, 0.3, 10, 0.1), xp_pencuri: v_(19, 0, 200, 1), keping_pencuri: v_(15, 0, 90, 1),
  badai_siklus: v_(54, 20, 200, 1), badai_lama: v_(16, 3, 60, 1), badai_tanda: v_(5, 1, 15, 0.5), badai_kabut: v_(0.5, 0, 2, 0.05), dingin_isi: v_(9, 2, 60, 0.5), dingin_cair: v_(0.45, 0.05, 3, 0.05), dingin_lambat: v_(0.42, 0, 0.8, 0.02), hangat_jauh: v_(3.6, 1, 10, 0.1), es_licin: v_(0.24, 0.05, 1, 0.01),
  suar_kuat: v_(0.92, 0.2, 3, 0.02), gerbang_kuat: v_(0.94, 0.2, 3, 0.02), cair_lama: v_(26, 4, 120, 1), cair_jauh: v_(4.6, 1, 12, 0.1), jalan_xp: v_(60, 0, 1000, 5),
  jubahbulu_def: v_(26, 0, 200, 1), jubahbulu_hangat: v_(0.45, 0, 0.95, 0.05), sepatupaku_speed: v_(0.1, 0, 1, 0.01), cincinsenja_atk: v_(0.17, 0, 1, 0.01), cincinsenja_regen: v_(1.6, 0, 20, 0.1),
  // Kota Senja: how long a bell keeps it warm, how fast warmth and cold run, and what stands there
  senja_cair: v_(40, 8, 180, 1), senja_laju: v_(24, 4, 90, 1), senja_luka: v_(1.2, 1, 3, 0.05), tua_beku: v_(0.06, 0, 1, 0.01), penjagatua_hp: v_(2.8, 1, 9, 0.1), giring_cair: v_(12, 3, 60, 1), giring_beku: v_(9, 2, 60, 1), lampu_kuat: v_(0.9, 0.2, 3, 0.02), jam_kuat: v_(0.94, 0.2, 3, 0.02),
  jamsaku_wait: v_(0.9, 0.2, 1, 0.01), jamsaku_atk: v_(0.06, 0, 1, 0.01), zjaga_def: v_(106, 0, 300, 1), zjaga_regen: v_(1.2, 0, 20, 0.1), sepatudansa_speed: v_(0.12, 0, 0.6, 0.01), sepatudansa_dodge: v_(0.85, 0.2, 1, 0.01),
  belut_hp: v_(125, 5, 900, 1), belut_dmg: v_(36, 0, 140, 1), belut_speed: v_(60, 5, 160, 1), belut_warn: v_(0.85, 0.1, 2, 0.05), xp_belut: v_(21, 0, 200, 1), keping_belut: v_(10, 0, 90, 1),
  laras_hp: v_(7800, 100, 30000, 50), laras_dmg: v_(78, 0, 200, 1), laras_speed: v_(74, 5, 200, 1), laras_warn: v_(0.62, 0.2, 3, 0.02), laras_rest: v_(0.85, 0.2, 4, 0.05), xp_laras: v_(260, 0, 2000, 5), laras_bantu: v_(1.6, 0, 10, 0.1), laras_jeda: v_(2.6, 0.2, 20, 0.1),
  ngengat_hp: v_(13000, 100, 40000, 50), ngengat_dmg: v_(88, 0, 200, 1), ngengat_speed: v_(60, 5, 200, 1), ngengat_warn: v_(0.7, 0.2, 3, 0.05), ngengat_rest: v_(1.1, 0.2, 4, 0.05), xp_ngengat: v_(420, 0, 3000, 5), ngengat_tempel: v_(4.2, 0.5, 12, 0.1), ngengat_terbang: v_(0.5, 0, 1, 0.05), ngengat_hinggap: v_(1.8, 1, 5, 0.1), obor_lama: v_(7, 1, 40, 0.5),
  menara_kuat: v_(1.6, 0.2, 4, 0.05), pabu_atk: v_(0.62, 0, 2, 0.01), pabu_wait: v_(0.88, 0.2, 1, 0.01), menara_def: v_(62, 0, 200, 1), menara_regen: v_(1.2, 0, 20, 0.1), selendang_def: v_(10, 0, 100, 1), selendang_speed: v_(0.1, 0, 1, 0.01), cincin_atk: v_(0.16, 0, 1, 0.01),
  // The three promises: beats of the hot iron, how far Kiru's hint waits, the silver mother and how sharp her ears are, friends who come to help
  palu_lama: v_(1.45, 0.4, 5, 0.05), palu_pas: v_(0.16, 0.04, 0.6, 0.01), palu_perlu: v_(6, 1, 20, 1), endus_sabar: v_(45, 0, 300, 5), resep_heal: v_(0.2, 0, 1, 0.05), sup_waktu: v_(30, 1, 300, 1), sup_pulih: v_(0.015, 0, 0.2, 0.005), harga_sup: v_(60, 0, 500, 1),
  perak_hp: v_(11500, 100, 40000, 50), perak_dmg: v_(84, 0, 200, 1), perak_speed: v_(92, 5, 200, 1), perak_warn: v_(0.62, 0.2, 3, 0.02), perak_rest: v_(0.9, 0.2, 4, 0.05), xp_perak: v_(320, 0, 3000, 5), perak_jalan: v_(1.75, 0.2, 6, 0.05), perak_awas: v_(0.75, 0.1, 4, 0.05), perak_curiga: v_(1.7, 0, 10, 0.1), pperak_atk: v_(0.7, 0, 2, 0.01), pperak_wait: v_(0.82, 0.2, 1, 0.01),
  tempa_aks_atk: v_(0.04, 0, 1, 0.01), tempa_aks_def: v_(4, 0, 100, 1), tempa_aks_pulih: v_(1.5, 0, 20, 0.1), kawan_jeda: v_(16, 1, 120, 1), kawan_laras: v_(4.5, 0, 30, 0.1), kawan_perak: v_(6, 0, 30, 0.1),
  // The rim of the crater: one beat of the land, how long the warning and the flood last, what the lava costs, the anvils' rhythm
  lahar_siklus: v_(5.4, 2.5, 12, 0.1), lahar_tanda: v_(1.05, 0.3, 3, 0.05), lahar_lama: v_(1.25, 0.3, 4, 0.05), lahar_luka: v_(0.17, 0, 0.6, 0.01), lahar_musuh: v_(0.22, 0, 1, 0.01), landas_irama: v_(1.3, 0.8, 3, 0.05), landas_perlu: v_(4, 1, 12, 1),
  jelaga_atk: v_(0.8, 0, 2, 0.01), jelaga_wait: v_(0.94, 0.2, 1, 0.01), kerak_def: v_(72, 0, 200, 1), kerak_regen: v_(0.6, 0, 20, 0.1), kerak_lahar: v_(0.4, 0, 0.8, 0.05), detak_regen: v_(2.2, 0, 20, 0.1), detak_atk: v_(0.1, 0, 1, 0.01),
  kabut_tipis: v_(0.4, 0, 1, 0.05), // how much of the forest and marsh fog never drifts away
  simpan_tiap: v_(5, 1, 60, 1), simpan_akun: v_(20, 5, 300, 5), titik_jarak: v_(7, 3, 14, 0.5), // seconds between saves here and to the account; how far strong foes must be from a waking place
  monster_tenang: v_(4, 0, 30, 0.5), // seconds a monster that gave up pays no attention
  // The town of the smiths: how fast lava runs in the troughs, the thieves, the small flame, Cerek's goods, the mirror
  alir_laju: v_(6.6, 1, 20, 0.2), pembawa_kuat: v_(1.9, 0.5, 6, 0.1), hilir_kuat: v_(0.92, 0.3, 3, 0.02), hilir_laju: v_(2.1, 0.3, 6, 0.1), hilir_dekat: v_(2.6, 1, 6, 0.1), hilir_padam: v_(0.085, 0, 1, 0.005), hilir_pulih: v_(0.05, 0, 1, 0.005), cerek_peluang: v_(0.04, 0, 0.3, 0.01), salep_waktu: v_(75, 5, 600, 5), harga_salep: v_(55, 0, 500, 1), harga_sarung: v_(420, 0, 3000, 10),
  dentang_atk: v_(0.88, 0, 2, 0.01), dentang_wait: v_(0.92, 0.2, 1, 0.01), penempa_def: v_(80, 0, 200, 1), penempa_lahar: v_(0.5, 0, 0.8, 0.05), penempa_atk: v_(0.06, 0, 1, 0.01), saku_regen: v_(2.6, 0, 20, 0.1), saku_def: v_(10, 0, 100, 1), sarung_lahar: v_(0.4, 0, 0.8, 0.05), sarung_def: v_(12, 0, 100, 1),
  kembar_hp: v_(12800, 100, 40000, 50), kembar_dmg: v_(86, 0, 200, 1), kembar_speed: v_(84, 5, 200, 1), kembar_warn: v_(0.64, 0.2, 3, 0.02), kembar_rest: v_(0.85, 0.2, 4, 0.05), kembar_elak: v_(0.28, 0, 1, 0.02), kembar_jaga: v_(1.5, 0.3, 5, 0.1), kembar_kebal: v_(0.15, 0, 1, 0.01), kembar_pulih: v_(0.05, 0, 0.5, 0.005), kembar_pecah: v_(4, 1, 20, 1), xp_kembar: v_(360, 0, 3000, 5),
  xp_ingat: v_(150, 0, 2000, 5), landas_kuat: v_(0.95, 0.3, 3, 0.05), api_lari: v_(0.13, 0.01, 1, 0.005), api_jalan: v_(0.062, 0.01, 1, 0.002), api_diam: v_(0.03, 0, 1, 0.002), api_pulih: v_(0.55, 0.05, 3, 0.05), jaga_batas: v_(0.55, 0.1, 0.95, 0.05), amuk_jeda: v_(2.8, 0.5, 10, 0.1), amuk_kuat: v_(0.9, 0.2, 3, 0.05), kawan_kuat: v_(0.4, 0, 3, 0.05), kembar_jeda: v_(1.3, 0.2, 6, 0.1),
  zirah_level: v_(25, 1, 60, 1), dada_lama: v_(44, 5, 180, 1), dada_kuat: v_(0.9, 0.2, 3, 0.05), bahu_beku: v_(2.4, 0.5, 20, 0.1), bahu_dingin: v_(15, 4, 60, 1), bahu_laju: v_(8, 2, 40, 0.5), kaki_jeda: v_(0.9, 0, 5, 0.1), kaki_laju: v_(4.2, 1, 12, 0.1), kaki_dmg: v_(64, 0, 200, 1), xp_hampa: v_(1100, 0, 9000, 10),
  hampa_hp: v_(27000, 100, 90000, 100), hampa_dmg: v_(168, 0, 260, 1), hampa_speed: v_(82, 5, 200, 1), hampa_warn: v_(0.66, 0.2, 3, 0.02), hampa_rest: v_(0.7, 0.2, 4, 0.05), hampa_elak: v_(0.2, 0, 1, 0.02), hampa_jaga: v_(1.4, 0.3, 5, 0.1), hampa_kebal: v_(0.15, 0, 1, 0.01), hampa_pulih: v_(0.04, 0, 0.5, 0.005), hampa_pecah: v_(4, 1, 20, 1), hampa_limbung: v_(1.1, 0.2, 5, 0.1), hampa_kendur: v_(0.08, 0, 0.16, 0.01),
  benteng_lama: v_(3, 0.5, 9, 0.1), benteng_power: v_(3.4, 0.5, 20, 0.1), benteng_balik: v_(4.5, 0, 30, 0.1), benteng_maks: v_(2.2, 0, 9, 0.1), benteng_luas: v_(4, 1, 9, 0.1), benteng_bara: v_(26, 0, 100, 1), benteng_darah: v_(0.35, 0, 2, 0.05), cbenteng_mp: v_(50, 0, 200, 1), cbenteng_wait: v_(38, 0.5, 120, 0.5), kbbenteng_mp: v_(50, 0, 200, 1), kbbenteng_wait: v_(38, 0.5, 120, 0.5),
  tua_hp: v_(21000, 100, 90000, 100), tua_dmg: v_(136, 0, 260, 1), tua_incar: v_(1.02, 0.4, 3, 0.05), tua_luas: v_(1.75, 0.8, 4, 0.05), tua_sapu: v_(1.1, 0.4, 3, 0.05), tua_laju: v_(1.12, 0.5, 4, 0.05), tua_tancap: v_(2.5, 0.5, 8, 0.1), tua_dada: v_(3.6, 0.5, 9, 0.1), tua_jeda: v_(1.05, 0.2, 5, 0.05), tua_lupa: v_(22, 5, 90, 1), tua_napas: v_(0.3, 0, 1, 0.05), xp_tua: v_(900, 0, 9000, 10),
  b_ibu_hp: v_(2700, 10, 20000, 10), b_ibu_dmg: v_(98, 0, 240, 1), b_ibu_speed: v_(52, 5, 200, 1), b_ibu_warn: v_(0.9, 0.2, 3, 0.05), xp_b_ibu: v_(60, 0, 900, 5), keping_b_ibu: v_(20, 0, 200, 1), b_raja_hp: v_(3000, 10, 20000, 10), b_raja_dmg: v_(104, 0, 240, 1), b_raja_speed: v_(56, 5, 200, 1), b_raja_warn: v_(0.82, 0.2, 3, 0.05), xp_b_raja: v_(60, 0, 900, 5), keping_b_raja: v_(20, 0, 200, 1),
  b_laras_hp: v_(2100, 10, 20000, 10), b_laras_dmg: v_(92, 0, 240, 1), b_laras_speed: v_(74, 5, 200, 1), b_laras_warn: v_(0.72, 0.2, 3, 0.05), xp_b_laras: v_(60, 0, 900, 5), keping_b_laras: v_(20, 0, 200, 1), b_ngengat_hp: v_(2300, 10, 20000, 10), b_ngengat_dmg: v_(94, 0, 240, 1), b_ngengat_speed: v_(64, 5, 200, 1), b_ngengat_warn: v_(0.85, 0.2, 3, 0.05), xp_b_ngengat: v_(60, 0, 900, 5), keping_b_ngengat: v_(20, 0, 200, 1),
  pbaraya_atk: v_(1.05, 0, 3, 0.01), pbaraya_wait: v_(0.9, 0.2, 1, 0.01), zbaraya_def: v_(98, 0, 300, 1), zbaraya_regen: v_(1.8, 0, 20, 0.1), zbaraya_lahar: v_(0.6, 0, 0.8, 0.05), zbaraya_atk: v_(0.1, 0, 1, 0.01), sepatubara_speed: v_(0.08, 0, 0.6, 0.01), sepatubara_lahar: v_(0.4, 0, 0.8, 0.05), cincinnama_atk: v_(0.09, 0, 1, 0.01), cincinnama_regen: v_(1.6, 0, 20, 0.1),
  attackers: v_(3, 1, 8, 1), shake: v_(1, 0, 2, 0.1),
  // Ksatria Bara, the second job: shares of the Paladin's values, the heat (0 to 100), the heavy blow, the parry
  helm_buka: v_(3, 0, 20, 0.5), helm_laju: v_(0.34, 0.1, 2, 0.02), tank_getar: v_(0.035, 0, 0.3, 0.005), tank_roh: v_(0.55, 0, 2, 0.05),
  kb_hp: v_(0.85, 0.3, 2, 0.05), kb_def: v_(0.7, 0, 2, 0.05), kb_atk: v_(1.15, 0.3, 3, 0.05), kb_cepat: v_(1, 0.5, 2, 0.05), kb_jangkau: v_(0.5, 0, 3, 0.05), kb_lari: v_(0.08, 0, 1, 0.01), kb_hindar: v_(0.8, 0.2, 2, 0.05),
  bara_panas: v_(40, 1, 99, 1), bara_nyala: v_(80, 2, 100, 1), hangat_atk: v_(0.04, 0, 2, 0.01), panas_atk: v_(0.15, 0, 2, 0.01), nyala_atk: v_(0.3, 0, 3, 0.01), panas_cepat: v_(0.1, 0, 1, 0.01), panas_luka: v_(0.2, 0, 2, 0.05), nyala_darah: v_(0.012, 0, 0.2, 0.002),
  bara_kena: v_(7, 0, 50, 1), bara_lagi: v_(2, 0, 50, 1), bara_sabar: v_(2.5, 0, 20, 0.1), bara_turun: v_(9, 0, 100, 1),
  berat_isi: v_(0.8, 0.1, 3, 0.05), berat_min: v_(0.14, 0, 1, 0.02), berat_tahan: v_(0.9, 0, 5, 0.1), berat_power: v_(2.4, 0.1, 10, 0.1), berat_luas: v_(2.1, 0.5, 6, 0.1), ledak_min: v_(15, 0, 100, 1), ledak_luas: v_(4.2, 0.5, 12, 0.1), ledak_power: v_(4.2, 0, 20, 0.1),
  tepis_time: v_(0.24, 0.05, 1, 0.01), tepis_durasi: v_(0.42, 0.1, 2, 0.02), tepis_jeda: v_(0.75, 0, 4, 0.05), tepis_bara: v_(25, 0, 100, 1), tepis_balas: v_(1.6, 1, 6, 0.1), tepis_lama: v_(2, 0.1, 10, 0.1),
  kbtebas_wait: v_(5, 0.5, 60, 0.5), kbkilat_wait: v_(6, 0.5, 60, 0.5), kbpusar_wait: v_(8, 0.5, 60, 0.5), kbbelah_wait: v_(10, 0.5, 60, 0.5), kbsurya_wait: v_(16, 0.5, 60, 0.5), kbamarah_wait: v_(26, 0.5, 90, 0.5), kbnama_wait: v_(40, 0.5, 120, 0.5),
  kbtebas_power: v_(2.3, 0.1, 10, 0.1), kbkilat_power: v_(1.8, 0.1, 10, 0.1), kbkilat_laju: v_(15, 2, 40, 0.5), kbkilat_api: v_(1.6, 0.2, 10, 0.1), kbpusar_power: v_(1.05, 0.1, 10, 0.05), kbpusar_luas: v_(2.7, 0.5, 8, 0.1), kbbelah_power: v_(2.8, 0.1, 12, 0.1), kbsurya_power: v_(4, 0.1, 20, 0.1), kbsurya_bara: v_(0.6, 0, 4, 0.05), kbsurya_luas: v_(3, 0.5, 10, 0.1),
  kbtepis_power: v_(1.8, 0.1, 10, 0.1), kbdarah_heal: v_(0.006, 0, 0.1, 0.001), kbjejak_time: v_(1.8, 0.2, 10, 0.1), kbjejak_power: v_(0.2, 0, 3, 0.02), kbamarah_time: v_(6, 0.5, 40, 0.5), kbabu_power: v_(3, 0, 20, 0.1), kbnama_power: v_(3, 0.1, 20, 0.1),
  bbarang_atk: v_(0.55, 0, 4, 0.01), bbkaca_atk: v_(0.8, 0, 4, 0.01), bbkaca_dodge: v_(0.8, 0.2, 1, 0.01), bbkaca_speed: v_(0.05, 0, 0.5, 0.01), bbsayap_atk: v_(0.95, 0, 4, 0.01), bbsayap_wait: v_(0.88, 0.2, 1, 0.01), bbaraya_atk: v_(1.2, 0, 4, 0.01), bbaraya_regen: v_(1.4, 0, 20, 0.1), bbaraya_wait: v_(0.92, 0.2, 1, 0.01),
  ulang_hp: v_(1.5, 0.3, 6, 0.1), ulang_dmg: v_(1.4, 0.3, 6, 0.1), ulang_level: v_(1, 0, 10, 1), ulang_ibu: v_(1.9, 0.5, 5, 0.1), ulang_raja: v_(1.4, 0.5, 5, 0.1), xp_ulang: v_(900, 0, 20000, 50),
  // The open lands (coba.html): one world unit is 30 of the pixels above
  mother_warn: v_(0.85, 0.2, 3, 0.05), king_warn: v_(0.7, 0.2, 3, 0.05), mother_speed: v_(34, 5, 120, 1), boss_tired: v_(2.4, 0.5, 6, 0.1), tired_power: v_(1.5, 1, 4, 0.1),
  swing_reach: v_(2.15, 1, 5, 0.05), teen_at: v_(40, 1, 200, 1), adult_at: v_(150, 2, 600, 1), notice: v_(5.6, 1, 14, .2), leash: v_(11, 4, 30, .5), orb_heal: v_(3, 0, 30, 1), hit_stop: v_(0.055, 0, 0.2, 0.005),
};
