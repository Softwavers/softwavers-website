// Every sentence on the site lives here twice: `el` (Greek, the default) and `en`.
// Edit both blocks when you change something.

export type Lang = 'el' | 'en'

export const site = {
  // TODO: placeholder. Replace with the studio's real address before publishing.
  email: 'hello@softwavers.example',
  github: 'https://github.com/Softwavers',
}

export type Job = {
  no: string
  client: string
  kind: string
  years: string
  stack: string
  asked: string
  built: string[]
  note: string
  image: { src: string; alt: string; fit: 'cover' | 'contain'; position?: string; bg?: string }
}

type Copy = {
  nav: { work: string; method: string; contact: string; langLabel: string }
  hero: {
    kicker: string
    before: string
    parish: string
    sep1: string
    candles: string
    sep2: string
    couple: string
    after: string
    tail: string
    lede: string
    cta: string
    secondary: string
    caption: string
    photoAlt: string
  }
  ledger: {
    title: string
    intro: string
    cols: { no: string; client: string; kind: string; years: string }
    asked: string
    built: string
    stack: string
    open: string
    close: string
  }
  jobs: Job[]
  method: { title: string; steps: { title: string; body: string }[] }
  trades: { title: string; intro: string; items: { name: string; detail: string }[] }
  contact: { title: string; body: string; emailLabel: string; github: string }
  footer: { place: string }
}

const yearNow = '2026'

export const copy: Record<Lang, Copy> = {
  el: {
    nav: { work: 'Δουλειές', method: 'Πώς δουλεύουμε', contact: 'Επικοινωνία', langLabel: 'Γλώσσα' },
    hero: {
      kicker: 'Στούντιο λογισμικού · Κύπρος',
      before: 'Λογισμικό για ',
      parish: 'την ενορία',
      sep1: ', ',
      candles: 'το εργαστήρι κεριών',
      sep2: ' και ',
      couple: 'το ζευγάρι που παντρεύεται',
      after: '.',
      tail: 'Μετά, για τη δική σας δουλειά.',
      lede:
        'Η Softwavers είναι ένα μικρό στούντιο λογισμικού στην Κύπρο. Φτιάχνουμε ιστοσελίδες και εφαρμογές για τοπικές επιχειρήσεις και κοινότητες, στα ελληνικά και στα αγγλικά, και τις παραδίδουμε έτσι ώστε να τις κρατάτε εσείς, χωρίς να μας χρειάζεστε για κάθε αλλαγή.',
      cta: 'Πείτε μας τι χρειάζεστε',
      secondary: 'Δείτε τις δουλειές',
      caption: 'Αρ. 002 · Ο παλιός ναός της Μεταμορφώσεως, Σωτήρα Αμμοχώστου. Από την ιστοσελίδα της ενορίας.',
      photoAlt: 'Ο παλιός ναός της Μεταμορφώσεως του Σωτήρος στη Σωτήρα, με το πέτρινο καμπαναριό και τις καμάρες.',
    },
    ledger: {
      title: 'Βιβλίο εργασιών',
      intro:
        'Τρεις δουλειές, με δικά μας λόγια: τι μας ζήτησαν, τι φτιάξαμε και τι διαχειρίζονται μόνοι τους σήμερα.',
      cols: { no: 'Αρ.', client: 'Πελάτης', kind: 'Τι είναι', years: 'Έτος' },
      asked: 'Τι ζήτησαν',
      built: 'Τι φτιάξαμε',
      stack: 'Με τι',
      open: 'Άνοιγμα',
      close: 'Κλείσιμο',
    },
    jobs: [
      {
        no: '001',
        client: 'Honeymooners',
        kind: 'Εφαρμογή για iOS, Android και web',
        years: '2025–',
        stack: 'Flutter · Appwrite · Stripe',
        asked:
          'Ένα ζευγάρι που ετοιμάζει γάμο κρατά τους καλεσμένους σε μια σημείωση, τον προϋπολογισμό σε άλλη και τα τραπέζια σε χαρτί. Η ιδέα: όλα μαζί, και στα δύο κινητά.',
        built: [
          'Λίστα καλεσμένων με απαντήσεις (RSVP) και διατροφικές προτιμήσεις',
          'Πλάνο τραπεζιών όπου σέρνετε τους καλεσμένους στη θέση τους',
          'Προϋπολογισμός ανά κατηγορία, λίστες εργασιών, αντίστροφη μέτρηση',
          'Συνδρομές μέσω Stripe και App Store',
          'Ξεχωριστή πύλη για επαγγελματίες του γάμου',
        ],
        note: 'Ένας κώδικας για iOS, Android, web και υπολογιστή.',
        image: {
          src: '/work/honeymooners-rings.png',
          alt: 'Το σήμα του Honeymooners: δύο βέρες και μια καρδιά.',
          fit: 'contain',
          bg: '#FFFFFF',
        },
      },
      {
        no: '002',
        client: 'Ενορία Σωτήρας',
        kind: 'Ιστοσελίδα ενορίας',
        years: '2025–26',
        stack: 'React · TypeScript · Vite',
        asked:
          'Η Ενορία Μεταμορφώσεως του Σωτήρος στη Σωτήρα Αμμοχώστου ήθελε ένα σπίτι στο διαδίκτυο για τις ανακοινώσεις της και για την ιστορία των εκκλησιών και των ξωκλησιών του χωριού.',
        built: [
          'Ανακοινώσεις και νέα της ενορίας',
          'Μια σελίδα για κάθε ναό και ξωκλήσι, με παλιές και νέες φωτογραφίες',
          'Επικοινωνία με την ενορία',
          'Φωτογραφίες σμικρυμένες ώστε η σελίδα να ανοίγει γρήγορα στο κινητό',
        ],
        note: 'Ήρεμη, ευανάγνωστη, πρώτα για το κινητό.',
        image: {
          src: '/work/sotira-church.jpg',
          alt: 'Ο ναός της Μεταμορφώσεως του Σωτήρος στη Σωτήρα, με τους δύο κεραμιδένιους τρούλους και τα μπλε σταυρωτά παράθυρα.',
          fit: 'cover',
          position: '50% 40%',
        },
      },
      {
        no: '003',
        client: 'CreAte by Costa',
        kind: 'Κατάλογος χειροποίητων κεριών',
        years: yearNow,
        stack: 'Astro · GitHub Pages',
        asked:
          'Το CreAte by Costa φτιάχνει κεριά στο χέρι και τα πουλά μέσα από το Instagram. Χρειαζόταν έναν κατάλογο για όλη τη συλλογή, χωρίς πληρωμές online και χωρίς μηνιαία συνδρομή.',
        built: [
          'Δίγλωσσος κατάλογος, ελληνικά και αγγλικά',
          'Καλάθι που στέλνει την παραγγελία με μήνυμα στο Instagram ή με email',
          'Σελίδα διαχείρισης: προϊόντα, τιμές και φωτογραφίες αλλάζουν από το κινητό',
          'Στατική ιστοσελίδα, χωρίς server και χωρίς κόστος φιλοξενίας',
        ],
        note: 'Κάθε παραγγελία επιβεβαιώνεται προσωπικά από το μαγαζί.',
        image: {
          src: '/work/costa-shop.jpg',
          alt: 'Η αρχική σελίδα του CreAte by Costa: «Άναψε μια μικρή στιγμή μαγείας», με εικονογραφήσεις από κεριά.',
          fit: 'cover',
          position: '0% 50%',
        },
      },
    ],
    method: {
      title: 'Πώς τρέχει μια δουλειά',
      steps: [
        {
          title: 'Πρώτα ακούμε',
          body: 'Μας δείχνετε πώς δουλεύετε σήμερα: το τετράδιο με τις παραγγελίες, τα μηνύματα, τις φωτογραφίες στο κινητό. Ξεκινάμε από εκεί, όχι από ένα έτοιμο πρότυπο.',
        },
        {
          title: 'Το βλέπετε νωρίς',
          body: 'Από νωρίς έχετε μια σελίδα που δουλεύει, στο δικό σας κινητό, όχι εικόνες σε PDF. Τη δοκιμάζετε όπως θα τη δοκιμάσουν οι πελάτες σας.',
        },
        {
          title: 'Την κρατάτε εσείς',
          body: 'Κείμενα, τιμές και φωτογραφίες τα αλλάζετε μόνοι σας. Μαζί με τη σελίδα παραδίδουμε οδηγίες γραμμένες για ανθρώπους, όχι για προγραμματιστές.',
        },
        {
          title: 'Λίγα πάγια έξοδα',
          body: 'Όπου η δουλειά το επιτρέπει, τη στήνουμε ώστε η φιλοξενία να μην κοστίζει τίποτα. Αν κάτι θέλει συνδρομή, το ξέρετε από την πρώτη μέρα.',
        },
      ],
    },
    trades: {
      title: 'Τι μπορούμε να φτιάξουμε για εσάς',
      intro: 'Τα ίδια εργαλεία, για άλλους ανθρώπους της γειτονιάς.',
      items: [
        { name: 'Κατάλογοι για μαγαζιά και εργαστήρια', detail: 'Παραγγελίες από Instagram ή email, χωρίς προμήθειες σε πλατφόρμες.' },
        { name: 'Ιστοσελίδες για ενορίες, συλλόγους και κοινότητες', detail: 'Ανακοινώσεις, εκδηλώσεις, αρχεία φωτογραφιών.' },
        { name: 'Εφαρμογές για κινητά', detail: 'iOS και Android από έναν κώδικα, με λογαριασμούς και συνδρομές.' },
        { name: 'Σελίδες διαχείρισης', detail: 'Για να αλλάζετε προϊόντα και κείμενα χωρίς να μας τηλεφωνείτε.' },
      ],
    },
    contact: {
      title: 'Γράψτε μας για τη δουλειά σας.',
      body: 'Πείτε μας τι κάνετε, πώς παίρνετε παραγγελίες ή μιλάτε με τον κόσμο σας σήμερα, και τι σας τρώει χρόνο. Απαντάμε εμείς οι ίδιοι, στα ελληνικά ή στα αγγλικά.',
      emailLabel: 'Email',
      github: 'Ο κώδικάς μας στο GitHub',
    },
    footer: { place: 'Κύπρος' },
  },

  en: {
    nav: { work: 'Work', method: 'How we work', contact: 'Contact', langLabel: 'Language' },
    hero: {
      kicker: 'Software studio · Cyprus',
      before: 'Software for ',
      parish: 'the parish',
      sep1: ', ',
      candles: 'the candle maker',
      sep2: ' and ',
      couple: 'the couple getting married',
      after: '.',
      tail: 'Next, for your own trade.',
      lede:
        'Softwavers is a small software studio in Cyprus. We build websites and apps for local businesses and communities, in Greek and English, and hand them over so you can run them yourself, without calling us for every change.',
      cta: 'Tell us what you need',
      secondary: 'See the work',
      caption: 'No. 002 · The old Church of the Transfiguration, Sotira, Famagusta. From the parish website.',
      photoAlt: 'The old Church of the Transfiguration of the Saviour in Sotira, with its stone bell tower and arcade.',
    },
    ledger: {
      title: 'The work book',
      intro: 'Three jobs in our own words: what they asked for, what we built, and what they run themselves today.',
      cols: { no: 'No.', client: 'Client', kind: 'What it is', years: 'Year' },
      asked: 'What they asked for',
      built: 'What we built',
      stack: 'Built with',
      open: 'Open',
      close: 'Close',
    },
    jobs: [
      {
        no: '001',
        client: 'Honeymooners',
        kind: 'App for iOS, Android and the web',
        years: '2025–',
        stack: 'Flutter · Appwrite · Stripe',
        asked:
          'A couple planning a wedding keeps the guest list in one note, the budget in another and the seating plan on paper. The idea: all of it in one place, on both their phones.',
        built: [
          'Guest list with RSVPs and dietary needs',
          'A seating plan where you drag guests to their table',
          'Budget by category, checklists and a countdown',
          'Subscriptions through Stripe and the App Store',
          'A separate portal for wedding vendors',
        ],
        note: 'One codebase for iOS, Android, the web and desktop.',
        image: {
          src: '/work/honeymooners-rings.png',
          alt: 'The Honeymooners mark: two wedding rings and a heart.',
          fit: 'contain',
          bg: '#FFFFFF',
        },
      },
      {
        no: '002',
        client: 'Sotira Parish',
        kind: 'Parish website',
        years: '2025–26',
        stack: 'React · TypeScript · Vite',
        asked:
          'The Parish of the Transfiguration of the Saviour in Sotira, Famagusta wanted a home online for its announcements, and for the history of the village’s churches and chapels.',
        built: [
          'Parish news and announcements',
          'A page for every church and chapel, with old and new photographs',
          'Contact details for the parish',
          'Photos resized so pages open quickly on a phone',
        ],
        note: 'Calm, easy to read, phone first.',
        image: {
          src: '/work/sotira-church.jpg',
          alt: 'The Church of the Transfiguration in Sotira, with two terracotta domes and blue cross-shaped windows.',
          fit: 'cover',
          position: '50% 40%',
        },
      },
      {
        no: '003',
        client: 'CreAte by Costa',
        kind: 'Catalogue for handmade candles',
        years: yearNow,
        stack: 'Astro · GitHub Pages',
        asked:
          'CreAte by Costa makes candles by hand and sells them through Instagram. The shop needed a catalogue for the whole collection, with no online payments and no monthly fees.',
        built: [
          'A bilingual catalogue, Greek and English',
          'A basket that sends the order as an Instagram message or an email',
          'An admin page: products, prices and photos change from a phone',
          'A static site with no server and no hosting bill',
        ],
        note: 'Every order is confirmed personally by the shop.',
        image: {
          src: '/work/costa-shop.jpg',
          alt: 'The CreAte by Costa home page, headed “Light a small moment of magic”, with candle illustrations.',
          fit: 'cover',
          position: '0% 50%',
        },
      },
    ],
    method: {
      title: 'How a job runs',
      steps: [
        {
          title: 'We listen first',
          body: 'You show us how you work today: the order book, the messages, the photos on your phone. We start from there, not from a template.',
        },
        {
          title: 'You see it early',
          body: 'Early on you get a page that works, on your own phone, not pictures in a PDF. You try it the way your customers will.',
        },
        {
          title: 'You keep it',
          body: 'You change the text, prices and photos yourself. With the site we hand over instructions written for people, not for programmers.',
        },
        {
          title: 'Small running costs',
          body: 'Where the job allows it, we set it up so hosting costs nothing. If something needs a subscription, you know on day one.',
        },
      ],
    },
    trades: {
      title: 'What we can make for you',
      intro: 'The same tools, for other people in the neighbourhood.',
      items: [
        { name: 'Catalogues for shops and workshops', detail: 'Orders by Instagram or email, no platform commission.' },
        { name: 'Websites for parishes, clubs and communities', detail: 'Announcements, events, photo archives.' },
        { name: 'Mobile apps', detail: 'iOS and Android from one codebase, with accounts and subscriptions.' },
        { name: 'Admin pages', detail: 'So you can change products and text without phoning us.' },
      ],
    },
    contact: {
      title: 'Write to us about your work.',
      body: 'Tell us what you do, how you take orders or keep in touch with your people today, and what eats your time. We answer ourselves, in Greek or English.',
      emailLabel: 'Email',
      github: 'Our code on GitHub',
    },
    footer: { place: 'Cyprus' },
  },
}
