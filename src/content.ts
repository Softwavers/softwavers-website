// Every sentence on the site lives here twice: `el` (Greek, the default) and `en`.
// Edit both blocks when you change something.

export type Lang = 'el' | 'en'

export const site = {
  // TODO: placeholder. Replace with the studio's real address before publishing.
  email: 'hello@softwavers.example',
  github: 'https://github.com/Softwavers',
}

export type Service = {
  no: string
  name: string
  forWhom: string
  summary: string
  included: string[]
  tech: string
}

type Copy = {
  meta: { title: string }
  nav: { services: string; method: string; contact: string; langLabel: string }
  hero: {
    kicker: string
    before: string
    websites: string
    sep1: string
    eshops: string
    sep2: string
    apps: string
    after: string
    tail: string
    lede: string
    cta: string
    secondary: string
    ticket: { title: string; rows: { label: string; value: string }[]; note: string }
  }
  services: {
    title: string
    intro: string
    cols: { no: string; service: string; forWhom: string }
    included: string
    tech: string
    open: string
    close: string
    items: Service[]
  }
  method: { title: string; steps: { title: string; body: string }[] }
  extras: { title: string; intro: string; items: { name: string; body: string; points: string[] }[] }
  work: { title: string; intro: string; items: { client: string; what: string; years: string }[] }
  contact: { title: string; body: string; emailLabel: string; github: string }
  footer: { place: string }
}

export const copy: Record<Lang, Copy> = {
  el: {
    meta: { title: 'Softwavers · Ιστοσελίδες, e-shop και εφαρμογές για επιχειρήσεις σε Κύπρο και Ελλάδα' },
    nav: { services: 'Υπηρεσίες', method: 'Πώς δουλεύουμε', contact: 'Επικοινωνία', langLabel: 'Γλώσσα' },
    hero: {
      kicker: 'Στούντιο λογισμικού · Κύπρος',
      before: 'Φτιάχνουμε ',
      websites: 'ιστοσελίδες',
      sep1: ', ',
      eshops: 'e-shop',
      sep2: ' και ',
      apps: 'εφαρμογές',
      after: ' για επιχειρήσεις σε Κύπρο και Ελλάδα.',
      tail: 'Σχεδιασμός, κατασκευή, και φροντίδα μετά την παράδοση.',
      lede:
        'Η Softwavers είναι στούντιο λογισμικού στην Κύπρο. Σχεδιάζουμε και χτίζουμε ό,τι χρειάζεται η επιχείρησή σας στο διαδίκτυο, στα ελληνικά και στα αγγλικά, και μένουμε δίπλα σας αφού βγει online.',
      cta: 'Πείτε μας τι χρειάζεστε',
      secondary: 'Δείτε τις υπηρεσίες',
      ticket: {
        title: 'Νέα εργασία',
        rows: [
          { label: 'Πελάτης', value: 'Η επιχείρησή σας' },
          { label: 'Υπηρεσία', value: 'Ιστοσελίδα · e-shop · εφαρμογή' },
          { label: 'Γλώσσες', value: 'Ελληνικά, αγγλικά' },
          { label: 'Ξεκινά με', value: 'Ένα email' },
        ],
        note: 'Τη συμπληρώνουμε μαζί.',
      },
    },
    services: {
      title: 'Τι φτιάχνουμε',
      intro: 'Τέσσερα είδη δουλειάς. Ανοίξτε το καθένα για να δείτε τι περιλαμβάνει.',
      cols: { no: 'Αρ.', service: 'Υπηρεσία', forWhom: 'Για ποιον' },
      included: 'Τι περιλαμβάνει',
      tech: 'Με τι το χτίζουμε',
      open: 'Άνοιγμα',
      close: 'Κλείσιμο',
      items: [
        {
          no: '01',
          name: 'Ιστοσελίδες',
          forWhom: 'Επιχειρήσεις, επαγγελματίες, οργανισμοί',
          summary:
            'Μια ιστοσελίδα που λέει καθαρά τι κάνετε, ανοίγει γρήγορα στο κινητό και φέρνει τον επισκέπτη ένα βήμα πιο κοντά στο να σας πάρει τηλέφωνο.',
          included: [
            'Σχέδιο στα μέτρα της επιχείρησής σας, όχι έτοιμο θέμα',
            'Ελληνικά και αγγλικά, αν το χρειάζεστε',
            'Φόρμα επικοινωνίας, χάρτης, σύνδεση με τα social σας',
            'Κείμενα και φωτογραφίες τα αλλάζετε μόνοι σας',
          ],
          tech: 'React · Astro',
        },
        {
          no: '02',
          name: 'E-shop',
          forWhom: 'Μαγαζιά, εργαστήρια, παραγωγοί',
          summary:
            'Ένα ηλεκτρονικό κατάστημα για τα προϊόντα σας, με τον τρόπο πληρωμής που σας ταιριάζει: κάρτα online, ή παραγγελία που επιβεβαιώνετε εσείς.',
          included: [
            'Κατάλογος με κατηγορίες, φίλτρα και επιλογές (μέγεθος, χρώμα)',
            'Καλάθι και πληρωμή με κάρτα, ή παραγγελία μέσω email και Instagram',
            'Σελίδα διαχείρισης για προϊόντα, τιμές και διαθεσιμότητα',
            'Ελληνικά και αγγλικά',
          ],
          tech: 'Astro · React · Stripe',
        },
        {
          no: '03',
          name: 'Εφαρμογές για κινητά',
          forWhom: 'Επιχειρήσεις με πελάτες που επιστρέφουν',
          summary:
            'Μία εφαρμογή για iOS και Android από έναν κώδικα, ώστε να πληρώνετε μία κατασκευή αντί για δύο.',
          included: [
            'Λογαριασμοί χρηστών και σύνδεση',
            'Συνδρομές και πληρωμές μέσα στην εφαρμογή',
            'Δημοσίευση στο App Store και στο Google Play',
            'Έκδοση για τον browser από τον ίδιο κώδικα',
          ],
          tech: 'Flutter · Appwrite',
        },
        {
          no: '04',
          name: 'Εφαρμογές web και συστήματα',
          forWhom: 'Ομάδες που δουλεύουν ακόμα με Excel και τετράδια',
          summary:
            'Εργαλεία για τη δική σας δουλειά: κρατήσεις, παραγγελίες, πελατολόγιο, πάνελ διαχείρισης. Ό,τι σήμερα γίνεται με τηλέφωνα, Excel και χαρτιά.',
          included: [
            'Κρατήσεις και ραντεβού',
            'Πάνελ διαχείρισης με ρόλους για κάθε χρήστη',
            'Πύλες για συνεργάτες ή πελάτες',
            'Σύνδεση με τα εργαλεία που ήδη χρησιμοποιείτε',
          ],
          tech: 'React · TypeScript · Appwrite',
        },
      ],
    },
    method: {
      title: 'Πώς τρέχει μια δουλειά',
      steps: [
        {
          title: 'Ακούμε',
          body: 'Μας δείχνετε πώς δουλεύετε σήμερα και τι θέλετε να αλλάξει. Ξεκινάμε από εκεί, όχι από ένα έτοιμο πρότυπο.',
        },
        {
          title: 'Σχεδιάζουμε',
          body: 'Βλέπετε τις οθόνες πριν γραφτεί κώδικας και τις δοκιμάζετε στο κινητό σας, όσο οι αλλαγές είναι ακόμα εύκολες.',
        },
        {
          title: 'Χτίζουμε σε στάδια',
          body: 'Κάθε στάδιο το βλέπετε να δουλεύει. Δεν περιμένετε μήνες για να μάθετε αν βγήκε αυτό που ζητήσατε.',
        },
        {
          title: 'Παραδίδουμε και μένουμε',
          body: 'Παίρνετε οδηγίες γραμμένες για ανθρώπους, όχι για προγραμματιστές. Αν θέλετε, κρατάμε εμείς τη φιλοξενία και τις ενημερώσεις.',
        },
      ],
    },
    extras: {
      title: 'Πέρα από την κατασκευή',
      intro: 'Μαζί με κάθε υπηρεσία, ή και ξεχωριστά.',
      items: [
        {
          name: 'Σχεδιασμός UI/UX',
          body: 'Σχεδιάζουμε πώς θα δουλεύει και πώς θα φαίνεται η σελίδα ή η εφαρμογή, πριν από την κατασκευή.',
          points: ['Δομή και ροές χρήσης', 'Σχέδια οθονών για κινητό και υπολογιστή', 'Πρωτότυπο που δοκιμάζετε'],
        },
        {
          name: 'Φιλοξενία και συντήρηση',
          body: 'Κρατάμε τη σελίδα ή την εφαρμογή σας online και ενημερωμένη μετά την παράδοση.',
          points: ['Φιλοξενία και domain', 'Αντίγραφα ασφαλείας και ενημερώσεις', 'Αλλαγές και διορθώσεις όταν τις χρειάζεστε'],
        },
      ],
    },
    work: {
      title: 'Πρόσφατες δουλειές',
      intro: 'Μερικές από τις δουλειές μας.',
      items: [
        { client: 'Honeymooners', what: 'Εφαρμογή οργάνωσης γάμου για iOS, Android και web', years: '2025–' },
        { client: 'Ενορία Σωτήρας', what: 'Ιστοσελίδα ενορίας με νέα και ιστορία των ναών', years: '2025–26' },
        { client: 'CreAte by Costa', what: 'Δίγλωσσος κατάλογος χειροποίητων κεριών με παραγγελίες', years: '2026' },
      ],
    },
    contact: {
      title: 'Πείτε μας τι χρειάζεστε.',
      body: 'Γράψτε μας λίγα λόγια για την επιχείρησή σας και για αυτό που θέλετε να φτιάξουμε. Απαντάμε εμείς οι ίδιοι, στα ελληνικά ή στα αγγλικά.',
      emailLabel: 'Email',
      github: 'Ο κώδικάς μας στο GitHub',
    },
    footer: { place: 'Κύπρος' },
  },

  en: {
    meta: { title: 'Softwavers · Websites, e-shops and apps for businesses in Cyprus and Greece' },
    nav: { services: 'Services', method: 'How we work', contact: 'Contact', langLabel: 'Language' },
    hero: {
      kicker: 'Software studio · Cyprus',
      before: 'We build ',
      websites: 'websites',
      sep1: ', ',
      eshops: 'e-shops',
      sep2: ' and ',
      apps: 'apps',
      after: ' for businesses in Cyprus and Greece.',
      tail: 'Design, build, and care after launch.',
      lede:
        'Softwavers is a software studio in Cyprus. We design and build what your business needs online, in Greek and English, and we stay with you after it goes live.',
      cta: 'Tell us what you need',
      secondary: 'See our services',
      ticket: {
        title: 'New job',
        rows: [
          { label: 'Client', value: 'Your business' },
          { label: 'Service', value: 'Website · e-shop · app' },
          { label: 'Languages', value: 'Greek, English' },
          { label: 'Starts with', value: 'One email' },
        ],
        note: 'We fill it in together.',
      },
    },
    services: {
      title: 'What we build',
      intro: 'Four kinds of work. Open each one to see what it includes.',
      cols: { no: 'No.', service: 'Service', forWhom: 'For' },
      included: 'What it includes',
      tech: 'What we build it with',
      open: 'Open',
      close: 'Close',
      items: [
        {
          no: '01',
          name: 'Websites',
          forWhom: 'Businesses, professionals, organisations',
          summary:
            'A website that says clearly what you do, opens fast on a phone, and brings a visitor one step closer to calling you.',
          included: [
            'Designed for your business, not a ready-made theme',
            'Greek and English, if you need both',
            'Contact form, map, links to your social accounts',
            'You change the text and photos yourself',
          ],
          tech: 'React · Astro',
        },
        {
          no: '02',
          name: 'E-shops',
          forWhom: 'Shops, workshops, producers',
          summary:
            'An online shop for your products, with the payment method that suits you: card payments online, or orders you confirm yourself.',
          included: [
            'Catalogue with categories, filters and options (size, colour)',
            'Basket and card payment, or orders by email and Instagram',
            'An admin page for products, prices and stock',
            'Greek and English',
          ],
          tech: 'Astro · React · Stripe',
        },
        {
          no: '03',
          name: 'Mobile apps',
          forWhom: 'Businesses whose customers come back',
          summary: 'One app for iOS and Android from a single codebase, so you pay for one build instead of two.',
          included: [
            'User accounts and sign-in',
            'Subscriptions and in-app payments',
            'Publishing to the App Store and Google Play',
            'A browser version from the same code',
          ],
          tech: 'Flutter · Appwrite',
        },
        {
          no: '04',
          name: 'Web apps and systems',
          forWhom: 'Teams still running on Excel and notebooks',
          summary:
            'Tools for your own work: bookings, orders, customer records, admin panels. Whatever is done today with phone calls, spreadsheets and paper.',
          included: [
            'Bookings and appointments',
            'Admin panels with roles for each user',
            'Portals for partners or customers',
            'Connections to the tools you already use',
          ],
          tech: 'React · TypeScript · Appwrite',
        },
      ],
    },
    method: {
      title: 'How a job runs',
      steps: [
        {
          title: 'We listen',
          body: 'You show us how you work today and what you want to change. We start from there, not from a template.',
        },
        {
          title: 'We design',
          body: 'You see the screens before any code is written, and try them on your phone while changes are still easy.',
        },
        {
          title: 'We build in stages',
          body: 'You see every stage working. No waiting months to find out whether it turned out as you asked.',
        },
        {
          title: 'We hand over, and stay',
          body: 'You get instructions written for people, not programmers. If you like, we look after hosting and updates.',
        },
      ],
    },
    extras: {
      title: 'Beyond the build',
      intro: 'With any of our services, or on their own.',
      items: [
        {
          name: 'UI/UX design',
          body: 'We design how your site or app works and how it looks, before it is built.',
          points: ['Structure and user flows', 'Screen designs for phone and desktop', 'A prototype you can try'],
        },
        {
          name: 'Hosting and maintenance',
          body: 'We keep your site or app online and up to date after launch.',
          points: ['Hosting and domain', 'Backups and updates', 'Changes and fixes when you need them'],
        },
      ],
    },
    work: {
      title: 'Recent work',
      intro: 'A few of the things we have built.',
      items: [
        { client: 'Honeymooners', what: 'Wedding planning app for iOS, Android and the web', years: '2025–' },
        { client: 'Sotira Parish', what: 'Parish website with news and the history of its churches', years: '2025–26' },
        { client: 'CreAte by Costa', what: 'Bilingual catalogue and ordering for handmade candles', years: '2026' },
      ],
    },
    contact: {
      title: 'Tell us what you need.',
      body: 'Write us a few lines about your business and what you would like built. We answer ourselves, in Greek or English.',
      emailLabel: 'Email',
      github: 'Our code on GitHub',
    },
    footer: { place: 'Cyprus' },
  },
}
