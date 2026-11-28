import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { QuestKind, TopperId, VehicleId } from './types';

export type Language = 'vi' | 'en';

const LANG_STORAGE_KEY = 'courier_field_lang_v1';

export function loadInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors in sandboxed iframes
  }
  return 'en';
}

export function saveLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export interface TranslationPack {
  langToggleLabel: string;
  langToggleAria: string;
  langNameShort: string;
  // Title overlay
  welcomeTo: string;
  welcomeAria: string;
  welcomePitch: string;
  card1Title: string;
  card1Desc: string;
  card2Title: string;
  card2Desc: string;
  card3Title: string;
  card3Desc: string;
  mobileControlsPrefix: string;
  mobileControlsMid: string;
  mobileControlsSuffix: string;
  keyDrive: string;
  keyBrake: string;
  keyTurn: string;
  keyDrop: string;
  keyBoost: string;
  keyHorn: string;
  keyPause: string;
  startGame: string;
  muteAudio: string;
  unmuteAudio: string;
  // HUD
  hudStageAria: (lvl: number) => string;
  hudDeliveriesAria: (done: number, total: number) => string;
  hudCoinsAria: (coins: number, score: number) => string;
  hudHullAria: (hp: number, maxHp: number, shield: boolean) => string;
  bumperShieldActiveTitle: string;
  pauseAria: string;
  pauseTitle: string;
  turboActive: string;
  turboIdle: string;
  turboAria: string;
  turboTitle: string;
  retryBtn: string;
  retryAria: string;
  retryTitle: string;
  questsBtn: string;
  questsAria: string;
  questsTitle: string;
  wrongWayDesktop: string;
  wrongWayMobile: string;
  feverLabel: string;
  boostLabel: string;
  boostAria: string;
  boostChargeAria: string;
  ptsUnit: string;
  waveTag: string;
  tktTag: string;
  secondsLeftAria: (sec: number) => string;
  rocketLaunchSub: string;
  shiftStartedSub: string;
  stageLabel: (lvl: number, district: string) => string;
  goText: string;
  rocketChargedHint: string;
  rocketSputterHint: string;
  rocketHoldMobileHint: string;
  rocketHoldDesktopHint: string;
  rocketSpotRouteHint: string;
  demoStopAria: string;
  demoStartAria: string;
  demoStopTitle: string;
  demoStartTitle: string;
  muteHotkeyAria: (muted: boolean) => string;
  muteHotkeyTitle: string;
  hornAria: string;
  hornTitle: string;
  deliverAria: string;
  deliverTapAria: string;
  hotPrefix: string;
  brakeToDropDesktop: (pts: number) => string;
  bullseyeDesktop: (pts: number) => string;
  deliverDesktop: (pts: number) => string;
  largeCrateDesktop: (pts: number) => string;
  hotExpressDesktop: (pts: number) => string;
  fragileDesktop: (pts: number) => string;
  bumpedDesktop: (pts: number) => string;
  tossDesktop: (pts: number) => string;
  holdBrakeMobile: (pts: number) => string;
  bullseyeMobile: (pts: number) => string;
  tapDeliverMobile: (pts: number) => string;
  crateShort: string;
  hotShort: string;
  fragileShort: string;
  bumpedShort: string;
  parcelShort: string;
  shopBtn: string;
  shopAria: string;
  shopTitle: string;
  steerControlsAria: string;
  steerLeftAria: string;
  steerRightAria: string;
  leftBtn: string;
  rightBtn: string;
  mobileBoostAria: string;
  holdBrakeAria: string;
  brakeBtn: string;
  stopSub: string;
  holdGasAria: string;
  driveBtn: string;
  goArrowSub: string;
  minimapAria: string;
  gpsLabel: string;
  kmhUnit: string;
  // Status Modal (Paused & GameOver)
  stagePausedLabel: (lvl: number) => string;
  coffeeBreakHeading: string;
  rule1Title: string;
  rule1Body: (
    b: (text: string) => React.ReactNode,
  ) => React.ReactNode;
  rule2Title: string;
  rule2Body: (
    b: (text: string) => React.ReactNode,
  ) => React.ReactNode;
  rule3Title: string;
  rule3Body: (
    b: (text: string) => React.ReactNode,
  ) => React.ReactNode;
  resumeRoute: string;
  garageShopBtn: string;
  restartStageBtn: string;
  welcomeScreenBtn: string;
  stageResultPrefix: (lvl: number, district: string) => string;
  victoryHeading: string;
  breakdownHeading: string;
  timeUpHeading: string;
  starsEarnedAria: (stars: number) => string;
  timeLeftLabel: string;
  deliveriesLabel: string;
  scoreLabel: string;
  coinsWonLabel: string;
  trafficRecordLabel: string;
  cleanDriving: string;
  ticketsIssued: (n: number) => string;
  spinTokenEarned: string;
  nextStageBtn: (nextLvl: number) => string;
  garageAndSpinBtn: string;
  tryAgainBtn: string;
  // Garage Shop Modal
  shopSubtitle: string;
  shopHeading: string;
  coinsAvailableAria: (coins: number) => string;
  freeSpinTokens: (n: number) => string;
  shopCategoriesAria: string;
  tabFleet: string;
  tabToppers: string;
  tabSpin: string;
  equippedBtn: string;
  equipVehicleBtn: string;
  equipTopperBtn: string;
  unlockCoinsBtn: (cost: number) => string;
  wonPrefix: string;
  spinPitch: string;
  spinningBtn: string;
  freeTokenSpinBtn: (n: number) => string;
  spinWheelBtn: (cost: number) => string;
  backToShiftBtn: string;
  // Quests Modal
  questsSubtitle: string;
  questsHeading: string;
  claimRewardBtn: (coins: number) => string;
  handbookDrivingTitle: string;
  handbookDrivingBody: (
    b: (text: string) => React.ReactNode,
  ) => React.ReactNode;
  handbookParcelsTitle: string;
  handbookParcelsBody: (
    b: (text: string) => React.ReactNode,
  ) => React.ReactNode;
  resumeShiftBtn: string;
}

const EN_PACK: TranslationPack = {
  langToggleLabel: 'TIẾNG VIỆT',
  langToggleAria: 'Switch language to Vietnamese',
  langNameShort: 'EN',
  welcomeTo: 'Welcome to',
  welcomeAria: 'Welcome to Courier Field',
  welcomePitch:
    'Hop in your courier van, race the shift clock, and keep the whole island smiling!',
  card1Title: 'Deliver Packages!',
  card1Desc:
    'Follow road arrows, obey signals, and toss parcels into customer rings!',
  card2Title: 'Score Big Points!',
  card2Desc:
    'Hit bullseyes for 2x Fever combos and collect coins for new vans & toppers!',
  card3Title: 'Unlock New Levels!',
  card3Desc:
    'Finish every stop before time runs out to earn 3 stars and reach new islands!',
  mobileControlsPrefix: 'Touch Pedals',
  mobileControlsMid: 'Drive, Turn & Brake · ',
  mobileControlsSuffix: 'Tap Parcel',
  keyDrive: 'Drive',
  keyBrake: 'Brake',
  keyTurn: 'Turn',
  keyDrop: 'Drop',
  keyBoost: 'Boost',
  keyHorn: 'Horn',
  keyPause: 'Pause',
  startGame: 'START GAME',
  muteAudio: 'Mute audio',
  unmuteAudio: 'Unmute audio',
  hudStageAria: (lvl) => `Stage ${lvl}`,
  hudDeliveriesAria: (done, total) => `Deliveries ${done} of ${total}`,
  hudCoinsAria: (coins, score) => `Coins ${coins}, Score ${score}`,
  hudHullAria: (hp, maxHp, shield) =>
    `Van integrity ${hp} of ${maxHp}${shield ? ', bumper shield active' : ''}`,
  bumperShieldActiveTitle: 'Bumper Shield Active',
  pauseAria: 'Pause game [P]',
  pauseTitle: 'Pause [P]',
  turboActive: 'ACTIVE',
  turboIdle: 'TURBO',
  turboAria: 'Trigger turbo boost wheel [Shift]',
  turboTitle: 'Turbo Boost [Shift]',
  retryBtn: 'RETRY',
  retryAria: 'Restart level [R]',
  retryTitle: 'Restart Stage [R]',
  questsBtn: 'QUESTS',
  questsAria: 'Open shift quests and rules [J]',
  questsTitle: 'Shift Quests & Handbook [J]',
  wrongWayDesktop: 'WRONG WAY! KEEP RIGHT',
  wrongWayMobile: 'WRONG WAY · KEEP RIGHT',
  feverLabel: 'FEVER!',
  boostLabel: 'BOOST',
  boostAria: 'Activate turbo boost [Shift]',
  boostChargeAria: 'Turbo boost charge',
  ptsUnit: 'PTS',
  waveTag: '· WAVE',
  tktTag: 'TKT',
  secondsLeftAria: (sec) => `${sec} seconds left`,
  rocketLaunchSub: 'TURBO ROCKET LAUNCH!',
  shiftStartedSub: 'SHIFT STARTED!',
  stageLabel: (lvl, district) => `STAGE ${lvl} · ${district}`,
  goText: 'GO!',
  rocketChargedHint: 'ROCKET START CHARGED! KEEP HOLDING!',
  rocketSputterHint: 'TOO EARLY! RELEASE & HOLD ON 1!',
  rocketHoldMobileHint: 'HOLD SCREEN NOW FOR ROCKET START!',
  rocketHoldDesktopHint: 'HOLD GAS [W / ▲] NOW FOR ROCKET START!',
  rocketSpotRouteHint: 'SPOT YOUR ROUTE · READY ON 1!',
  demoStopAria: 'Stop 45s demo reel [T]',
  demoStartAria: 'Start 45s demo reel [T]',
  demoStopTitle: 'Click to Stop Demo Reel [T / Esc]',
  demoStartTitle: '45s Hands-Free Gameplay Demo Reel [T]',
  muteHotkeyAria: (muted) => (muted ? 'Unmute audio [M]' : 'Mute audio [M]'),
  muteHotkeyTitle: 'Mute / Unmute [M]',
  hornAria: 'Honk musical horn [Q]',
  hornTitle: 'Musical Horn [Q] — Calms Scooters & Hurries Ducklings!',
  deliverAria: 'Deliver parcel to active stop [Space]',
  deliverTapAria: 'Tap to deliver parcel to active stop',
  hotPrefix: 'HOT',
  brakeToDropDesktop: (pts) => `BRAKE [S/↓] · +${pts}`,
  bullseyeDesktop: (pts) => `BULLSEYE [SPACE]! · +${pts}`,
  deliverDesktop: (pts) => `DELIVER [SPACE] · +${pts}`,
  largeCrateDesktop: (pts) => `LARGE CRATE · +${pts}`,
  hotExpressDesktop: (pts) => `HOT EXPRESS · +${pts}`,
  fragileDesktop: (pts) => `FRAGILE · +${pts}`,
  bumpedDesktop: (pts) => `BUMPED · +${pts}`,
  tossDesktop: (pts) => `TOSS [SPACE] · +${pts}`,
  holdBrakeMobile: (pts) => `HOLD BRAKE · +${pts}`,
  bullseyeMobile: (pts) => `BULLSEYE TAP! +${pts}`,
  tapDeliverMobile: (pts) => `TAP TO DELIVER! +${pts}`,
  crateShort: 'CRATE',
  hotShort: 'HOT',
  fragileShort: 'FRAGILE',
  bumpedShort: 'BUMPED',
  parcelShort: 'PARCEL',
  shopBtn: 'SHOP',
  shopAria: 'Open garage shop and lucky spin [G]',
  shopTitle: 'Garage Fleet, Toppers & Lucky Spin [G]',
  steerControlsAria: 'Steering controls',
  steerLeftAria: 'Steer left',
  steerRightAria: 'Steer right',
  leftBtn: 'LEFT',
  rightBtn: 'RIGHT',
  mobileBoostAria: 'Activate mobile turbo boost',
  holdBrakeAria: 'Hold brake',
  brakeBtn: 'BRAKE',
  stopSub: 'STOP',
  holdGasAria: 'Hold gas pedal to drive',
  driveBtn: 'DRIVE',
  goArrowSub: 'GO ▲',
  minimapAria: 'Courier GPS route minimap',
  gpsLabel: 'GPS',
  kmhUnit: 'KM/H',
  stagePausedLabel: (lvl) => `Stage ${lvl} Paused`,
  coffeeBreakHeading: 'Coffee Break & Rules',
  rule1Title: '1. Forward Controls & Horn [Q]:',
  rule1Body: (b) => (
    <>
      {b('W / ↑')} Drive · {b('S / ↓')} Brake (No Reverse) ·{' '}
      {b('A / ← D / →')} Turn · {b('Q')} Horn calms scooters!
    </>
  ),
  rule2Title: '2. Right Lane, Ramps & Pit-Stops:',
  rule2Body: (b) => (
    <>
      Keep Right, hit {b('Jump Ramps')} over canal gates, and visit{' '}
      {b('Espresso')} or {b('Wrench')} bays!
    </>
  ),
  rule3Title: '3. Bullseye & Parcels [Space]:',
  rule3Body: (b) => (
    <>
      Hit the inner {b('Gold Bullseye')} for +2x Combo, deliver{' '}
      {b('Hot Thermal')} bags fast, and brake for {b('Large Crates')}!
    </>
  ),
  resumeRoute: 'RESUME ROUTE',
  garageShopBtn: 'GARAGE SHOP',
  restartStageBtn: 'RESTART STAGE',
  welcomeScreenBtn: 'WELCOME SCREEN',
  stageResultPrefix: (lvl, district) => `Stage ${lvl} · ${district}`,
  victoryHeading: 'ALL PARCELS DELIVERED!',
  breakdownHeading: 'VAN NEEDS REPAIRS!',
  timeUpHeading: 'SHIFT TIME UP!',
  starsEarnedAria: (stars) => `${stars} of 3 mastery stars earned`,
  timeLeftLabel: 'Time Left',
  deliveriesLabel: 'Deliveries',
  scoreLabel: 'Score',
  coinsWonLabel: 'Coins Won',
  trafficRecordLabel: 'Traffic Record:',
  cleanDriving: 'Clean Driving · 0 Tickets',
  ticketsIssued: (n) => `${n} ${n === 1 ? 'Ticket' : 'Tickets'} Issued`,
  spinTokenEarned: ' · +1 Spin Token!',
  nextStageBtn: (nextLvl) => `NEXT STAGE (STAGE ${nextLvl})`,
  garageAndSpinBtn: 'GARAGE & SPIN',
  tryAgainBtn: 'TRY AGAIN',
  shopSubtitle: 'Courier Depot & Customization',
  shopHeading: 'GARAGE SHOP',
  coinsAvailableAria: (coins) => `${coins} coins available`,
  freeSpinTokens: (n) => `${n} Free Spin ${n === 1 ? 'Token' : 'Tokens'}!`,
  shopCategoriesAria: 'Shop categories',
  tabFleet: 'FLEET VANS',
  tabToppers: 'ROOF TOPPERS',
  tabSpin: 'LUCKY SPIN',
  equippedBtn: 'EQUIPPED',
  equipVehicleBtn: 'EQUIP VEHICLE',
  equipTopperBtn: 'EQUIP TOPPER',
  unlockCoinsBtn: (cost) => `UNLOCK · ${cost} COINS`,
  wonPrefix: 'WON:',
  spinPitch: 'Win up to +500 Jackpot Coins or a Free Bumper Shield!',
  spinningBtn: 'SPINNING...',
  freeTokenSpinBtn: (n) => `FREE TOKEN SPIN (${n})`,
  spinWheelBtn: (cost) => `SPIN WHEEL · ${cost} COINS`,
  backToShiftBtn: 'BACK TO SHIFT',
  questsSubtitle: 'Clipboard Bounties & Handbook',
  questsHeading: 'SHIFT QUESTS',
  claimRewardBtn: (coins) => `CLAIM +${coins}`,
  handbookDrivingTitle: 'Driving & Horn [Q]:',
  handbookDrivingBody: (b) => (
    <>
      Keep in the {b('Right Lane')}, obey signals (or grab{' '}
      {b('Green-Wave Orbs')}), and honk {b('[Q]')} to calm scooters &amp; hurry
      ducklings!
    </>
  ),
  handbookParcelsTitle: 'Parcels & Bullseyes:',
  handbookParcelsBody: (b) => (
    <>
      Drop on the inner {b('Gold Bullseye')} for +2x Combo! Deliver{' '}
      {b('Hot Thermal')} bags fast, brake for {b('Large Crates')}, and hit{' '}
      {b('Wrench Garages')} for Hull + Shield!
    </>
  ),
  resumeShiftBtn: 'RESUME SHIFT',
};

const VI_PACK: TranslationPack = {
  langToggleLabel: 'ENGLISH',
  langToggleAria: 'Chuyển ngôn ngữ sang Tiếng Anh',
  langNameShort: 'VI',
  welcomeTo: 'Chào mừng đến với',
  welcomeAria: 'Chào mừng đến với Courier Field',
  welcomePitch:
    'Lên xe tải giao hàng, chạy đua cùng đồng hồ ca trực và mang niềm vui tới khắp hòn đảo!',
  card1Title: 'Giao Bưu Kiện!',
  card1Desc:
    'Đi theo mũi tên trên đường, tuân thủ đèn tín hiệu và ném gói hàng vào vòng tròn khách hàng!',
  card2Title: 'Ghi Điểm Cực Khủng!',
  card2Desc:
    'Ném trúng hồng tâm để kích hoạt combo 2x Fever và gom xu mở khóa xe mới & phụ kiện nóc!',
  card3Title: 'Mở Khóa Màn Mới!',
  card3Desc:
    'Hoàn thành mọi điểm giao trước khi hết giờ để đạt 3 sao và khám phá các hòn đảo mới!',
  mobileControlsPrefix: 'Bàn Đạp Cảm Ứng',
  mobileControlsMid: 'Lái, Rẽ & Phanh · ',
  mobileControlsSuffix: 'Chạm Kiện Hàng',
  keyDrive: 'Chạy',
  keyBrake: 'Phanh',
  keyTurn: 'Rẽ',
  keyDrop: 'Thả',
  keyBoost: 'Tăng Tốc',
  keyHorn: 'Còi',
  keyPause: 'Tạm Dừng',
  startGame: 'BẮT ĐẦU CHƠI',
  muteAudio: 'Tắt âm thanh',
  unmuteAudio: 'Bật âm thanh',
  hudStageAria: (lvl) => `Màn ${lvl}`,
  hudDeliveriesAria: (done, total) => `Đã giao ${done} trên ${total} kiện`,
  hudCoinsAria: (coins, score) => `${coins} Xu, Điểm ${score}`,
  hudHullAria: (hp, maxHp, shield) =>
    `Độ bền xe ${hp} trên ${maxHp}${shield ? ', đang bật khiên cản' : ''}`,
  bumperShieldActiveTitle: 'Khiên Cản Đang Bật',
  pauseAria: 'Tạm dừng [P]',
  pauseTitle: 'Tạm dừng [P]',
  turboActive: 'ĐANG BẬT',
  turboIdle: 'TURBO',
  turboAria: 'Kích hoạt tăng tốc Turbo [Shift]',
  turboTitle: 'Tăng Tốc Turbo [Shift]',
  retryBtn: 'CHƠI LẠI',
  retryAria: 'Chơi lại màn [R]',
  retryTitle: 'Chơi lại màn [R]',
  questsBtn: 'NHIỆM VỤ',
  questsAria: 'Mở nhiệm vụ ca trực và cẩm nang [J]',
  questsTitle: 'Nhiệm Vụ & Cẩm Nang [J]',
  wrongWayDesktop: 'NGƯỢC CHIỀU! ĐI LỀ PHẢI',
  wrongWayMobile: 'NGƯỢC CHIỀU · ĐI PHẢI',
  feverLabel: 'BÙNG NỔ!',
  boostLabel: 'TĂNG TỐC',
  boostAria: 'Bật tăng tốc Turbo [Shift]',
  boostChargeAria: 'Năng lượng Turbo',
  ptsUnit: 'ĐIỂM',
  waveTag: '· SÓNG XANH',
  tktTag: 'PHIẾU PHẠT',
  secondsLeftAria: (sec) => `Còn ${sec} giây`,
  rocketLaunchSub: 'PHÓNG TÊN LỬA TURBO!',
  shiftStartedSub: 'CA TRỰC BẮT ĐẦU!',
  stageLabel: (lvl, district) => `MÀN ${lvl} · ${district}`,
  goText: 'CHẠY!',
  rocketChargedHint: 'ĐÃ NẠP TÊN LỬA! TIẾP TỤC GIỮ GA!',
  rocketSputterHint: 'QUÁ SỚM! NHẢ GA & GIỮ Ở SỐ 1!',
  rocketHoldMobileHint: 'GIỮ MÀN HÌNH NGAY ĐỂ PHÓNG TÊN LỬA!',
  rocketHoldDesktopHint: 'GIỮ GA [W / ▲] NGAY ĐỂ PHÓNG TÊN LỬA!',
  rocketSpotRouteHint: 'QUAN SÁT LỘ TRÌNH · SẴN SÀNG Ở SỐ 1!',
  demoStopAria: 'Dừng chế độ xem thử 45s [T]',
  demoStartAria: 'Chạy chế độ xem thử 45s [T]',
  demoStopTitle: 'Nhấn để Dừng Xem Thử [T / Esc]',
  demoStartTitle: 'Xem Thử Tự Động 45 Giây [T]',
  muteHotkeyAria: (muted) => (muted ? 'Bật âm thanh [M]' : 'Tắt âm thanh [M]'),
  muteHotkeyTitle: 'Bật / Tắt Âm Thanh [M]',
  hornAria: 'Bấm còi nhạc [Q]',
  hornTitle: 'Còi Nhạc [Q] — Làm Dịu Xe Máy & Gọi Đàn Vịt!',
  deliverAria: 'Giao bưu kiện đến điểm hiện tại [Space]',
  deliverTapAria: 'Chạm để giao bưu kiện đến điểm hiện tại',
  hotPrefix: 'NÓNG',
  brakeToDropDesktop: (pts) => `PHANH [S/↓] · +${pts}`,
  bullseyeDesktop: (pts) => `HỒNG TÂM [SPACE]! · +${pts}`,
  deliverDesktop: (pts) => `GIAO HÀNG [SPACE] · +${pts}`,
  largeCrateDesktop: (pts) => `THÙNG LỚN · +${pts}`,
  hotExpressDesktop: (pts) => `GIAO NÓNG · +${pts}`,
  fragileDesktop: (pts) => `DỄ VỠ · +${pts}`,
  bumpedDesktop: (pts) => `BỊ VA · +${pts}`,
  tossDesktop: (pts) => `NÉM [SPACE] · +${pts}`,
  holdBrakeMobile: (pts) => `GIỮ PHANH · +${pts}`,
  bullseyeMobile: (pts) => `CHẠM HỒNG TÂM! +${pts}`,
  tapDeliverMobile: (pts) => `CHẠM ĐỂ GIAO! +${pts}`,
  crateShort: 'THÙNG LỚN',
  hotShort: 'NÓNG',
  fragileShort: 'DỄ VỠ',
  bumpedShort: 'BỊ VA',
  parcelShort: 'KIỆN HÀNG',
  shopBtn: 'CỬA HÀNG',
  shopAria: 'Mở xưởng xe và vòng quay may mắn [G]',
  shopTitle: 'Xưởng Xe, Phụ Kiện & Vòng Quay [G]',
  steerControlsAria: 'Điều khiển rẽ trái phải',
  steerLeftAria: 'Rẽ trái',
  steerRightAria: 'Rẽ phải',
  leftBtn: 'TRÁI',
  rightBtn: 'PHẢI',
  mobileBoostAria: 'Bật tăng tốc Turbo',
  holdBrakeAria: 'Giữ phanh',
  brakeBtn: 'PHANH',
  stopSub: 'DỪNG',
  holdGasAria: 'Giữ bàn đạp ga để chạy',
  driveBtn: 'CHẠY',
  goArrowSub: 'GA ▲',
  minimapAria: 'Bản đồ GPS dẫn đường bưu tá',
  gpsLabel: 'GPS',
  kmhUnit: 'KM/H',
  stagePausedLabel: (lvl) => `Tạm Dừng Màn ${lvl}`,
  coffeeBreakHeading: 'Giải Lao & Luật Chơi',
  rule1Title: '1. Điều Khiển Tiến & Còi [Q]:',
  rule1Body: (b) => (
    <>
      {b('W / ↑')} Chạy · {b('S / ↓')} Phanh (Không lùi) ·{' '}
      {b('A / ← D / →')} Rẽ · {b('Q')} Còi giúp xe máy bình tĩnh!
    </>
  ),
  rule2Title: '2. Làn Phải, Dốc Nhảy & Trạm Dừng:',
  rule2Body: (b) => (
    <>
      Đi làn phải, phi qua {b('Dốc Nhảy')} vượt cổng cầu và ghé trạm{' '}
      {b('Espresso')} hoặc {b('Sửa Xe')}!
    </>
  ),
  rule3Title: '3. Hồng Tâm & Bưu Kiện [Space]:',
  rule3Body: (b) => (
    <>
      Ném trúng {b('Hồng Tâm Vàng')} nhận +2x Combo, giao túi{' '}
      {b('Giữ Nhiệt')} thật nhanh và phanh khi giao {b('Thùng Lớn')}!
    </>
  ),
  resumeRoute: 'TIẾP TỤC CHẠY',
  garageShopBtn: 'XƯỞNG XE',
  restartStageBtn: 'CHƠI LẠI MÀN',
  welcomeScreenBtn: 'MÀN HÌNH CHÍNH',
  stageResultPrefix: (lvl, district) => `Màn ${lvl} · ${district}`,
  victoryHeading: 'ĐÃ GIAO HẾT BƯU KIỆN!',
  breakdownHeading: 'XE CẦN SỬA CHỮA!',
  timeUpHeading: 'HẾT GIỜ CA TRỰC!',
  starsEarnedAria: (stars) => `Đạt ${stars} trên 3 sao thành tích`,
  timeLeftLabel: 'Giờ Còn Lại',
  deliveriesLabel: 'Đã Giao',
  scoreLabel: 'Điểm Số',
  coinsWonLabel: 'Xu Nhận Được',
  trafficRecordLabel: 'Hồ Sơ Lái Xe:',
  cleanDriving: 'Lái Xe Chuẩn · 0 Vé Phạt',
  ticketsIssued: (n) => `Bị Lập ${n} Vé Phạt`,
  spinTokenEarned: ' · +1 Xu Quay Thưởng!',
  nextStageBtn: (nextLvl) => `MÀN TIẾP THEO (MÀN ${nextLvl})`,
  garageAndSpinBtn: 'XƯỞNG & QUAY',
  tryAgainBtn: 'THỬ LẠI',
  shopSubtitle: 'Kho Xe Bưu Tá & Tùy Chỉnh',
  shopHeading: 'XƯỞNG XE',
  coinsAvailableAria: (coins) => `Có sẵn ${coins} xu`,
  freeSpinTokens: (n) => `${n} Lượt Quay Miễn Phí!`,
  shopCategoriesAria: 'Danh mục cửa hàng',
  tabFleet: 'ĐỘI XE GIAO',
  tabToppers: 'PHỤ KIỆN NÓC',
  tabSpin: 'VÒNG QUAY',
  equippedBtn: 'ĐANG DÙNG',
  equipVehicleBtn: 'CHỌN XE NÀY',
  equipTopperBtn: 'GẮN PHỤ KIỆN',
  unlockCoinsBtn: (cost) => `MỞ KHÓA · ${cost} XU`,
  wonPrefix: 'TRÚNG:',
  spinPitch: 'Trúng tới +500 Xu Độc Đắc hoặc Khiên Cản Miễn Phí!',
  spinningBtn: 'ĐANG QUAY...',
  freeTokenSpinBtn: (n) => `QUAY MIỄN PHÍ (${n})`,
  spinWheelBtn: (cost) => `QUAY THƯỞNG · ${cost} XU`,
  backToShiftBtn: 'QUAY LẠI CA TRỰC',
  questsSubtitle: 'Bảng Nhiệm Vụ & Cẩm Nang',
  questsHeading: 'NHIỆM VỤ CA TRỰC',
  claimRewardBtn: (coins) => `NHẬN +${coins}`,
  handbookDrivingTitle: 'Lái Xe & Còi [Q]:',
  handbookDrivingBody: (b) => (
    <>
      Đi đúng {b('Làn Phải')}, tuân thủ đèn đỏ (hoặc ăn{' '}
      {b('Ngọc Sóng Xanh')}), và bấm còi {b('[Q]')} để làm dịu xe máy &amp; gọi
      đàn vịt qua đường!
    </>
  ),
  handbookParcelsTitle: 'Bưu Kiện & Hồng Tâm:',
  handbookParcelsBody: (b) => (
    <>
      Thả vào {b('Hồng Tâm Vàng')} nhận +2x Combo! Giao túi{' '}
      {b('Giữ Nhiệt')} thật nhanh, phanh trước khi hạ {b('Thùng Lớn')}, và ghé{' '}
      {b('Xưởng Sửa Xe')} để hồi Giáp + Khiên!
    </>
  ),
  resumeShiftBtn: 'TIẾP TỤC CA TRỰC',
};

const DISTRICT_VI: Record<string, string> = {
  'Winding Canal Harbor': 'Cảng Kênh Đào Quanh Co',
  'Twin-River Archipelago': 'Quần Đảo Song Giang',
  'Old Town Moat & Spires': 'Phố Cổ Hào Nước & Tháp Nhọn',
  'Serpentine Port District': 'Khu Cảng Uốn Lượn',
  'Sakura Quay & Bridges': 'Bến Anh Đào & Cầu Gỗ',
  'Grand Citadel Canals': 'Kênh Thành Cổ Hùng Vĩ',
  'Harborfront Labyrinth': 'Mê Cung Bến Cảng',
  'Metropolis Island Rush': 'Đảo Đô Thị Nhộn Nhịp',
  'Island Quarter': 'Khu Đảo Cảng',
};

const CUSTOMER_VI: Record<string, string> = {
  Maya: 'Maya',
  'Chef Peppe': 'Đầu Bếp Peppe',
  Leo: 'Leo',
  'Mayor Tock': 'Thị Trưởng Tock',
  'Capt. Marina': 'Thuyền Trưởng Marina',
  Chloe: 'Chloe',
  Hana: 'Hana',
  Mateo: 'Mateo',
  Yuki: 'Yuki',
  'All Delivered!': 'Đã Giao Xong!',
};

const PARCEL_VI: Record<string, string> = {
  'Matcha Pocket Tin': 'Hộp Trà Matcha Nhỏ',
  'Piping-Hot Brick Pizza': 'Pizza Nướng Nóng Hổi',
  'Heavy Vinyl Turntable Crate': 'Thùng Đĩa Than Cồng Kềnh',
  'Clocktower Brass Seal': 'Ấn Đồng Tháp Đồng Hồ',
  'Harbor Brass Compass': 'La Bàn Đồng Bến Cảng',
  'Artisan Espresso Machine Crate': 'Thùng Máy Pha Espresso',
  'Glass Botanical Terrarium': 'Bình Thủy Tinh Cây Cảnh',
  'Sizzling Ramen Bento': 'Hộp Ramen Nóng Sốt',
  'Tiered Wedding Cake Box': 'Hộp Bánh Cưới Nhiều Tầng',
  'Route Complete': 'Hoàn Thành Tuyến',
};

const VEHICLE_VI: Record<VehicleId, { name: string; tagline: string }> = {
  [VehicleId.ClassicVan]: {
    name: 'Xe Tải Bưu Kiện Cổ Điển',
    tagline: 'Lái cân bằng · 3 Giáp Thân Xe',
  },
  [VehicleId.KeiTruck]: {
    name: 'Xe Kei Kem Bạc Hà',
    tagline: 'Ôm cua 90° cực gắt · +12% Tăng Tốc',
  },
  [VehicleId.VespaTrike]: {
    name: 'Xe Ba Gác Espresso Siêu Tốc',
    tagline: '+14% Tốc Tối Đa · +1.6m Tầm Ném',
  },
  [VehicleId.ArmoredVan]: {
    name: 'Xe Tải Hạng Nặng Bọc Thép',
    tagline: '5 Giáp Thân Xe · Giảm Xóc Hàng Dễ Vỡ',
  },
};

const TOPPER_VI: Record<TopperId, { name: string; tagline: string }> = {
  [TopperId.Beacon]: {
    name: 'Đèn Hiệu Giao Hàng Hổ Phách',
    tagline: 'Đèn nóc tiêu chuẩn của bưu tá',
  },
  [TopperId.RubberDuck]: {
    name: 'Vịt Trưởng Quackers',
    tagline: 'Vịt vàng may mắn trên mui xe',
  },
  [TopperId.EspressoCup]: {
    name: 'Cốc Espresso Khổng Lồ',
    tagline: 'Biển hiệu cà phê xoay tròn',
  },
  [TopperId.PartyBalloons]: {
    name: 'Chùm Bóng Bay Lễ Hội',
    tagline: 'Bóng bay pastel bồng bềnh',
  },
};

const QUEST_VI: Record<QuestKind, string> = {
  bullseye_drops: 'Ném Trúng Hồng Tâm 3 Lần',
  express_tosses: 'Hoàn Thành 4 Cú Ném Nhanh',
  pitstops_used: 'Ghé 2 Trạm Cà Phê hoặc Sửa Xe',
  near_misses: 'Thực Hiện 3 Pha Lách Xe An Toàn',
  clean_deliveries: 'Giao 5 Kiện Không Bị Phạt',
};

const SPIN_SLICE_VI: Record<number, { label: string; detail: string }> = {
  0: { label: '+150 Xu', detail: 'Túi Tiền Bo Bưu Tá' },
  1: { label: 'Khiên Cản Xe', detail: 'Khiên Miễn Phí Ca Sau + 80 Xu' },
  2: { label: '+300 Xu', detail: 'Thưởng Tuyến Siêu Tốc' },
  3: { label: '+180 Xu', detail: 'Tiền Thưởng Tem Cảng' },
  4: { label: '+500 ĐỘC ĐẮC!', detail: 'Két Vàng Điều Phối' },
  5: { label: 'Khiên + 200', detail: 'Khởi Đầu Bọc Thép' },
};

const BANNER_LABEL_VI: Record<string, string> = {
  'Rocket Start!': 'Xuất Phát Tên Lửa!',
  'Early Gas Sputter!': 'Đạp Ga Quá Sớm!',
  'Honk! Scooters Calmed!': 'Bíp! Xe Máy Đã Nhường!',
  'Quack! Ducks Hurrying!': 'Quạc! Đàn Vịt Đi Nhanh Hơn!',
  'Wrong-Way Ticket!': 'Phạt Đi Ngược Chiều!',
  'Red-Light Ticket!': 'Phạt Vượt Đèn Đỏ!',
  'Canal Ramp Jump!': 'Bay Qua Cầu Kênh!',
  'Green-Wave Transponder!': 'Bộ Phát Sóng Đèn Xanh!',
  'Shock-Absorber Saved Cargo!': 'Giảm Xóc Đã Cứu Hàng!',
  'Shock-Absorber Saved Fragile!': 'Giảm Xóc Bảo Vệ Hàng Dễ Vỡ!',
  'Espresso Boost!': 'Tăng Lực Espresso!',
  'Wrench Pit-Stop!': 'Trạm Sửa Xe Cờ Lê!',
  'Polite Duck Yield!': 'Nhường Đường Cho Vịt!',
  'Beat Zoomy Blitz!': 'Vượt Mặt Zoomy Blitz!',
  'Bumper Shield Saved You!': 'Khiên Cản Đã Cứu Bạn!',
  'Slipstream Near-Miss!': 'Lách Xe Siêu Đỉnh!',
  'Stage Complete!': 'Hoàn Thành Màn Chơi!',
  'Boomerang Rush Bonus!': 'Thưởng Giao Quay Đầu!',
  'Bullseye Perfect Toss!': 'Ném Hồng Tâm Tuyệt Đỉnh!',
  'Piping-Hot Express!': 'Giao Nhanh Nóng Hổi!',
  'VIP Priority Bonus!': 'Thưởng Khách VIP Ưu Tiên!',
  'Heavy Crate Unloaded!': 'Đã Hạ Thùng Hàng Nặng!',
  'Pristine Fragile Bonus!': 'Thưởng Hàng Dễ Vỡ Nguyên Vẹn!',
  'Express Toss!': 'Cú Ném Siêu Tốc!',
  'Curbside Drop!': 'Giao Hàng Ven Đường!',
  'Clang! Drawbridge Gate!': 'Keng! Cổng Cầu Quay!',
  'Wall Crash!': 'Đâm Tường!',
  'Curb Bonk!': 'Cạ Vỉa Hè!',
  'Prop Bonk!': 'Đụng Vật Cản!',
  'Kiosk Bumper Tap!': 'Chạm Quầy Cà Phê!',
  'Garage Post Bump!': 'Chạm Trạm Sửa Xe!',
  'Traffic Fender-Bender!': 'Va Quẹt Xe Cộ!',
  'Minibus Crash!': 'Đâm Xe Buýt Nhỏ!',
  'Scooter Fender-Bender!': 'Va Quẹt Xe Máy!',
  'Traffic Crash!': 'Tai Nạn Giao Thông!',
  'Bumped Zoomy Blitz!': 'Húc Trúng Zoomy Blitz!',
  'Kei Truck · Bullseye Rush!': 'Xe Kei · Lao Tới Hồng Tâm!',
  'Zippy Trike · Canal Stunt!': 'Xe Ba Gác · Bay Qua Kênh!',
  'Step-Van · Rush-Hour Clash!': 'Xe Tải · Đột Phá Giờ Cao Điểm!',
  'Final Parcel · Stage Finale!': 'Kiện Cuối · Về Đích!',
};

const BANNER_DETAIL_VI: Record<string, string> = {
  'Hold Gas on "1" Next Time!': 'Lần Sau Giữ Ga Ở Số "1" Nhé!',
  'Friendly Musical Horn': 'Còi Nhạc Thân Thiện',
  '+80 pts · Air Stunt!': '+80 điểm · Nhào Lộn Trên Không!',
  '+75 pts · Signals Cleared 7.5s': '+75 điểm · Thông Đèn Xanh 7.5s',
  'Step-Van Heavy Suspension': 'Hệ Thống Treo Xe Hạng Nặng',
  'Wait for Bridge or Hit Ramp!': 'Chờ Cầu Hoặc Nhảy Dốc!',
  'Bumper Rebound!': 'Nảy Cản Xe!',
  '+65 pts · +3s & Full Turbo': '+65 điểm · +3s & Đầy Turbo',
  '+1 Hull HP & Bumper Shield': '+1 Giáp & Khiên Cản Xe',
  'Hull Repaired & Bumper Shield Ready!': 'Đã Sửa Xe & Sẵn Sàng Khiên!',
  '+95 pts · +30 Coins': '+95 điểm · +30 Xu',
  '+250 pts · +75 Bonus Coins': '+250 điểm · +75 Xu Thưởng',
  'Combo & Hull Preserved': 'Giữ Nguyên Combo & Giáp Xe',
  'Trading Paint with Rival!': 'Va Chạm Với Đối Thủ!',
  'Solid Bumper Bounce!': 'Va Chạm Bật Cản!',
  'All Parcels Delivered!': 'Đã Giao Hết Bưu Kiện!',
  'Curbside Toss & 2x Fever Showcase': 'Ném Hàng & Combo 2x Bùng Nổ',
  'Lining Up on Yellow Jump Ramp!': 'Lấy Đà Lên Dốc Nhảy Vàng!',
  '3D Traffic Impact & Shield Pit-Stop': 'Va Chạm Xe Cộ & Trạm Sửa Khiên',
  'Delivering Last Package!': 'Đang Giao Kiện Hàng Cuối!',
};

export function translateDistrict(name: string, lang: Language): string {
  if (lang === 'en') return name;
  return DISTRICT_VI[name] ?? name;
}

export function translateCustomer(name: string, lang: Language): string {
  if (lang === 'en') return name;
  return CUSTOMER_VI[name] ?? name;
}

export function translateParcel(label: string, lang: Language): string {
  if (lang === 'en') return label;
  return PARCEL_VI[label] ?? label;
}

export function translateVehicle(
  id: VehicleId,
  fallbackName: string,
  fallbackTagline: string,
  lang: Language,
): { name: string; tagline: string } {
  if (lang === 'en') return { name: fallbackName, tagline: fallbackTagline };
  return VEHICLE_VI[id] ?? { name: fallbackName, tagline: fallbackTagline };
}

export function translateTopper(
  id: TopperId,
  fallbackName: string,
  fallbackTagline: string,
  lang: Language,
): { name: string; tagline: string } {
  if (lang === 'en') return { name: fallbackName, tagline: fallbackTagline };
  return TOPPER_VI[id] ?? { name: fallbackName, tagline: fallbackTagline };
}

export function translateQuestTitle(
  kind: QuestKind,
  fallbackTitle: string,
  lang: Language,
): string {
  if (lang === 'en') return fallbackTitle;
  return QUEST_VI[kind] ?? fallbackTitle;
}

export function translateSpinSlice(
  index: number,
  fallbackLabel: string,
  fallbackDetail: string,
  lang: Language,
): { label: string; detail: string } {
  if (lang === 'en') return { label: fallbackLabel, detail: fallbackDetail };
  return SPIN_SLICE_VI[index] ?? { label: fallbackLabel, detail: fallbackDetail };
}

export function translateBanner(
  label: string,
  detail: string,
  lang: Language,
): { label: string; detail: string } {
  if (lang === 'en') return { label, detail };
  const nextLabel = BANNER_LABEL_VI[label] ?? label;
  let nextDetail = BANNER_DETAIL_VI[detail];
  if (!nextDetail) {
    if (detail.includes('Van Hull')) {
      nextDetail = detail.replace('Van Hull', 'Giáp Xe');
    } else if (detail.includes('Turbo Launch!')) {
      nextDetail = detail
        .replace('pts', 'điểm')
        .replace('Turbo Launch!', 'Phóng Turbo!');
    } else if (detail.includes('+Turbo Charge')) {
      nextDetail = detail
        .replace('pts', 'điểm')
        .replace('+Turbo Charge', '+Nạp Turbo');
    } else if (detail.includes('Coins')) {
      nextDetail = detail.replace('pts', 'điểm').replace('Coins', 'Xu');
    } else if (detail.includes('pts')) {
      nextDetail = detail.replace('pts', 'điểm');
    } else {
      nextDetail = detail;
    }
  }
  return { label: nextLabel, detail: nextDetail };
}

interface I18nContextValue {
  lang: Language;
  t: TranslationPack;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  t: EN_PACK,
  setLang: () => {},
  toggleLang: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(loadInitialLanguage);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'vi' : 'en'));
  }, []);

  const t = lang === 'vi' ? VI_PACK : EN_PACK;

  return (
    <I18nContext.Provider value={{ lang, t, setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
