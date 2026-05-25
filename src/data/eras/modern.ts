import { Battle } from '../../types';

export const modernBattles: Battle[] = [
  {
    id: 'dien_bien_phu',
    name: 'Μάχη του Ντιέν Μπιέν Φου',
    date: '13 Μαρ - 7 Μαΐου 1954',
    year: 1954,
    era: 'Σύγχρονη',
    location: 'Ντιέν Μπιέν Φου, Βιετνάμ',
    description: 'Αποφασιστική ήττα της Γαλλίας από τους Βιετμίνχ, τερματίζοντας τον Α\' Πόλεμο της Ινδοκίνας.',
    strategy: 'Οι Βιετμίνχ (υπό τον Βο Νγκουγιέν Ζιαπ) μετέφεραν κρυφά βαρύ πυροβολικό στα βουνά, βομβαρδίζοντας τη γαλλική βάση στην κοιλάδα.',
    winner: 'Βιέτ Μινχ',
    impact: 'Το τέλος της Γαλλικής αποικιοκρατίας στην Ινδοκίνα και ο διαχωρισμός του Βιετνάμ.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Victory_in_Battle_of_Dien_Bien_Phu.jpg/1280px-Victory_in_Battle_of_Dien_Bien_Phu.jpg',
    mapCoordinates: [21.391, 103.016],
    sideA: { name: 'Βιετμίνχ', commander: 'Βο Νγκουγιέν Ζιαπ', strength: '50.000', casualties: '23.000 (8.000 νεκροί)' },
    sideB: { name: 'Γαλλική Ένωση', commander: 'Κριστιάν ντε Καστρί', strength: '16.000', casualties: '2.200 νεκροί, 10.000 αιχμάλωτοι' }
  },
  {
    id: 'six_day_war',
    name: 'Ο Πόλεμος των Έξι Ημερών',
    date: '5-10 Ιουνίου 1967',
    year: 1967,
    era: 'Σύγχρονη',
    location: 'Μέση Ανατολή (Σινά, Γκολάν, Δ. Όχθη)',
    description: 'Αιφνιδιαστικός, ταχύτατος πόλεμος του Ισραήλ κατά του Αραβικού Συνασπισμού.',
    strategy: 'Το Ισραήλ ξεκίνησε με γενικευμένο, καταστροφικό προληπτικό χτύπημα που αφάνισε τις αραβικές πολεμικές αεροπορίες στο έδαφος.',
    winner: 'Ισραήλ',
    impact: 'Το Ισραήλ τριπλασίασε την έκτασή του (Σινά, Ιερουσαλήμ, Δυτική Όχθη, Γκολάν).',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/6DayWarEnglish.png/1280px-6DayWarEnglish.png',
    mapCoordinates: [30.500, 34.000],
    sideA: { name: 'Ισραήλ', commander: 'Μοσέ Νταγιάν / Γιτζάκ Ράμπιν', strength: '264.000', casualties: '776-983 νεκροί' },
    sideB: { name: 'Αίγυπτος, Συρία, Ιορδανία', commander: 'Γκαμάλ Αμπντέλ Νάσερ', strength: '547.000', casualties: '20.000+ νεκροί' }
  },
  {
    id: 'tet_offensive',
    name: 'Επίθεση του Τετ',
    date: '31 Ιαν - 23 Σεπ 1968',
    year: 1968,
    era: 'Σύγχρονη',
    location: 'Νότιο Βιετνάμ',
    description: 'Μαζική, αιφνιδιαστική επίθεση των Βιετκόνγκ σε 100 πόλεις στο Νότιο Βιετνάμ.',
    strategy: 'Χτύπημα έκπληξη κατά τη βιετναμέζικη πρωτοχρονιά (Tet). Αν και η στρατιωτική ήττα τους ήταν συντριπτική, η επίθεση άλλαξε υπέρ τους την κοινή γνώμη στις ΗΠΑ.',
    winner: 'Στρατιωτικά: ΗΠΑ/Δημοκρατία Βιετνάμ | Πολιτικά/Ηθικά: Βόρειο Βιετνάμ',
    impact: 'Σημείο καμπής. Η κοινή γνώμη στις ΗΠΑ στράφηκε μόνιμα κατά του πολέμου.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Tet_Offensive_map.png/1280px-Tet_Offensive_map.png',
    mapCoordinates: [16.463, 107.590],
    sideA: { name: 'ΗΠΑ & Νότιο Βιετνάμ', commander: 'Ουίλιαμ Ουέστμορλαντ', strength: '1.000.000+', casualties: '4.000 ΗΠΑ / 5.000 Νότιο Β.' },
    sideB: { name: 'Βόρειο Βιετνάμ & Βιετκόνγκ', commander: 'Βο Νγκουγιέν Ζιαπ', strength: '80.000+', casualties: '40.000+ νεκροί' }
  }
];
