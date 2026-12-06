import type { LegalDoc } from "../types";
import type { Dictionary } from "./en";

/** German (Deutsch). IVF / Kinderwunschbehandlung, Auslösespritze, Zyklus. */
export const de: Dictionary = {
  common: {
    brand: "Cove",
    downloadOnAppStore: "Im App Store laden",
    downloadOnThe: "Laden im",
    appStore: "App Store",
    googlePlayAlt: "Jetzt bei Google Play",
    download: "Herunterladen",
    availableNow: "Jetzt für iPhone & Android · Kostenlos starten",
    availableNowPlain: "Jetzt für iPhone und Android. Kostenlos starten.",
    freeToStart: "Kostenlos starten",
    encryptedNote:
      "Verschlüsselt bei Übertragung und Speicherung. Behandlungsdaten werden nie verkauft oder für Werbung genutzt.",
    followAlong: "Folge uns",
  },

  nav: {
    home: "Startseite",
    breadcrumb: "Navigationspfad",
    features: "Funktionen",
    howItWorks: "So funktioniert’s",
    timeline: "Verlauf",
    privacy: "Datenschutz",
    blog: "Blog",
    faq: "FAQ",
    support: "Support",
    terms: "AGB",
    deleteAccount: "Konto löschen",
    affiliate: "Partnerprogramm",
    contact: "Kontakt",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    primary: "Hauptnavigation",
    mobile: "Mobil",
  },

  footer: {
    disclaimer:
      "Cove IVF ist ein Organisationswerkzeug, kein Medizinprodukt. Es bietet keine medizinische Beratung, Diagnose oder Behandlung. Befolge stets die Anweisungen deiner Klinik.",
    copyright: "© 2026 Cove IVF",
    tagline: "Ein ruhiger Hafen für deinen Zyklus.",
  },

  languageSwitcher: {
    label: "Sprache",
    choose: "Sprache wählen",
  },

  social: {
    instagram: "Cove auf Instagram",
    tiktok: "Cove auf TikTok",
    email: "Cove per E-Mail",
  },

  meta: {
    home: {
      title: "Cove IVF-Tracker — Medikamente & Zyklus | iOS & Android",
      description:
        "Der ruhige IVF-Tracker für deinen ganzen Zyklus. Fotografiere dein Protokoll und erhalte genaue Medikamentenlisten, Dosisänderungen und diskrete Erinnerungen.",
    },
    features: {
      title: "Funktionen — Cove IVF-Tracker",
      description:
        "Jede Cove-Funktion: Protokoll-Scanner, Medikamentenliste für heute Abend, Auslösespritzen-Wecker, Termine, Monitoring, Embryonen und Tagebuch.",
      ogDescription:
        "Fotografiere dein Protokoll, behalte die heutige Liste, sichere die Auslösespritze und halte den Rest des Zyklus verschlüsselt an einem Ort.",
    },
    faq: {
      title: "FAQ — Cove IVF-Tracker",
      description:
        "Antworten dazu, was Cove ist, ob es IVF-Medikamente und -Spritzen erfasst, zu Preis, Android-Verfügbarkeit, Datenschutz und Abgrenzung zu Zyklus-Apps.",
    },
    support: {
      title: "Support — Cove IVF",
      description: "Hilfe zu Cove IVF. Support kontaktieren, FAQs und Kontoeinstellungen.",
      ogDescription: "Fragen, Feedback oder Probleme mit der App? Wir lesen jede Nachricht.",
    },
    deleteAccount: {
      title: "Cove-Konto löschen — Cove IVF",
      description:
        "So löschst du dein Cove-IVF-Konto und alle zugehörigen Daten dauerhaft — in der App oder per E-Mail an den Support.",
      ogDescription: "Lösche dein Cove-IVF-Konto und alle zugehörigen Daten jederzeit dauerhaft.",
    },
    affiliate: {
      title: "Cove Partnerprogramm — Cove IVF",
      description:
        "Cove-Partnerprogramm: 20 % vom bezahlten Cove Pro über deinen Code. Codes werden manuell vergeben. Bewerbung per E-Mail.",
      ogDescription: "20 % vom bezahlten Cove Pro über deinen Code. Codes per E-Mail nach Prüfung.",
    },
    privacy: {
      title: "Datenschutzerklärung — Cove IVF",
      description: "Wie Cove IVF deine Daten erhebt, nutzt und schützt.",
      ogDescription: "Verständliche Datenschutzerklärung für die Cove-IVF-App und -Website.",
    },
    terms: {
      title: "Nutzungsbedingungen — Cove IVF",
      description: "Die Bedingungen für die Nutzung der Cove-IVF-App und -Website.",
      ogDescription: "Cove IVF ist ein Organisationswerkzeug, kein Medizinprodukt. Lies die Bedingungen.",
    },
    blog: {
      title: "Blog — Cove IVF",
      description: "Notizen zu IVF-Zyklen, Medikamenten-Tracking und einem ruhigeren Behandlungsverlauf.",
    },
  },

  home: {
    hero: {
      eyebrow: "IVF-Tracker · iPhone & Android",
      heading: "Der ruhige IVF-Tracker für deinen ganzen Zyklus.",
      body: "Medikamentenplan, Termine und Zyklusnotizen an einem Ort. Fotografiere dein Klinikblatt, prüfe den Entwurf und bestätige die Angaben vor dem Speichern.",
      badge: "iPhone & Android · für IVF-Zyklen gemacht",
      todayAlt:
        "Cove-IVF-Tracker: Heute-Ansicht mit der abendlichen Medikamentenliste, Fortschrittsring und nächster Dosis",
    },
    trust: [
      "Mit IVF-Patientinnen entwickelt.",
      "Um echte Klinikprotokolle herum gestaltet.",
      "Verschlüsselt bei Übertragung und Speicherung.",
    ],
    allFeatures: {
      heading: "Jede Funktion, aufgelistet.",
      body: "Scanner, Auslösespritzen-Wecker, Kalender, Aufzeichnungen, Tagebuch, Mit KI hinzufügen und mehr.",
      cta: "Alle Funktionen ansehen",
    },
    privacy: {
      heading: "Datenschutz, konkret.",
      intro: "Datenschutz ist keine Funktion, die wir nachrüsten — so bauen wir Cove von Tag eins an.",
      items: [
        { title: "Auf Verschlüsselung gebaut", body: "Deine Daten sind bei Übertragung und Speicherung verschlüsselt." },
        {
          title: "Nie für Werbung verkauft",
          body: "Deine Behandlungsdaten werden nie verkauft und nie für Werbung weitergegeben.",
        },
        {
          title: "Keine Werbung in Cove",
          body: "Cove zeigt keine In-App-Werbung. AppsFlyer misst Geräte- und Kampagnenaktivität, erhält aber keine Medikamente, Laborwerte oder Tagebucheinträge. Deine Wahlmöglichkeiten stehen in der Datenschutzerklärung.",
        },
        { title: "Du behältst die Kontrolle", body: "Du kannst deine Daten jederzeit mit einem Tipp dauerhaft löschen." },
        {
          title: "Diskret gestaltet",
          body: "Unter Einstellungen → Mitteilungen kannst du Medikamentennamen auf dem Sperrbildschirm verbergen. Detaillierte Erinnerungen sind standardmäßig aktiviert.",
        },
      ],
    },
    faqHeading: "Fragen",
    faq: [
      {
        q: "Ist das eine medizinische Beratung?",
        a: "Nein. Cove ist ein Organizer. Es schlägt Dosen nie vor, passt sie nie an und deutet sie nie, und sagt keine Ergebnisse voraus. Deine Klinik entscheidet alles Medizinische.",
      },
      {
        q: "Was passiert mit meinem Scan?",
        a: "Er wird verarbeitet, um deinen Plan zu lesen, und dann verworfen. Dein Plan wird verschlüsselt gespeichert, bei Übertragung und Speicherung.",
      },
      { q: "Auf welchen Plattformen gibt es Cove?", a: "Cove ist jetzt für iPhone und Android verfügbar." },
    ],
    downloadCta: {
      heading: "Ein ruhiger Hafen für deinen Zyklus ist bereit.",
    },
  },

  chapters: {
    life: {
      heading: "IVF ist schon schwer genug. Den Überblick zu behalten sollte es nicht sein.",
      body: "Ein Zyklus ist keine Routine. Er ist ein Stapel konkreter, beweglicher Details — und alle sind wichtig.",
      situations: [
        "Deine Klinik hat die heutige Dosis geändert.",
        "Drei Medikamente heute Abend.",
        "Monitoring um 7:30 Uhr.",
        "Auslösespritze exakt um 20:00 Uhr.",
        "Welches Medikament wurde zuerst gemischt?",
        "Warten auf den morgigen Befruchtungsbericht.",
      ],
      snippetMonitoring: "Blutabnahme · Ultraschall",
      snippetTrigger: "Noch 36 Std. bis zur Punktion",
      snippetPending: "Tag 1 · ausstehend",
    },
    chapterLabel: "Kapitel",
    medication: {
      eyebrow: "IVF-Medikamentenplan",
      headline: "Wisse genau, was dein Medikamentenplan heute Abend verlangt.",
      body: "Deine Abendliste, der Reihe nach, mit einer ruhigen Kontrolle, bevor du mit dem Mischen beginnst. Der ganze Plan, zusammengehalten — nicht verstreut über PDF, Portal und einen Nachrichten-Thread.",
      alt: "Cove-IVF-Medikamenten-Tracker mit Spritzenverlauf: Einstichstelle, Dosis und Zeit je Medikament",
    },
    scanner: {
      eyebrow: "IVF-Protokoll-Scanner",
      headline: "Fotografiere dein Klinikblatt und prüfe den Entwurf.",
      body: "Cove erstellt Entwürfe aus dem Protokollfoto. Vergleiche Medikament, Dosis, Einheit, Datum und Uhrzeit mit den Anweisungen deiner Klinik, korrigiere Fehler und bestätige vor dem Speichern. Der Scanner verschreibt und überprüft keine Behandlung medizinisch.",
      alt: "Cove-Protokoll-Scanner fordert dazu auf, ein Klinik-Medikamentenblatt zu fotografieren",
    },
    verification: {
      eyebrow: "Dosis-Überprüfung",
      headline: "Wenn deine Klinik den Plan ändert, aktualisiere deinen Zeitplan.",
      body: "Aktualisiere den Wert einmal — nachdem du ihn mit deinem Klinikblatt abgeglichen hast. Als dein IVF-Medikamenten-Tracker ersetzt Cove ihn auf der Karte für heute Abend, der morgigen Erinnerung und im Protokoll.",
      alt: "Cove-Dosis-Überprüfung fordert dazu auf, jedes gescannte Medikament mit dem Klinikblatt abzugleichen",
    },
    trigger: {
      eyebrow: "Auslösespritzen-Erinnerung",
      headline: "Ein Countdown für deine Auslösespritze.",
      body: "Sieh den Countdown und bestätige die Einnahme. Die Zustellung hängt von Berechtigungen und Geräteeinstellungen ab; stelle immer einen separaten Ersatzwecker. Medikamentennamen kannst du unter Einstellungen → Mitteilungen verbergen.",
      alt: "Cove-Auslösespritzen-Erinnerung mit Countdown und einer Bestätigung „Ich habe sie genommen“",
    },
    timeline: {
      eyebrow: "IVF-Zyklusverlauf",
      headline: "Wisse immer, wo du in deinem IVF-Zyklus stehst.",
      body: "Eine ruhige Ansicht deiner Behandlungsphase — vom Priming bis zur Erholung. Wähle die Phase, die zu heute passt, und Cove trägt den Rest des Plans mit dir.",
      alt: "Cove-IVF-Zyklusverlauf mit Behandlungsphasen vom Priming bis zur Erholung, aktuelle Phase hervorgehoben",
    },
    withoutWith: {
      eyebrow: "Der Unterschied",
      heading: "Ein Zyklus an zehn Orten — oder an einem.",
      withoutLabel: "Ohne Cove",
      withoutTitle: "Verstreut. Unruhig.",
      withLabel: "Mit Cove",
      withTitle: "Ruhig. Eins. Geordnet.",
      messy: [
        "Excel-Tabelle mit Dosen",
        "Notion-Seite mit Notizen",
        "PDF-Protokoll der Klinik",
        "Login im Klinikportal",
        "Kalender-Erinnerungen",
        "Handy-Wecker mit Label „Meds“",
        "WhatsApp-Verlauf mit der Pflegekraft",
        "Screenshot des Protokollblatts",
        "„Wie war die heutige Dosis?“",
      ],
      calm: [
        "Ein geprüfter Behandlungsplan",
        "Ein Medikamentenplan",
        "Ein Terminverlauf",
        "Ein Ort für Dosisänderungen",
        "Ein Ort für Ergebnisse",
        "Ein ruhiger Begleiter",
      ],
    },
    community: {
      eyebrow: "Aus App-Store-Bewertungen",
      heading: "Weniger im Kopf behalten.",
      voices: ["Beschreibt weniger Organisationsaufwand, wenn die Aufgaben an einem Ort zusammenkommen.","Schätzt Medikamente, Termine und Zykluskosten in einer App."],
      closing: "IVF ist schon überwältigend genug. Alles zu organisieren sollte es nicht sein.",
      note: "Zusammenfassungen zweier öffentlicher Bewertungen im australischen App Store, geprüft am 12. Oktober 2026. Individuelle Erfahrungen, keine klinischen Belege. Originale unten verlinkt.",
    },
  },

  features: {
    hero: {
      eyebrow: "Cove IVF",
      heading: "Alles, was Cove für einen Zyklus tut.",
      body: "Fotografiere das Protokoll, behalte die heutige Liste, sichere die Auslösespritze und halte den Rest verschlüsselt an einem Ort.",
      howItWorks: "So funktioniert’s",
    },
    jumpNavLabel: "Funktionsgruppen",
    spotlight: {
      heading: "Die drei Dinge, für die Menschen Cove öffnen.",
      items: [
        {
          title: "Blatt scannen",
          body: "Ein Foto des Klinikprotokolls wird zu einem Plan, den du wirklich lesen kannst.",
          alt: "Cove-Protokoll-Scanner fordert dazu auf, ein Klinik-Medikamentenblatt zu fotografieren",
        },
        {
          title: "Liste für heute Abend",
          body: "Jedes Medikament, jede Dosis und Zeit auf einer Karte. Als erledigt markieren, wenn du es genommen hast.",
          alt: "Cove-Heute-Ansicht mit der abendlichen Medikamentenliste",
        },
        {
          title: "Auslösespritze",
          body: "Ein Countdown und ein Wecker, den du bestätigst. Diskret auf dem Sperrbildschirm.",
          alt: "Cove-Auslösespritzen-Erinnerung mit Countdown und Bestätigung",
        },
      ],
    },
    downloadHeading: "Ein ruhiger Hafen für deinen Zyklus ist bereit.",
    questionsPrefix: "Fragen?",
    questionsLink: "FAQ lesen",
    categories: {
      medications: {
        label: "Medikamente",
        headline: "Der Plan für heute Abend, an einem Ort.",
        intro:
          "Dein Klinikblatt ist die verlässliche Quelle. Cove macht daraus eine Liste, die du prüfen, als erledigt markieren und bei Dosisänderungen aktualisieren kannst.",
        items: [
          {
            title: "Protokoll-Scanner",
            body: "Fotografiere das Medikamentenblatt deiner Klinik. Cove liest Medikamente, Dosen und Zeiten und wartet, bis du jeden Wert bestätigst.",
          },
          {
            title: "Dosis-Überprüfung",
            body: "Nichts wird geplant, bevor du es mit deinem eigenen Blatt abgleichst. Bearbeite jeden Wert von Hand oder mach das Foto neu.",
          },
          {
            title: "Liste für heute Abend",
            body: "Genau, was zu nehmen ist, in welcher Dosis, zu welcher Zeit. Markiere jedes als erledigt. Morgen früh bleibt sichtbar, ohne heute Abend zu überladen.",
          },
          {
            title: "Dosis-Erinnerungen",
            body: "Eine Erinnerung erscheint zur eingestellten Zeit. Verpasste Dosen bleiben in „Heute“, bis du sie als genommen markierst. Sie werden nie stillschweigend verworfen.",
          },
          {
            title: "Änderungen mitten im Zyklus",
            body: "Ändert das Monitoring eine Zahl, aktualisiere sie einmal. Die heutige Karte, spätere Erinnerungen und dein Protokoll folgen.",
          },
          {
            title: "Manuelle Eingabe",
            body: "Lieber tippen? Füge ein Medikament selbst hinzu: Name, Dosis, Einheit, Beginn, Ende und Tageszeiten.",
          },
          {
            title: "Einstichstellen",
            body: "Wenn du eine Spritze als gesetzt markierst, tippe, wo du gespritzt hast. Aktuelle Stellen bleiben im Diagramm, damit die nächste Stelle kein Rätsel ist.",
          },
          {
            title: "Medikamentenbestand",
            body: "Optionaler Bestand pro Medikamentenzeile: wie viel übrig ist und für wie viele Abende das reicht.",
          },
        ],
      },
      trigger: {
        label: "Auslösespritze & Warnungen",
        headline: "Die Spritze, die kein „vielleicht“ sein darf.",
        intro:
          "Behalte die von deiner Klinik genannte Uhrzeit im Blick. Mitteilungen hängen von Geräteeinstellungen und Berechtigungen ab; nutze einen unabhängigen Ersatzwecker.",
        items: [
          {
            title: "Auslösespritzen-Wecker",
            body: "Ein Countdown und Erinnerungen für die vorgegebene Uhrzeit. Android kann bei entsprechender Berechtigung einen Vollbildalarm anzeigen; iOS verwendet Mitteilungen und umgeht den Lautlosmodus nicht. Stelle einen unabhängigen Ersatzwecker.",
          },
          {
            title: "Bleibt aktiv, wenn du pausierst",
            body: "Einen Zyklus zu pausieren stoppt Routine-Erinnerungen. Die Auslösespritzen-Erinnerung in Cove bleibt geplant. Stelle zusätzlich einen Handy-Wecker als Backup.",
          },
          {
            title: "Diskrete Mitteilungen",
            body: "Erinnerungen können Medikamentennamen auf dem Sperrbildschirm verbergen. Aktiviere das in den Einstellungen, damit ein Blick deinen Zyklus nicht verrät.",
          },
          {
            title: "„Demnächst“-Postfach",
            body: "Dosen und Termine in einer Liste, damit du das Nächste siehst, ohne jeden Bildschirm zu öffnen.",
          },
          {
            title: "Termin-Erinnerungen",
            body: "Wähle, wie früh Cove dich vor einem Termin erinnert. Klinik und Uhrzeit bleiben auf der Karte.",
          },
        ],
      },
      cycle: {
        label: "Zyklus & Kalender",
        headline: "Wo du bist und was als Nächstes kommt.",
        intro:
          "Ein Zyklus ist mehr als die Medikamente von heute Abend. Cove hält Phase, Kalender und Klinikbesuche neben demselben Plan.",
        items: [
          {
            title: "Behandlungsphasen",
            body: "Vom Priming bis zur Erholung. Wähle die Phase, die zu heute passt. Cove zeigt damit, wo du stehst — es ändert nicht dein Protokoll.",
          },
          {
            title: "Zyklus-Kalender",
            body: "Medikamente und Termine in einem Kalender, über die obere Leiste geöffnet. Tippe einen Tag an, um zu sehen, was fällig war.",
          },
          {
            title: "Termine",
            body: "Jeder Ultraschall- und Monitoring-Besuch, mit Klinik und Uhrzeit. Füge nach dem Besuch Notizen hinzu.",
          },
          {
            title: "Zyklus pausieren",
            body: "Stoppe Routine-Erinnerungen, ohne deinen Verlauf zu löschen. Nimm wieder auf, wenn du bereit bist.",
          },
          {
            title: "Mehr als ein Zyklus",
            body: "Frühere Zyklen bleiben in deinem Konto, damit eine zweite oder dritte Runde kein leeres Blatt ist.",
          },
          {
            title: "Tagebuch",
            body: "Ein Check-in, wie sich der Tag anfühlte: Stimmung, Körper, bei Bedarf eine Notiz. Überspringe jeden Tag. Exportiere ein PDF für dich.",
          },
          {
            title: "Flüssigkeit",
            body: "Ein tägliches Glas-Protokoll in „Heute“, damit du die Serie ohne separate App siehst.",
          },
        ],
      },
      records: {
        label: "Aufzeichnungen",
        headline: "Was die Klinik dir sagte, geordnet festgehalten.",
        intro:
          "Cove speichert, was du einträgst. Es bewertet nie ein Ergebnis, sagt nie einen Ausgang voraus und sagt dir nie, was eine Zahl bedeutet.",
        items: [
          {
            title: "Monitoring-Besuche",
            body: "Blutwerte, Ultraschall und Follikelzahlen nach jedem Termin. Ein Verlauf zum Nachlesen, keine Trendlinie, die dich deutet.",
          },
          {
            title: "Blutbild-PDFs",
            body: "Lade einen Laborbericht hoch. Cove entwirft die Werte zur Überprüfung. Nichts wird gespeichert, bis du bestätigst.",
          },
          {
            title: "Testergebnisse",
            body: "Beta-hCG, Östradiol, Progesteron und der Rest des Panels, mit Datum und der Einheit deiner Klinik.",
          },
          {
            title: "Embryonen-Verlauf",
            body: "Wie sich jeder Embryo entwickelt, Tag für Tag, in einer klaren Linie. Befruchtet, Blastozyste, eingefroren, transferiert: die Ereignisse, die dir mitgeteilt wurden.",
          },
          {
            title: "Eingriffs-Verlauf",
            body: "Punktionen, Transfers, Auslösung und weitere Eingriffe, nach Datum geordnet.",
          },
          {
            title: "Befruchtungs-Trichter",
            body: "Gewonnene, reife und befruchtete Eizellen, Embryonen. Die Zahlen deiner Klinik, in einem ruhigen Stapel.",
          },
          {
            title: "Zykluskosten",
            body: "Klinik, Medikamente und was die Versicherung übernahm. Eine Währung pro Zyklus, in „Aufzeichnungen“.",
          },
        ],
      },
      capture: {
        label: "Mit KI hinzufügen",
        headline: "Sprich es, fotografiere es oder tippe es.",
        intro:
          "Cove kann ein Medikament oder einen Termin aus Foto, Sprachnotiz oder Text entwerfen. Du prüfst den Entwurf immer. Eine Erfassung zählt erst nach dem Speichern.",
        items: [
          {
            title: "Kamera",
            body: "Fotografiere ein Medikament oder wähle ein Bild. Cove entwirft Name, Dosis und Zeit zur Überprüfung.",
          },
          {
            title: "Sprache",
            body: "Halte gedrückt, um zu sprechen, was du hinzufügen willst: ein Medikament oder einen Termin. Cove macht daraus einen Entwurf.",
          },
          { title: "Text", body: "Tippe oder füge eine Nachricht ein. Gleicher Prüfschritt wie bei Kamera und Sprache." },
          {
            title: "Du bestätigst zuerst",
            body: "Entwürfe sind nie der Plan. Bestätige oder korrigiere jedes Feld, bevor etwas gespeichert wird.",
          },
        ],
      },
      privacy: {
        label: "Datenschutz",
        headline: "Gebaut, um deins zu bleiben.",
        intro:
          "Gesundheitsdaten sind bei Übertragung und Speicherung verschlüsselt. Cove verkauft sie nicht, gibt sie nicht für Werbung weiter und zeigt keine Werbung in der App.",
        items: [
          {
            title: "Verschlüsselt bei Übertragung und Speicherung",
            body: "Dein Plan und deine Aufzeichnungen werden verschlüsselt gespeichert. Protokollfotos werden zum Lesen des Plans verarbeitet und dann verworfen.",
          },
          {
            title: "Nie für Werbung verkauft",
            body: "Wir verkaufen deine Behandlungsdaten nicht. Wir geben sie nicht an Werbetreibende weiter. Gesundheitsdaten werden nicht für Werbung genutzt.",
          },
          {
            title: "Alles löschen",
            body: "Einstellungen, dann Konto löschen. Zyklen, Medikamente, Dosen, Termine, Tagebuch, Aufzeichnungen und hochgeladene PDFs werden dauerhaft entfernt.",
          },
          {
            title: "iPhone und Android",
            body: "Für iPhone und Android verfügbar. Funktionen und Mitteilungen können je nach Plattform und Version abweichen; prüfe deinen Store-Eintrag.",
          },
        ],
      },
    },
  },

  faqPage: {
    eyebrow: "Cove IVF",
    heading: "Häufig gestellte Fragen",
    intro: "Klare Antworten dazu, was Cove IVF erfasst, welche Behandlungen es unterstützt, was es kostet und was es nicht tut.",
    items: [
      {
        q: "Was ist Cove IVF und für wen ist es?",
        a: "Cove IVF ist eine Handy-App, die den Medikamentenplan deiner Klinik in bestätigte Dosis- und Auslösespritzen-Erinnerungen für IVF, IUI, Eizellen-Einfrieren und Kryotransfer (FET) verwandelt. Sie ist für Menschen in einer klinisch begleiteten Kinderwunschbehandlung. Außerdem hält sie Injektionsstellen, Termine, Blutwerte, Embryo-Updates, Kosten und Notizen an einem Ort. Sie ist kein Perioden-, Eisprung- oder Kinderwunsch-Zyklustracker.",
      },
      {
        q: "Welche App eignet sich am besten, um IVF-Spritzen zu verfolgen?",
        a: "Das hängt davon ab, was du verfolgen willst. Wenn deine größte Sorge ist, jede Spritze richtig und pünktlich zu setzen, ist Cove IVF genau dafür gebaut. Du fügst den Medikamentenplan deiner Klinik einmal hinzu, bestätigst ihn Zeile für Zeile, und Cove erinnert dich an jede Dosis, bis du sie als erledigt markierst. Es gibt eine Auslösespritzen-Erinnerung, die sich wiederholt, bis du bestätigst, eine Körperkarte zum Wechseln der Injektionsstellen und eine Liste deiner vorrätigen Medikamente. Verfügbar für iPhone und Android.",
      },
      {
        q: "Gibt es eine App, die meinen IVF-Protokollplan lesen kann?",
        a: "Ja. In Cove IVF kannst du den Medikamenten- oder Protokollplan deiner Klinik fotografieren, eintippen oder einsprechen. Cove erstellt daraus einen Entwurf und zeigt dir jede Zeile zum Abgleich mit dem Original, bevor etwas gespeichert wird. Automatisches Lesen kann Fehler machen, deshalb bleibt der Plan deiner Klinik immer maßgeblich. Das Foto wird nach der Verarbeitung nicht gespeichert.",
      },
      {
        q: "Funktioniert Cove IVF für Eizellen-Einfrieren, IUI oder Kryotransfer (FET)?",
        a: "Ja. Cove IVF unterstützt IVF (einschließlich ICSI), IUI, Eizellen-Einfrieren und Kryotransfer. Es passt zu jeder Behandlung, bei der deine Klinik dir einen Medikamentenplan, Termine und Kontrollergebnisse gibt. Embryo-Funktionen wie der Bericht von der Punktion bis zu den Embryonen und die Embryo-Zeitleiste sind da, wenn deine Behandlung sie umfasst.",
      },
      {
        q: "Erfasst die App IVF-Medikamente und Spritzen?",
        a: "Ja. Du bekommst eine tägliche Medikamentenübersicht mit einer Erinnerung für jede Dosis, einen optionalen neutralen Sperrbildschirm-Text, der Medikamentennamen verbirgt, eine Körperkarte für Injektionsstellen und eine Liste vorrätiger Medikamente. Die Auslösespritzen-Erinnerung wiederholt sich, bis du sie bestätigst. Auf dem iPhone ist sie eine zeitkritische Mitteilung, kein kritischer Hinweis, und übergeht daher den Stummschalter nicht; auf Android kann sie bildschirmfüllend erscheinen. Stell für die Auslösespritze zusätzlich einen Wecker. Ändert deine Klinik eine Dosis, aktualisierst du sie einmal und die künftigen Erinnerungen folgen.",
      },
      {
        q: "Was erfasst Cove IVF sonst noch?",
        a: "Termine; Blutwerte und Ultraschall (E2, LH, P4, FSH, Schleimhaut und Follikel), wie deine Klinik sie mitteilt; einen Bericht von der Punktion bis zu den Embryonen und eine Embryo-Zeitleiste Tag für Tag; Behandlungskosten; ein Tagebuch und Trinkmenge; und einen Countdown für die zwei Wartewochen mit einer 1-Minuten-Atemübung. Der Partner-Modus teilt nur die Phase und Termine, die du auswählst. Cycle Pal ist ein optionaler Einzelchat mit einer anderen Nutzerin, die deine Sprache spricht, und beginnt erst, wenn ihr beide zustimmt.",
      },
      {
        q: "Ist Cove IVF kostenlos?",
        a: "Der Download von Cove IVF ist kostenlos, die Funktionen erfordern ein Abo: 12,99 $ pro Monat, 39,99 $ alle 6 Monate oder 64,99 $ pro Jahr (lokale Preise können je nach Land abweichen). Das 6-Monats-Abo enthält eine 3-tägige kostenlose Testphase. Die Preise sind auf iPhone und Android gleich, und du kannst jederzeit in den Abo-Einstellungen von App Store oder Google Play kündigen.",
      },
      {
        q: "Gibt Cove IVF medizinischen Rat?",
        a: "Nein. Cove IVF ist ein Organisationswerkzeug, kein Medizinprodukt. Es stellt keine Diagnosen, sagt keine Ergebnisse voraus und schlägt nie eine Dosis vor, berechnet oder ändert sie. Labor- und Embryo-Ergebnisse werden genau so angezeigt, wie deine Klinik sie mitteilt, ohne sie als gut oder schlecht zu bewerten. Jede medizinische Entscheidung trifft deine Klinik.",
      },
      {
        q: "Gibt es Cove IVF für Android?",
        a: "Ja. Cove IVF gibt es für iPhone (App Store) und Android (Google Play), mit denselben Funktionen, Preisen und Sprachen.",
      },
      {
        q: "In welchen Sprachen gibt es Cove IVF?",
        a: "Auf iPhone und Android ist die App auf Englisch, Arabisch, Deutsch, Französisch, Spanisch, Hebräisch, Japanisch, Portugiesisch und vereinfachtem Chinesisch verfügbar.",
      },
      {
        q: "Wie unterscheidet sich Cove IVF von Embie, Embraya oder Berry?",
        a: "Alle helfen durch die Kinderwunschbehandlung, und Funktionen ändern sich oft, also prüfe die aktuelle Store-Seite jeder App. Worauf Cove IVF setzt: den Medikamentenplan deiner Klinik per Foto, Text oder Sprache lesen und Zeile für Zeile bestätigen; eine Auslösespritzen-Erinnerung, die sich wiederholt, bis du bestätigst; Ergebnisse ohne Gut/Schlecht-Farben und ohne Prognosen; ein Partner-Modus, der nur teilt, was du auswählst; und eine App in neun Sprachen, darunter Arabisch und Hebräisch. Wenn du ein Community-Forum oder klinikgebundene Betreuung suchst, passt eine andere App vielleicht besser.",
      },
      {
        q: "Sind meine Daten privat?",
        a: "Deine Behandlungsdaten werden bei der Übertragung und Speicherung verschlüsselt, nie verkauft und nie für Werbung geteilt. Es gibt keine Werbung in der App. Cove nutzt ein Messtool (AppsFlyer), das Geräte- und Kampagnendaten erfasst, um zu sehen, welche Kampagnen Installationen bringen; es erhält keine Medikamente, Laborwerte oder Tagebucheinträge. Fotos des Medikamentenplans werden verarbeitet und nicht gespeichert. Cycle-Pal-Nachrichten sind nicht Ende-zu-Ende-verschlüsselt. Du kannst dein Konto und deine Daten in der App dauerhaft löschen. Details in der Datenschutzerklärung.",
      },
      {
        q: "Wie unterscheidet es sich von einem allgemeinen Zyklustracker wie Flo oder Premom?",
        a: "Allgemeine Zyklustracker wie Flo oder Premom sagen Eisprung und fruchtbare Tage für Menschen voraus, die auf natürlichem Weg schwanger werden möchten. In einer Behandlung legt dagegen die Klinik den Plan fest. Dafür ist Cove IVF gebaut: ein klinikgesteuerter Plan mit mehreren Medikamenten, genauen Zeiten, Injektionsstellen, Terminen und Kontrollergebnissen, die sich ändern, wenn die Klinik den Plan anpasst. Wenn du nicht in Behandlung bist, ist ein allgemeiner Tracker das bessere Werkzeug.",
      },
    ],
  },

  support: {
    eyebrow: "Hilfe & Kontakt",
    heading: "Cove IVF Support",
    intro: "Fragen, Feedback oder Probleme mit der App? Wir lesen jede Nachricht.",
    emailLabel: "E-Mail",
    emailUs: "Schreib uns",
    faqHeading: "Häufig gefragt",
    faq: [
      {
        q: "Ist das eine medizinische Beratung?",
        a: "Nein. Cove ist ein Organizer. Es schlägt Dosen nie vor, passt sie nie an und deutet sie nie, und sagt keine Ergebnisse voraus. Deine Klinik entscheidet alles Medizinische.",
      },
      {
        q: "Was passiert mit meinem Scan?",
        a: "Er wird verarbeitet, um deinen Plan zu lesen, und dann verworfen. Dein Plan wird verschlüsselt gespeichert, bei Übertragung und Speicherung.",
      },
      {
        q: "Auf welchen Plattformen gibt es Cove?",
        a: "Cove ist jetzt für iPhone und Android verfügbar.",
      },
      {
        q: "Wie lösche ich meine Daten?",
        a: "Öffne die Einstellungen in der App und tippe auf „Alles löschen“. Sofort und dauerhaft.",
      },
      {
        q: "Der Scanner hat mein Blatt falsch gelesen — was tun?",
        a: "Du kannst jeden Wert von Hand bearbeiten oder das Foto neu machen. Gleiche immer mit dem Blatt deiner Klinik ab.",
      },
      {
        q: "Wie stelle ich meinen Kauf wieder her?",
        a: "Öffne auf einem neuen Gerät die App und tippe in den Einstellungen auf „Kauf wiederherstellen“.",
      },
    ],
    form: {
      name: "Name",
      email: "E-Mail",
      message: "Nachricht",
      send: "Nachricht senden",
    },
    privacyLink: "Datenschutzerklärung",
    termsLink: "AGB",
  },

  deleteAccount: {
    eyebrow: "Rechtliches",
    heading: "Cove-Konto löschen",
    intro: "Du kannst dein Cove-IVF-Konto und alle zugehörigen Daten jederzeit dauerhaft löschen.",
    fromAppLead: "So löschst du dein Konto in der App:",
    steps: [
      "Öffne die Cove-App.",
      "Gehe zu Einstellungen.",
      "Tippe in der Gefahrenzone auf „Konto löschen“.",
      "Bestätige durch Eingabe von DELETE.",
    ],
    whatDeletedLabel: "Was gelöscht wird:",
    whatDeletedBody:
      " Dies entfernt dauerhaft dein Konto und zugehörige Daten — Zyklen, Medikamente, Dosen, Termine, Spritzenprotokolle, Tagebucheinträge, hochgeladene Blutbild-PDFs und dein Profil. Apple oder Google können weiterhin eine Aufzeichnung des Abos selbst behalten. Diese Aktion kann nicht rückgängig gemacht werden.",
    noAccessPrefix: "Wenn du nicht auf die App zugreifen kannst: Schreib uns an ",
    noAccessSuffix:
      " von der mit deinem Konto verknüpften Adresse, und wir löschen dein Konto und deine Daten für dich.",
  },

  affiliate: {
    eyebrow: "Partnerschaften",
    heading: "Cove Partnerprogramm",
    whoHeading: "Für wen es ist",
    whoBody: "Menschen in einem IVF-Zyklus und Creator, die die App in einem echten Zyklus nutzen.",
    commissionHeading: "Provision",
    commissionBody: "20 % vom bezahlten Cove Pro über deinen Code.",
    cookieHeading: "Cookie",
    cookieBody: "90 Tage.",
    howHeading: "So läuft es aktuell",
    howBody:
      "Codes werden manuell vergeben. Bezahlte Ereignisse sind Apple-In-App-Käufe plus RevenueCat, nicht Stripe, daher gibt es noch kein automatisches Dashboard. Wenn wir die Partnerschaft eingehen, erhältst du nach Prüfung einen Code per E-Mail.",
    measureHeading: "Was wir messen",
    measureBody: "Code aktiviert → 7 Tage Nutzung → bezahlt. Nicht Views, nicht Follower-Zahl.",
    trialHeading: "Influencer-Test",
    trialBody:
      "Wir vereinbaren vorab ein View-Ziel von 200k oder 300k. Erreichst du das Ziel, wirst du bezahlt. Der 20-%-Affiliate-Code bleibt die ganze Zeit aktiv. Nach dem ersten Monat: fortsetzen, die Bezahlung pro View erhöhen oder beenden.",
    submittedBody: "Wir melden uns per E-Mail, wenn wir es annehmen. Poste keinen Cove-Link, bevor du einen Code hast.",
    form: {
      applyHeading: "Bewerben",
      applyIntro: "Wir prüfen das von Hand. Poste keinen Cove-Link, bevor du einen Code hast.",
      name: "Name",
      email: "E-Mail",
      handle: "Instagram- oder TikTok-Handle",
      inCycle: "Aktuell in einem IVF-Zyklus?",
      yes: "Ja",
      no: "Nein",
      creator: "Creator?",
      expectedPlatform: "Erwartete Plattform",
      expectedPlatformPlaceholder: "Instagram, TikTok oder beides",
      viewTarget: "View-Ziel",
      noViewTarget: "kein View-Ziel",
      anythingElse: "Sonst noch etwas",
      sending: "Wird gesendet…",
      apply: "Bewerben",
      errorGeneric: "Senden fehlgeschlagen. Bitte versuche es erneut.",
    },
  },

  blog: {
    eyebrow: "Cove IVF",
    heading: "Blog",
    intro: "Notizen zu IVF-Zyklen, Medikamenten-Tracking und einem ruhigeren Behandlungsverlauf.",
    empty: "Noch nichts veröffentlicht — schau bald wieder vorbei.",
  },

  legalNotice:
    "Dies ist eine Übersetzung zur Vereinfachung. Bei Abweichungen ist die englische Fassung dieser Seite maßgeblich.",

  privacy: {
    eyebrow: "Rechtliches",
    title: "Datenschutzerklärung",
    lastUpdated: "Zuletzt aktualisiert: 26. September 2026",
    doc: [
      { type: "h2", text: "Die Kurzfassung" },
      {
        type: "p",
        text: [
          "Cove hilft dir, einen IVF-Zyklus zu organisieren. Deine Behandlungsdaten bleiben privat, verschlüsselt, werden nie verkauft und nie für Werbung weitergegeben. Du kannst sie — inklusive hochgeladener Labor-PDFs — in den Einstellungen der App löschen. Cove nutzt ein Messwerkzeug (AppsFlyer), das Geräte- und Kampagnendaten erhebt, um zu verstehen, welche Anzeige dich zur App brachte. Es erhält weder deine Medikamente noch Laborwerte noch dein Tagebuch. Diese Erklärung erklärt, was wir erheben, warum, und welche Wahlmöglichkeiten du hast.",
        ],
      },
      { type: "h2", text: "Wer wir sind" },
      {
        type: "p",
        text: [
          "Cove IVF („Cove“, „wir“, „uns“) stellt eine iOS-App (und, wo verfügbar, Android) sowie diese Website bereit. Datenschutzfragen: ",
          { link: "coveivf@gmail.com", href: "mailto:coveivf@gmail.com" },
          ".",
        ],
      },
      { type: "h2", text: "Was wir erheben" },
      { type: "h3", text: "Kontoinformationen" },
      {
        type: "p",
        text: [
          "Du kannst ein Konto per „Mit Apple anmelden“, „Mit Google anmelden“ oder E-Mail erstellen. Je nach Methode erhalten wir eine Kennung und, wenn du sie teilst, einen Namen und eine E-Mail-Adresse. „Mit Apple anmelden“ erlaubt dir, deine E-Mail zu verbergen. „Mit Google anmelden“ wird von Google bereitgestellt; für Googles Handhabung dieser Anmeldung gilt Googles eigene Datenschutzerklärung.",
        ],
      },
      { type: "h3", text: "Gesundheits- und Zyklusdaten, die du eingibst" },
      {
        type: "p",
        text: [
          "Medikamentenpläne, Dosen und Zeiten, Termine, Tagebuch-Check-ins, Flüssigkeit, Ausgaben, Einstichstellen, Monitoring-Werte und andere Aufzeichnungen, die du festhalten möchtest. Du stellst dies bereit. Wir speichern es, damit die App es dir zeigen und dich erinnern kann.",
        ],
      },
      { type: "h3", text: "Protokollfotos, Sprache und Blutbild-PDFs" },
      {
        type: "ul",
        items: [
          [
            { b: "Fotos eines Klinikblatts:" },
            " werden an unseren Verarbeitungsdienst (Anthropic) gesendet, nur um Medikamenten- oder Terminkarten zu entwerfen. Wir bitten dich, jeden Wert zu prüfen, bevor etwas gespeichert wird. Wir behalten das Bild nach der Verarbeitung nicht und nutzen deine Bilder nicht zum Trainieren eines Modells.",
          ],
          [
            { b: "Sprache:" },
            " Fügst du ein Medikament, einen Termin oder Laborwert per Sprache hinzu, wird die Aufnahme an unseren Verarbeitungsdienst gesendet, um Karten zur Überprüfung zu entwerfen. Wir behalten die Audiodatei nach der Verarbeitung nicht. Was wir behalten können, ist der von dir gespeicherte strukturierte Entwurf (z. B. Medikamentenname und Zeit).",
          ],
          [
            { b: "Blutbild-PDFs:" },
            " Lädst du einen Laborbericht hoch, speichern wir dieses PDF in einem privaten, mit deinem Konto verknüpften Ordner, damit du es bei den extrahierten Werten behältst. Die Datei wird verarbeitet (Anthropic), um Testwerte zur Überprüfung zu entwerfen. Das PDF bleibt, bis du diesen Bericht oder dein Konto löschst. Die Kontolöschung entfernt die Datenbankzeilen und die gespeicherten PDF-Dateien.",
          ],
        ],
      },
      { type: "h3", text: "Partner-Modus, wo verfügbar" },
      {
        type: "p",
        text: [
          "Der Partner-Modus ist optionales Teilen mit einer Person, die du einlädst und bestätigst. Wir speichern deinen Anzeigenamen, die Einwilligung, die Verbindung, Teilen-Optionen, praktische Aufgaben, vorgefertigte Support-Nachrichten und Benachrichtigungseinstellungen. Dein Unterstützer sieht nur die von dir gewählte Behandlungsphase und Termine sowie Support-Anfragen und Aufgaben, die du teilst. Termintitel können sensible Informationen enthalten; prüfe sie vor dem Teilen. Tagebücher, Besuchsnotizen, Testergebnisse, Dokumente und Medikamentenaufzeichnungen werden nicht geteilt.",
        ],
      },
      {
        type: "p",
        text: [
          "Du kannst das Teilen pausieren, oder jede Person kann die Verbindung beenden. Neuer Zugriff und neue Benachrichtigungen stoppen, wenn das Teilen pausiert ist, der gewählte Zyklus inaktiv ist oder das Abo der teilenden Person abläuft. Datenschutz-Einstellungen bleiben verfügbar. Geteilte Inhalte werden von Cove nicht dauerhaft auf dem Gerät des Unterstützers gespeichert, aber Screenshots lassen sich nicht zurückholen. Verbindungs- und Support-Aufzeichnungen bleiben auf unseren Servern, bis eines der verknüpften Konten gelöscht wird. Push-Benachrichtigungen verwenden generischen Text ohne Behandlungsdetails.",
        ],
      },
      { type: "h3", text: "Cycle Pal, wo verfügbar" },
      {
        type: "p",
        text: [
          "Cycle Pal ist optional. Wir speichern den Anzeigenamen, die Vorstellung und Gesprächssprache, die du wählst, deine Einwilligung, Verbindungen, Nachrichten, Blockierungen und Meldungen. Dein vorgeschlagener Begleiter sieht dein Cycle-Pal-Profil; das Nachrichtenschreiben öffnet sich nur, wenn ihr beide zustimmt. Deine Medikamenten-, Labor-, Tagebuch- und anderen Behandlungsaufzeichnungen werden nicht automatisch geteilt.",
        ],
      },
      {
        type: "p",
        text: [
          "Nachrichten werden auf Coves Servern gespeichert und sind nicht Ende-zu-Ende-verschlüsselt. Automatische Textregeln können Inhalte ablehnen. Eine menschliche Prüfung erfolgt nach einer Meldung; autorisierte Cove-Prüfer können das gemeldete Gespräch einsehen und ein missbräuchliches Konto sperren. Über Telegram gesendete Meldungsbenachrichtigungen enthalten eine Meldungs-Kennung, nicht deinen Nachrichtentext, Meldungsgrund, Namen oder Behandlungsaufzeichnungen.",
        ],
      },
      {
        type: "p",
        text: [
          "Eine Verbindung zu beenden oder zu blockieren stoppt Nachrichten, löscht aber nicht das gespeicherte Gespräch. Das Löschen des Kontos einer beteiligten Person entfernt das zugehörige Gespräch und die Meldungen aus Cove. Wir können Screenshots oder Kopien, die eine andere teilnehmende Person selbst gespeichert hat, nicht entfernen. Teile keine Informationen, die dein Begleiter nicht wissen soll.",
        ],
      },
      { type: "h3", text: "Automatisch erhobene Informationen" },
      {
        type: "ul",
        items: [
          [
            { b: "PostHog (Analytics):" },
            " Wir nutzen PostHog, um zu verstehen, ob Bildschirme laden und ob das Onboarding abgeschlossen wurde. Es ist so konfiguriert, dass es keine Medikamentennamen, Dosen, Laborwerte oder deine E-Mail erhebt. In Analytics identifizieren wir dich nur mit einer undurchsichtigen Konto-ID, nicht mit deinem Namen.",
          ],
          [
            { b: "AppsFlyer (Werbemessung):" },
            " Cove nutzt ein Messwerkzeug (AppsFlyer), einen Mobile-Measurement-Partner, um zu verstehen, welche Anzeige dich zur App brachte. Wir zeigen keine Werbung in Cove. Es kann Gerätekennungen erheben (darunter Apples IDFA nur bei erlaubtem Tracking, Apples IDFV und auf Android eine Werbe-ID), Kampagnen- und Attributionsdaten (welche Anzeige, welcher Link, Creator-Code oder App-Store-Kampagne zu einer Installation führte) sowie In-App-Conversion-Ereignisse, die keine Gesundheitsdaten sind — etwa Abschluss der Registrierung, Ansehen einer Bezahlseite, Start einer Testphase oder Abschluss eines Abos. Auf iOS ist dies „Tracking“ nach Apples App-Tracking-Transparency-Regeln (ATT). Du siehst Apples Abfrage und kannst auf „App bitten, nicht zu tracken“ tippen. Du kannst dies später auch in iOS-Einstellungen → Datenschutz & Sicherheit → Tracking ändern. Lehnst du ab, nutzen wir kein IDFA. Eingeschränkte Apple-Installationsmessung (SKAdNetwork) und Conversion-Ereignisse ohne IDFA können weiterhin laufen. PostHog (Produkt-Analytics) unterliegt dieser Abfrage nicht. Deine Behandlungsdaten bleiben privat. AppsFlyer erhält weder deine Medikamente noch Laborwerte noch dein Tagebuch. Gesundheits- und Behandlungsdaten werden nicht mit AppsFlyer oder einem Werbepartner geteilt.",
          ],
          [
            { b: "Apple Search Ads / App-Store-Attribution:" },
            " Auf iOS können wir Apples Attributionstoken erheben, um zu erkennen, dass eine App-Store-Kampagne zu einem Download führte. Dies wird nicht zur Ausrichtung von Werbung in Cove genutzt.",
          ],
          [
            { b: "Technische Daten:" },
            " Gerätetyp, App-Version und Absturz- oder Fehlermeldungen, die zum Betrieb und zur Sicherung des Dienstes nötig sind. Push-Tokens werden gespeichert, damit wir Erinnerungen und gelegentliche, erwartete Produktnachrichten senden können (z. B. ein zeitlich begrenztes Angebot nach einer abgebrochenen Testphase).",
          ],
        ],
      },
      { type: "h2", text: "Was wir NICHT tun" },
      {
        type: "ul",
        items: [
          ["Wir verkaufen deine persönlichen oder Gesundheitsdaten nicht."],
          ["Wir geben deine Gesundheitsdaten nicht für deren Werbung an Werbetreibende, Datenhändler oder soziale Plattformen weiter."],
          ["Wir zeigen keine Drittanbieter-Werbung in der App."],
          ["Wir nutzen deine Gesundheitsdaten nicht zur Ausrichtung von Werbung."],
        ],
      },
      { type: "h2", text: "Wie wir deine Daten nutzen" },
      {
        type: "ul",
        items: [
          ["Um die App bereitzustellen: deinen Plan aufzubauen, Erinnerungen zu senden, Eingetragenes zu speichern und anzuzeigen."],
          ["Um Erfassungsfunktionen (Foto, Sprache, Blutbild-PDF) auszuführen und dir Entwürfe zur Überprüfung zu zeigen."],
          ["Um Abos über Apple (und Google Play, wo verfügbar) und RevenueCat abzuwickeln."],
          ["Um den Dienst zu betreiben, zu sichern und zu verbessern, einschließlich eines Messwerkzeugs (AppsFlyer), um zu verstehen, welche Anzeige dich zur App brachte."],
          ["Um dich zum Produkt zu kontaktieren (z. B. ein Produkt-Update, eine Support-Antwort oder ein kurzlebiges Angebot nach einer Bezahlseite oder abgebrochenen Testphase). Wo diese Option besteht, kannst du nicht-essenzielle E-Mails in der App abbestellen."],
        ],
      },
      { type: "h2", text: "Wie deine Daten gespeichert und geschützt werden" },
      {
        type: "p",
        text: [
          "Konto- und Gesundheitsdaten werden bei unserem Cloud-Anbieter Supabase gespeichert, verschlüsselt bei Übertragung und Speicherung. Blutbild-PDFs liegen in einem privaten Speicher, den nur dein angemeldetes Konto lesen kann. Der Zugriff ist so beschränkt, dass deine Daten deinem Konto zur Verfügung stehen, nicht anderen Nutzern. Keine Speichermethode ist vollkommen sicher, aber wir gestalten das Produkt so, dass deine Daten privat und unter deiner Kontrolle bleiben.",
        ],
      },
      { type: "h2", text: "Deine Wahlmöglichkeiten und Rechte" },
      {
        type: "ul",
        items: [
          [
            { b: "Alles löschen:" },
            " Einstellungen → Konto löschen. Wir löschen dein Konto, deine Zyklusdaten und gespeicherte Blutbild-PDFs dauerhaft. Die Löschung ist nicht umkehrbar. Apple oder Google können nach ihren Regeln eine Aufzeichnung des Abos selbst behalten.",
          ],
          [{ b: "Zugang und Berichtigung:" }, " Du kannst deine Daten in der App einsehen und bearbeiten."],
          [{ b: "Kommunikation:" }, " Du kannst nicht-essenzielle E-Mails abbestellen."],
          [
            { b: "Sperrbildschirm-Datenschutz:" },
            " Du kannst Medikamentennamen bei Sperrbildschirm-Erinnerungen in Einstellungen → Mitteilungen verbergen.",
          ],
          [
            { b: "App-Tracking (iOS):" },
            " Cove kann um Tracking-Erlaubnis bitten, damit AppsFlyer eine Gerätekennung (IDFA) nutzen kann, um zu verstehen, welche Anzeige dich zur App brachte. Sie wird nicht für die medizinische Versorgung oder Erinnerungen verwendet. Du kannst die Abfrage ablehnen oder Tracking später in iOS-Einstellungen → Datenschutz & Sicherheit → Tracking deaktivieren. Ablehnen löscht weder dein Konto noch deine Zyklusdaten.",
          ],
        ],
      },
      {
        type: "p",
        text: [
          "Je nach Wohnort hast du möglicherweise zusätzliche Rechte (z. B. nach kalifornischem oder europäischem Recht) auf Zugang, Löschung oder Einschränkung der Nutzung deiner Daten. Kontaktiere ",
          { link: "coveivf@gmail.com", href: "mailto:coveivf@gmail.com" },
          ".",
        ],
      },
      { type: "h2", text: "Aufbewahrung von Daten" },
      {
        type: "p",
        text: [
          "Wir bewahren deine Daten auf, solange dein Konto aktiv ist. Wenn du dein Konto löschst, löschen wir zugehörige Gesundheitsdaten und Blutbild-PDF-Dateien. Protokollfotos und Sprachaufnahmen werden nach der Verarbeitung nicht aufbewahrt. Kurze strukturierte Protokolle einer Erfassungssitzung (z. B. dass ein Foto drei Entwurfskarten erzeugte) können bis zur Kontolöschung bestehen. Abo-Aufzeichnungen bei Apple, Google oder RevenueCat folgen deren Aufbewahrungsregeln, nicht unseren.",
        ],
      },
      { type: "h2", text: "Weitergabe an Dienstleister" },
      {
        type: "p",
        text: [
          "Wir setzen wenige Unternehmen ein, um Cove zu betreiben. Sie dürfen Daten nur verarbeiten, um ihre Leistung für uns zu erbringen:",
        ],
      },
      {
        type: "ul",
        items: [
          ["Supabase — Hosting, Datenbank, Authentifizierung und Dateispeicher"],
          ["Apple und, wo verfügbar, Google — Anmeldung und App-Store-Abrechnung"],
          ["RevenueCat — Abo-Status"],
          ["Anthropic — Lesen von Protokollfotos, Sprachentwürfen und Blutbild-PDFs in Karten, die du überprüfst"],
          ["PostHog — Produkt-Analytics (keine Gesundheitsinhalte)"],
          ["AppsFlyer — Messwerkzeug für Werbung: Gerätekennungen, Kampagnen-/Attributionsdaten und Nicht-Gesundheits-Conversion-Ereignisse. Es erhält weder deine Medikamente noch Laborwerte noch dein Tagebuch."],
          ["Expo — Zustellung von Push-Benachrichtigungen"],
          ["Resend — Versand von Support-E-Mails und, wenn aktiviert, transaktionalen Produkt-E-Mails"],
        ],
      },
      { type: "p", text: ["Wir verkaufen oder vermieten deine Daten an niemanden."] },
      { type: "h2", text: "Kinder" },
      {
        type: "p",
        text: [
          "Cove richtet sich an Erwachsene in einer Kinderwunschbehandlung und nicht an Kinder unter 16 Jahren. Wir erheben nicht wissentlich Daten von Kindern.",
        ],
      },
      { type: "h2", text: "Änderungen dieser Erklärung" },
      {
        type: "p",
        text: ["Wenn wir diese Erklärung ändern, aktualisieren wir das Datum oben und informieren dich bei wesentlichen Änderungen."],
      },
      { type: "h2", text: "Kontakt" },
      {
        type: "p",
        text: [
          "Fragen zum Datenschutz: ",
          { link: "coveivf@gmail.com", href: "mailto:coveivf@gmail.com" },
          ".",
        ],
      },
    ] as LegalDoc,
  },

  terms: {
    eyebrow: "Rechtliches",
    title: "Nutzungsbedingungen",
    lastUpdated: "Zuletzt aktualisiert: 26. September 2026",
    doc: [
      { type: "h2", text: "1. Vereinbarung" },
      {
        type: "p",
        text: [
          "Diese Bedingungen regeln deine Nutzung der Cove-IVF-App und -Website („Cove“, „wir“, „uns“). Mit der Nutzung von Cove stimmst du diesen Bedingungen zu. Wenn du nicht zustimmst, nutze Cove nicht.",
        ],
      },
      { type: "h2", text: "2. Was Cove ist — und nicht (bitte lies dies)" },
      {
        type: "p",
        text: [
          { b: "Cove ist ein Organisationswerkzeug, kein Medizinprodukt." },
          " Es bietet keine medizinische Beratung, Diagnose oder Behandlung. Befolge stets die Anweisungen deiner Klinik.",
        ],
      },
      {
        type: "p",
        text: [
          "Cove hilft dir, Informationen zu organisieren, die du eingibst oder die aus den Dokumenten deiner Klinik gelesen werden — Medikamentenpläne, Erinnerungen, Termine und Ergebnisse, die du festhältst oder hochlädst. Cove tut nicht:",
        ],
      },
      {
        type: "ul",
        items: [
          ["ein Medikament, eine Dosis oder ein Timing empfehlen, verschreiben, anpassen oder überprüfen;"],
          ["eine Erkrankung diagnostizieren, Labortrends deuten oder einen Ausgang vorhersagen;"],
          ["deinen Arzt, deine Klinik, Pflegekraft oder Apotheker ersetzen."],
        ],
      },
      {
        type: "p",
        text: [
          "Deine Klinik ist immer die verlässliche Quelle. Weicht etwas in Cove von den Anweisungen deiner Klinik ab, folge deiner Klinik und kontaktiere sie. Verlasse dich bei keiner medizinischen Entscheidung auf Cove. Kontaktiere im Notfall deine Klinik oder den Rettungsdienst.",
        ],
      },
      { type: "h2", text: "Partner-Modus, wo verfügbar" },
      {
        type: "p",
        text: [
          "Der Partner-Modus ist optionale Unterstützung zwischen Erwachsenen, die sich kennen und bestätigen. Lade nur jemanden ein, dem du vertraust, und prüfe, was du teilst. Die teilende Person benötigt ein aktives Cove-Abo; ihr Unterstützer nutzt ein separates kostenloses Konto. Neuer geteilter Zugriff und Erinnerungen stoppen, wenn dieses Abo abläuft oder das Teilen pausiert wird. Jede Person kann die Verbindung beenden. Das Erledigen einer Support-Aufgabe erfasst nie ein Medikament als genommen. Support-Nachrichten und Erinnerungen sind keine medizinische Beratung oder Notfalldienste, und die Zustellung von Benachrichtigungen ist nicht garantiert.",
        ],
      },
      { type: "h2", text: "Cycle-Pal-Community-Regeln, wo verfügbar" },
      {
        type: "p",
        text: [
          "Cycle Pal ist optionale Peer-Unterstützung für Erwachsene ab 18 Jahren. Beide müssen eine vorgeschlagene Verbindung annehmen, bevor Nachrichten möglich sind. Es ist keine medizinische Beratung oder Notfallhilfe. Belästige, bedrohe, betrüge oder gib dich nicht als andere aus, teile keine sexuellen Inhalte, fordere kein Geld und sage niemandem, seine Behandlung zu ändern.",
        ],
      },
      {
        type: "p",
        text: [
          "Du kannst eine Verbindung beenden oder blockieren und ein Anliegen melden, auch nachdem ein Gespräch endete. Eine Meldung blockiert diese Verbindung. Cove kann das gemeldete Gespräch prüfen, missbräuchliche Nachrichten verbergen und ein Konto sperren. Nachrichten werden vor dem Senden nicht manuell freigegeben. Automatische Filter können Missbrauch übersehen oder legitime Nachrichten ablehnen; wende dich für Hilfe an coveivf@gmail.com. Teile nur, was du bereit bist offenzulegen.",
        ],
      },
      { type: "h2", text: "3. Erfassungsfunktionen und Genauigkeit" },
      {
        type: "p",
        text: [
          "Cove kann ein Foto deines Protokollblatts, eine Sprachbeschreibung oder ein Blutbild-PDF lesen, um dir beim Erstellen von Karten in der App zu helfen. Dieses Lesen kann Fehler enthalten. Du bist dafür verantwortlich, jeden Wert mit deinen eigenen Klinikdokumenten abzugleichen, bevor du dich darauf verlässt — deshalb bittet Cove dich, Entwürfe vor dem Speichern zu prüfen. Cove haftet nicht für Lesefehler. Das Bestätigen eines Werts in Cove macht ihn nicht medizinisch korrekt — das kann nur deine Klinik.",
        ],
      },
      { type: "h2", text: "4. Erinnerungen" },
      {
        type: "p",
        text: [
          "Cove kann Erinnerungen senden, auch für zeitkritische Medikamente. Erinnerungen können aus Gründen außerhalb unserer Kontrolle fehlschlagen (Geräteeinstellungen, Fokus-Modi, Benachrichtigungsberechtigungen, Softwareprobleme, Verbindung). Verlasse dich nicht auf Cove als einzige Erinnerung für ein kritisches Medikament, einschließlich einer Auslösespritze; richte ein unabhängiges Backup ein (etwa einen Handy-Wecker). Cove haftet nicht für ein verpasstes oder falsch getimtes Medikament.",
        ],
      },
      { type: "h2", text: "5. Dein Konto" },
      {
        type: "p",
        text: [
          "Du bist für dein Konto und die Richtigkeit deiner Eingaben verantwortlich. Nutze Cove nur für seinen persönlichen Zweck und im Einklang mit dem Gesetz. Du kannst dich mit Apple, Google oder E-Mail anmelden.",
        ],
      },
      { type: "h2", text: "6. Käufe" },
      {
        type: "p",
        text: [
          "Cove wird als sich automatisch verlängerndes Abo über Apples App Store (und, wo verfügbar, Google Play) verkauft. Die Abrechnung erfolgt über Apple oder Google, der Abo-Status wird von RevenueCat verfolgt. Die App zeigt Preis, Laufzeit und Leistungsumfang am Verkaufspunkt. Das Standardangebot enthält eine kurze kostenlose Testphase (derzeit drei Tage), sofern dir kein anderes Angebot gezeigt wird. Käufe unterliegen den Bedingungen von Apple oder Google; Rückerstattungen werden von diesen nach ihren Richtlinien abgewickelt. Verwalte oder kündige in den Geräteeinstellungen (Apple: Einstellungen → dein Name → Abonnements).",
        ],
      },
      { type: "h2", text: "7. Deine Inhalte" },
      {
        type: "p",
        text: [
          "Die von dir eingegebenen oder hochgeladenen Informationen (einschließlich Blutbild-PDFs) gehören dir. Du gewährst uns nur die begrenzte Erlaubnis, die zum Betrieb des Dienstes für dich nötig ist (speichern, verarbeiten, dir anzeigen, deine Erinnerungen senden). Wir verkaufen sie nicht und nutzen sie nicht, um dir Werbung zu zeigen. Siehe unsere ",
          { link: "Datenschutzerklärung", to: "/privacy" },
          ".",
        ],
      },
      { type: "h2", text: "8. Zulässige Nutzung" },
      {
        type: "p",
        text: [
          "Missbrauche Cove nicht: keine rechtswidrige Nutzung, keine Versuche, den Dienst zu beschädigen, zu überlasten, zurückzuentwickeln oder unbefugt darauf zuzugreifen, und keine Nutzung im Namen einer anderen Person ohne deren Einwilligung.",
        ],
      },
      { type: "h2", text: "9. Verfügbarkeit" },
      {
        type: "p",
        text: [
          "Wir bemühen uns, Cove funktionsfähig zu halten, garantieren aber nicht, dass es stets verfügbar, unterbrechungsfrei oder fehlerfrei ist. Wir können Funktionen ändern, aussetzen oder einstellen.",
        ],
      },
      { type: "h2", text: "10. Haftungsausschlüsse" },
      {
        type: "p",
        text: [
          "Soweit gesetzlich zulässig, wird Cove „wie besehen“ und „wie verfügbar“ bereitgestellt, ohne jegliche ausdrückliche oder stillschweigende Gewährleistung, einschließlich der Eignung für einen bestimmten Zweck. Wir gewährleisten nicht, dass Cove genau, zuverlässig oder fehlerfrei ist oder dass Erinnerungen stets zugestellt werden.",
        ],
      },
      { type: "h2", text: "11. Haftungsbeschränkung" },
      {
        type: "p",
        text: [
          "Soweit gesetzlich zulässig, haften Cove und sein Team nicht für indirekte, zufällige, besondere oder Folgeschäden oder für einen medizinischen Ausgang, ein verpasstes oder falsch getimtes Medikament oder eine im Vertrauen auf Cove getroffene Entscheidung.",
        ],
      },
      { type: "h2", text: "12. Änderungen dieser Bedingungen" },
      {
        type: "p",
        text: [
          "Wir können diese Bedingungen aktualisieren; wir aktualisieren das Datum oben und weisen bei wesentlichen Änderungen darauf hin. Fortgesetzte Nutzung bedeutet, dass du die aktualisierten Bedingungen akzeptierst.",
        ],
      },
      { type: "h2", text: "13. Anwendbares Recht / Streitigkeiten" },
      {
        type: "p",
        text: [
          "Bei einer Streitigkeit schreibe uns zuerst an ",
          { link: "coveivf@gmail.com", href: "mailto:coveivf@gmail.com" },
          ". Zwingende Verbraucherschutzgesetze in deinem Wohnsitzland gelten weiterhin, soweit auf sie nicht verzichtet werden kann. Vorbehaltlich dieser Gesetze unterliegen diese Bedingungen dem Recht der Arabischen Republik Ägypten.",
        ],
      },
      { type: "h2", text: "14. Kontakt" },
      {
        type: "p",
        text: [
          "Fragen zu diesen Bedingungen: ",
          { link: "coveivf@gmail.com", href: "mailto:coveivf@gmail.com" },
          ".",
        ],
      },
    ] as LegalDoc,
  },
};
