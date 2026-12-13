// Every sentence on the site lives here twice: `el` (Greek, the default) and `en`.
// Edit both blocks when you change something.

export type Lang = 'el' | 'en'

export const site = {
  email: 'contact@softwavers.com',
}

export type Service = {
  no: string
  name: string
  aka: string
  forWhom: string
  included: string[]
}

type Copy = {
  meta: { title: string }
  nav: { services: string; method: string; contact: string; langLabel: string }
  hero: {
    kicker: string
    before: string
    websites: string
    tail: string
    cta: string
    secondary: string
  }
  services: {
    title: string
    intro: string
    cols: { no: string; service: string; forWhom: string }
    included: string
    open: string
    close: string
    items: Service[]
  }
  method: { title: string; steps: { title: string; body: string }[] }
  extras: { title: string; intro: string; items: { name: string; body: string; points: string[] }[] }
  work: { title: string; intro: string; items: { client: string; what: string; link: string }[] }
  contact: { title: string; body: string; emailLabel: string }
  footer: { place: string }
}

export const copy: Record<Lang, Copy> = {
  el: {
    meta: { title: 'Softwavers · Ιστοσελίδες, e-shop και εφαρμογές για επιχειρήσεις σε Κύπρο και Ελλάδα' },
    nav: { services: 'Τι κατασκευάζουμε', method: 'Πώς δουλεύουμε', contact: 'Επικοινωνία', langLabel: 'Γλώσσα' },
    hero: {
      kicker: 'Εργαστήρι Λογισμικού Σοφτγουέιβερς Α.Ε.',
      before: 'Κατασκευαί & συναρμολογήσεις ',
      websites: 'λογισμικών',
      tail: 'Επιλύουμε προβλήματα που δεν γνωρίζατε ότι είχατε',
      cta: 'Επικοινωνήστε μαζί μας',
      secondary: 'Οι κατασκευές μας',
    },
    services: {
      title: 'Τι κατασκευάζουμε',
      intro: 'Ό,τι δουλεύει χαλάει, ζήσε τη στιγμή.',
      cols: { no: 'Αρ.', service: 'Κατασκευή', forWhom: 'Για ποιον' },
      included: 'Τι περιλαμβάνει',
      open: 'Άνοιγμα',
      close: 'Κλείσιμο',
      items: [
        {
          no: '01',
          name: 'Ιστοσελίδες',
          aka: 'website που λένε και στο χωριό μου',
          forWhom: 'Επιχειρήσεις, επαγγελματίες, οργανισμούς',
          included: [
            'Σχεδιασμός στα μέτρα σας',
            'Κατασκευή και συναρμολόγηση από την ομάδα μας',
            'Δίγλωσση κατασκευή (το συζητάμε και για τρίτη γλώσσα, αλλά σουαχίλι δεν μιλάμε)',
            'Φωτεινό και σκοτεινό θέμα, εάν το επιθυμείτε',
            'Βασικές σελίδες (Αρχική, Πληροφορίες, Φόρμα Επικοινωνίας)',
          ],
        },
        {
          no: '02',
          name: 'Ηλεκτρονικό κατάστημα',
          aka: 'e-shop που λένε και στο χωριό μου',
          forWhom: 'Μαγαζιά, εργαστήρια, παραγωγούς',
          included: [
            'Σχεδιασμός στα μέτρα σας',
            'Κατασκευή και συναρμολόγηση από την ομάδα μας',
            'Κατάλογος με κατηγορίες, φίλτρα και επιλογές',
            'Καλάθι και πληρωμή με κάρτα ή παραγγελία μέσω email και Instagram',
            'Σελίδα διαχείρισης για προϊόντα, τιμές και διαθεσιμότητα',
            'Δίγλωσση κατασκευή (το συζητάμε και για τρίτη γλώσσα, αλλά μαλαγασικά δεν μιλάμε)',
          ],
        },
        {
          no: '03',
          name: 'Εφαρμογές για κινητά',
          aka: 'mobile app που λένε και στο χωριό μου',
          forWhom: 'Επιχειρήσεις που θέλουν οι πελάτες τους να τις κουβαλάνε πάντα μαζί τους',
          included: [
            'Σχεδιασμός στα μέτρα σας',
            'Κατασκευή και συναρμολόγηση από την ομάδα μας',
            'Εφαρμογή για συσκευές iOS και Android',
            'Λογαριασμοί χρηστών και σύνδεση',
            'Συνδρομές και πληρωμές μέσα στην εφαρμογή',
            'Δημοσίευση στο App Store και στο Google Play',
            'Δίγλωσση κατασκευή (το συζητάμε και για τρίτη γλώσσα, αλλά ινδονησιακά δεν μιλάμε)',
          ],
        },
        {
          no: '04',
          name: 'Εφαρμογές ιστού',
          aka: 'web application που λένε και στο χωριό μου',
          forWhom: 'Ομάδες που δουλεύουν ακόμα με Excel και τετράδια',
          included: [
            'Σχεδιασμός στα μέτρα σας',
            'Κατασκευή και συναρμολόγηση από την ομάδα μας',
            'Κρατήσεις και ραντεβού',
            'Πύλη διαχείρισης',
            'Πύλες για συνεργάτες ή πελάτες',
            'Σύνδεση με τα εργαλεία που ήδη χρησιμοποιείτε',
            'Δίγλωσση κατασκευή (το συζητάμε και για τρίτη γλώσσα, αλλά ιαπωνικά δεν μιλάμε)',
          ],
        },
      ],
    },
    method: {
      title: 'Πώς κατασκευάζουμε και συναρμολογούμε',
      steps: [
        {
          title: 'Ακρόαση',
          body: 'Είμαστε εδώ για να σας ακούσουμε και να κατανοήσουμε τι χρειάζεστε.',
        },
        {
          title: 'Σχεδίαση',
          body: 'Σχεδιάζουμε το πλάνο μας και ξεκινάμε δουλειά για να σας παραδώσουμε το έργο σας.',
        },
        {
          title: 'Κατασκευή και συναρμολόγηση',
          body: 'Ξεκινάμε την κατασκευή και τη συναρμολόγηση του έργου σας.',
        },
        {
          title: 'Παράδοση',
          body: 'Παραδίδουμε το έργο σας· φυσικά, είμαστε εδώ και μετά την κατασκευή.',
        },
      ],
    },
    extras: {
      title: 'Πέρα από την κατασκευή',
      intro: 'Μαζί με κάθε υπηρεσία ή ξεχωριστά.',
      items: [
        {
          name: 'Φιλοξενία',
          body: 'Κρατάμε τη σελίδα ή την εφαρμογή σας online.',
          points: ['Φιλοξενία και domain', 'Αντίγραφα ασφαλείας και ενημερώσεις'],
        },
        {
          name: 'Συντήρηση',
          body: 'Συντηρούμε και ενημερώνουμε το έργο σας.',
          points: ['Συντήρηση και ενημέρωση έργου', 'Αλλαγές και διορθώσεις όταν τις χρειάζεστε'],
        },
      ],
    },
    work: {
      title: 'Πρόσφατες κατασκευές',
      intro: 'Μερικές από τις κατασκευές μας.',
      items: [
        { client: 'Honeymooners', what: 'Εφαρμογή οργάνωσης γάμου για iOS, Android και web', link: 'www.honeymooners.app' },
        { client: 'Ενορία Μεταμορφώσεως του Σωτήρος', what: 'Ιστοσελίδα ενορίας με νέα και την ιστορία των ναών', link: 'www.sotiraschurch.com' },
        { client: 'CreAte by Costa', what: 'Δίγλωσσος κατάλογος χειροποίητων κεριών με δυνατότητα παραγγελιών', link: 'www.createbycosta.com' },
        { client: 'Λ.Ε.Κ. Σωτήρας', what: 'Ιστοσελίδα για τις πληροφορίες και ενημερώσεις της λέσχης', link: 'www.leksotiras.com' },
      ],
    },
    contact: {
      title: 'Πείτε μας τι χρειάζεστε',
      body: 'Γράψτε μας λίγα λόγια για την επιχείρησή σας και τι θέλετε να κατασκευάσετε.',
      emailLabel: 'Email',
    },
    footer: { place: 'Κύπρος' },
  },

  en: {
    meta: { title: 'Softwavers · Websites, e-shops and apps for businesses in Cyprus and Greece' },
    nav: { services: 'What we build', method: 'How we work', contact: 'Contact', langLabel: 'Language' },
    hero: {
      kicker: 'Softwavers Software Workshop Ltd.',
      before: 'Building & assembling ',
      websites: 'software',
      tail: 'We solve problems you didn’t know you had.',
      cta: 'Get in touch',
      secondary: 'Our work',
    },
    services: {
      title: 'What we build',
      intro: 'Whatever works will break, live in the moment.',
      cols: { no: 'No.', service: 'Service', forWhom: 'For whom' },
      included: 'What’s included',
      open: 'Open',
      close: 'Close',
      items: [
        {
          no: '01',
          name: 'Websites',
          aka: '“Website,” as they say in my village',
          forWhom: 'Businesses, professionals and organisations',
          included: [
            'Custom design tailored to your needs',
            'Built and assembled by our team',
            'Bilingual website (we can discuss a third language, but we don’t speak Swahili)',
            'Light and dark themes, if you prefer',
            'Essential pages (Home, About, Contact form)',
          ],
        },
        {
          no: '02',
          name: 'Online stores',
          aka: '“E-shop,” as they say in my village',
          forWhom: 'Shops, workshops and producers',
          included: [
            'Custom design tailored to your needs',
            'Built and assembled by our team',
            'Catalogue with categories, filters and options',
            'Shopping cart and card payments, or orders via email and Instagram',
            'Admin page for products, prices and availability',
            'Bilingual store (we can discuss a third language, but we don’t speak Malagasy)',
          ],
        },
        {
          no: '03',
          name: 'Mobile apps',
          aka: '“Mobile app,” as they say in my village',
          forWhom: 'Businesses that want their customers to carry them around everywhere',
          included: [
            'Custom design tailored to your needs',
            'Built and assembled by our team',
            'App for iOS and Android devices',
            'User accounts and sign-in',
            'Subscriptions and in-app payments',
            'Publishing on the App Store and Google Play',
            'Bilingual app (we can discuss a third language, but we don’t speak Indonesian)',
          ],
        },
        {
          no: '04',
          name: 'Web applications',
          aka: '“Web application,” as they say in my village',
          forWhom: 'Teams still working with Excel and notebooks',
          included: [
            'Custom design tailored to your needs',
            'Built and assembled by our team',
            'Bookings and appointments',
            'Admin portal',
            'Portals for partners or customers',
            'Integrations with the tools you already use',
            'Bilingual app (we can discuss a third language, but we don’t speak Japanese)',
          ],
        },
      ],
    },
    method: {
      title: 'How we build and assemble',
      steps: [
        {
          title: 'Listening',
          body: 'We’re here to listen and understand what you need.',
        },
        {
          title: 'Design',
          body: 'We plan the project and get to work so we can deliver it to you.',
        },
        {
          title: 'Building and assembly',
          body: 'We start building and assembling your project.',
        },
        {
          title: 'Delivery',
          body: 'We deliver your project—and of course, we’re here for you after the build, too.',
        },
      ],
    },
    extras: {
      title: 'Beyond the build',
      intro: 'Alongside any service, or separately.',
      items: [
        {
          name: 'Hosting',
          body: 'We keep your website or app online.',
          points: ['Hosting and domain', 'Backups and updates'],
        },
        {
          name: 'Maintenance',
          body: 'We maintain and update your project.',
          points: ['Project maintenance and updates', 'Changes and fixes when you need them'],
        },
      ],
    },
    work: {
      title: 'Recent work',
      intro: 'A few of our projects.',
      items: [
        { client: 'Honeymooners', what: 'Wedding planning app for iOS, Android and the web', link: 'www.honeymooners.app' },
        { client: 'Transfiguration of the Saviour Parish', what: 'Parish website with news and the history of its churches', link: 'www.sotiraschurch.com' },
        { client: 'CreAte by Costa', what: 'Bilingual catalogue of handmade candles with ordering', link: 'www.createbycosta.com' },
        { client: 'L.E.K. Sotiras', what: 'Website for club information and updates', link: 'www.leksotiras.com' },
      ],
    },
    contact: {
      title: 'Tell us what you need',
      body: 'Write us a few lines about your business and what you would like us to build.',
      emailLabel: 'Email',
    },
    footer: { place: 'Cyprus' },
  },
}
