import type { ContentVideo } from './content'

/**
 * Nagrania wbudowane w aplikację, żeby lista była dostępna od pierwszego uruchomienia.
 * Aktualizacja materiałów podmienia ją na wersję z repozytorium.
 * Filmy zostają na YouTube i są odtwarzane oficjalnym odtwarzaczem — niczego nie kopiujemy.
 */
export const BUNDLED_VIDEOS: ContentVideo[] = [
  {
    id: 'StUFl7Ktkik',
    title: 'WE.1. Wprowadzenie do elektrotechniki, część 1.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=StUFl7Ktkik',
    category: 'PE',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-09-16'
  },
  {
    id: 'edskCSCBXHM',
    title: 'WE.2. Wprowadzenie do elektrotechniki, część 2.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=edskCSCBXHM',
    category: 'PE',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-09-18'
  },
  {
    id: 'sFfg7k_VFOw',
    title: 'MiUE.1. Maszyny i urządzenia elektryczne. Urządzenia elektryczne, część 1.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=sFfg7k_VFOw',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-09-23'
  },
  {
    id: 'i5D-5dgdIVc',
    title:
      'MiUE.2. Urządzenia c.d: Przekaźniki bistabilne. Wyłączniki nadprądowe. Wyłączniki różnicowo-prądowe.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=i5D-5dgdIVc',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-09-25'
  },
  {
    id: 'u-RJVm9mGOQ',
    title: 'MiUE.3. Przekaźniki, ograniczniki, liczniki, styczniki, wyłączniki. Układy połączeń styczników.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=u-RJVm9mGOQ',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-09-30'
  },
  {
    id: '4F9HBXiG_gg',
    title: 'MiUE.4. Sterowniki oświetlenia, Przekaźniki, Ograniczniki poboru mocy.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=4F9HBXiG_gg',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-02'
  },
  {
    id: 'zzBcPYTRsnU',
    title: 'MiUE.5. Technika świetlna.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=zzBcPYTRsnU',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-07'
  },
  {
    id: '1mTbquZs8IA',
    title: 'RT-el.1. Rysunek techniczny elektryczny, część 1.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=1mTbquZs8IA',
    category: 'SCH',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-09'
  },
  {
    id: 'ON3_a6zdZeI',
    title: 'MiUE.6 Oświetlenie, wpływ na zdrowie człowieka. Oświetlenie awaryjne, uliczne i na obsz. kolejowych',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=ON3_a6zdZeI',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-14'
  },
  {
    id: 'U3ahL2lv48o',
    title: 'RTel.2. Rodzaje rysunku elektrycznego. Czytanie schematów elektrycznych.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=U3ahL2lv48o',
    category: 'SCH',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-16'
  },
  {
    id: 'bnp9dpwNH3Y',
    title: 'MiUE.7. Pytania z egzaminu pisemnego.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=bnp9dpwNH3Y',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-21'
  },
  {
    id: 'KNjTq6RFuno',
    title: 'RTel.3. Rysunek techniczny elektryczny, część 3.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=KNjTq6RFuno',
    category: 'SCH',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-23'
  },
  {
    id: 'PSWafcDY_to',
    title: 'MiUE.8. Pytania z egzaminu pisemnego, część 2.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=PSWafcDY_to',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-28'
  },
  {
    id: 'p0oSKgDlaeM',
    title: 'RT.4. Rysunek techniczny maszynowy.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=p0oSKgDlaeM',
    category: 'SCH',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-10-30'
  },
  {
    id: 'ZUR7O-3vT94',
    title: 'MiUE.9. Urządzenia elektryczne, część 9.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=ZUR7O-3vT94',
    category: 'URZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-04'
  },
  {
    id: '25l0p-KrkQI',
    title: 'WODOR.1. Technologie wodorowe, część 1.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=25l0p-KrkQI',
    category: 'Technologie wodorowe',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-04'
  },
  {
    id: 'uArVo48bP5U',
    title: 'WODOR.2. Technologie wodorowe, część 2.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=uArVo48bP5U',
    category: 'Technologie wodorowe',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-05'
  },
  {
    id: 'yZOo2PbPonM',
    title: 'BHP.1. Bezpieczeństwo i higiena pracy, część 1.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=yZOo2PbPonM',
    category: 'BHP',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-06'
  },
  {
    id: 'tcxx4cDbWD4',
    title:
      'BHP.2. Ergonomia. Zagrożenia w środowisku pracy. Ocena ryzyka. Wypadki w pracy i choroby zawodowe.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=tcxx4cDbWD4',
    category: 'BHP',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-13'
  },
  {
    id: 'BfINAhxI8Mc',
    title: 'BHP.3. Prace na wysokości. Kwalifikowana Pierwsza Pomoc.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=BfINAhxI8Mc',
    category: 'BHP',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-20'
  },
  {
    id: 'j55YiwqbVfc',
    title: 'BHP.4. Pierwsza Pomoc, część 2.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=j55YiwqbVfc',
    category: 'BHP',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-27'
  },
  {
    id: 'iz4uLn_wf6w',
    title: 'MiUE.10. Maszyny elektryczne, część 1. Maszyny indukcyjne.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=iz4uLn_wf6w',
    category: 'MASZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-18'
  },
  {
    id: '5bnyVWamMx8',
    title: 'MiUE.11. Maszyny elektryczne, część 2. Silniki indukcyjne.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=5bnyVWamMx8',
    category: 'MASZ',
    note: '',
    group: 'wyklady',
    durationMin: 0,
    date: '2026-11-25'
  },
  {
    id: 'zz2j6MayglM',
    title: 'cz.1 Instalacje elektryczne - kurs elektryk - Złączki instalacyjne, montaż wyłącznika RCD',
    channel: 'technik elektryk',
    url: 'https://www.youtube.com/watch?v=zz2j6MayglM',
    // wolne tagowanie tekstem, nie z taksonomii CATEGORIES — categoryName()
    // zwraca nieznany id bez zmian, więc badge pokaże dokładnie ten tekst
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: ''
  },
  {
    id: 'l0ubyk-ltMs',
    title: 'M-EP.1. Montaż instalacji, maszyn i urządzeń elektrycznych, część 1. Połączenia elektryczne.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=l0ubyk-ltMs',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-09-21'
  },
  {
    id: 'enb8RibdbQE',
    title: 'M-EP.2. Podłączanie zabezpieczenia różnicowoprądowego i nadprądowego obwodu oświetlenia.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=enb8RibdbQE',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-10-05'
  },
  {
    id: 'l91k2itqHcQ',
    title: 'M-EP.3. Podłączanie gniazda i pomiar prądu miernikiem cęgowym.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=l91k2itqHcQ',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-10-19'
  },
  {
    id: 'CopOclc-Wtc',
    title: 'M-EP.4. Podłączenie wyłączników różnicowoprądowych.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=CopOclc-Wtc',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-11-02'
  },
  {
    id: '17yrfXh7qjE',
    title: 'M-EP.5. Wyłączniki RCD i zanik przewodu neutralnego.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=17yrfXh7qjE',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-11-09'
  },
  {
    id: 'wTXnlZdFAns',
    title: 'M-EP.6. Łączniki schodowe.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=wTXnlZdFAns',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-11-16'
  },
  {
    id: 'yu874PXmna0',
    title: 'M-EP.7. Łączniki schodowe i krzyżowe – działanie, montaż i planowanie instalacji oświetleniowej.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=yu874PXmna0',
    category: 'Montaż instalacji',
    note: '',
    group: 'montaz',
    durationMin: 0,
    date: '2026-11-23'
  },

  // Akademia Sukcesu Zawodowego — kompetencje miękkie, poza taksonomią elektryczną,
  // dlatego bez kategorii i w osobnej grupie „Dodatkowe".
  {
    id: 'BLXrpHIQmec',
    title: 'ASZ.1. Postawa proaktywna',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/BLXrpHIQmec',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 43,
    date: ''
  },
  {
    id: 'Em4R4FD8SCM',
    title: 'ASZ.2. Dwie składowe sukcesu',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/Em4R4FD8SCM',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 40,
    date: ''
  },
  {
    id: '_c-NiCs0I5w',
    title: 'ASZ.3. Potęga motywacji',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/_c-NiCs0I5w',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 44,
    date: ''
  },
  {
    id: '-sP9PN9Pc_Y',
    title: 'ASZ.4. Efektywne wytyczanie celów',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/-sP9PN9Pc_Y',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 60,
    date: ''
  },
  {
    id: 'n7BHYkA0VnE',
    title: 'ASZ.5. Organizacja czasu pracy',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/n7BHYkA0VnE',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 46,
    date: ''
  },
  {
    id: 'Gw7UP5sgoz8',
    title: 'ASZ.6. Zarządzanie priorytetami',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/Gw7UP5sgoz8',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 40,
    date: ''
  },
  {
    id: 'osDxitZW8Ys',
    title: 'ASZ.7. Zarządzanie emocjami',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/osDxitZW8Ys',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 40,
    date: ''
  },
  {
    id: 'aw8LTazB9lU',
    title: 'ASZ.8. Potencjał osobowości',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/aw8LTazB9lU',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 30,
    date: ''
  },
  {
    id: '4m8ccND4vf8',
    title: 'ASZ.9. Osobowość, a sukces',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/4m8ccND4vf8',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 39,
    date: ''
  },
  {
    id: '-OmioQoBY0I',
    title: 'ASZ.10. Indywidualny potencjał',
    channel: 'Krzysztof Gnyra',
    url: 'https://youtu.be/-OmioQoBY0I',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 43,
    date: ''
  },
  {
    id: 'wVu2jdGVnhk',
    title: 'Webinary RST',
    channel: 'RST - uziemienia i ochrona przed przepięciami',
    url: 'https://www.youtube.com/watch?v=wVu2jdGVnhk',
    category: 'POZ',
    note: '',
    group: 'dodatkowe',
    durationMin: 0,
    date: ''
  },
  {
    id: '3PznIAOQn3E',
    title: 'Spotkanie inauguracyjne',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=3PznIAOQn3E',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 0,
    date: ''
  },
  {
    id: '5eoIz7g0L2U',
    title: 'LinkedIn i Twoja przyszłość zawodowa – jak budować profil, kompetencje i przewagę na rynku pracy?',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=5eoIz7g0L2U',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 0,
    date: '2026-10-06'
  },
  {
    id: 'lmtsaCMSNYc',
    title: '#2. Rynek pracy się zmienia – jak zadbać o swoją zawodową przyszłość?',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=lmtsaCMSNYc',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 0,
    date: '2026-10-13'
  },
  {
    id: 'Vov6VKYNeV8',
    title: '#3. Jak nie odpuścić? Motywacja i wytrwałość w realizacji celu.',
    channel: 'Krzysztof Gnyra',
    url: 'https://www.youtube.com/watch?v=Vov6VKYNeV8',
    category: '',
    note: '',
    group: 'dodatkowe',
    durationMin: 0,
    date: '2026-10-20'
  }
]
