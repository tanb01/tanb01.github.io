// Contenu de la page CV. Garder la même structure que en/fr/es.
export default {
  meta: {
    description: 'Benjamin Tan, Consultant CIO Advisory chez Capgemini Invent : cybersécurité, cryptographie post-quantique et transformation cloud.'
  },
  aria: {
    sections: 'Sections de la page',
    home: 'Benjamin Tan, accueil',
    language: 'Langue de la page',
    filter: 'Filtrer les missions par compétence',
    categories: 'Catégories de missions',
    timeline: 'Chronologie des missions, de 2023 à 2026',
    scrollTop: 'Retour en haut de page'
  },
  nav: {
    profile: 'Profil',
    focus: 'Focus PQC',
    missions: 'Missions',
    skills: 'Compétences',
    education: 'Formation',
    contact: 'Contact'
  },
  hero: {
    eyebrow: 'CIO Advisory · Capgemini Invent · Business Technology',
    titleStart: 'Une transformation sécurisée, du cloud à l’ère ',
    titleAccent: 'post-quantique.',
    role: 'Consultant, CIO Advisory',
    lead: 'J’accompagne les DSI et les responsables technologiques dans la définition de leurs stratégies cybersécurité et cloud, puis dans leur traduction en feuilles de route que leurs équipes peuvent livrer.',
    explore: 'Découvrir les missions'
  },
  figures: {
    years: 'ans chez Capgemini Invent',
    missions: 'missions',
    clients: 'clients',
    sectors: 'secteurs',
    users: 'utilisateurs touchés par des programmes de sensibilisation',
    languages: 'langues de travail'
  },
  profile: {
    eyebrow: 'Profil',
    title: 'Formation d’ingénierie, métier de conseil.',
    p1: 'Avec un parcours en <strong>ingénierie de la cybersécurité</strong> et en développement logiciel, j’ai rejoint l’équipe Business Technology de Capgemini Invent en 2023. J’accompagne les directions informatiques, de la définition stratégique des schémas directeurs jusqu’à la mise en œuvre des modèles opérationnels cibles.',
    p2: 'Mes missions couvrent la <strong>stratégie, le risque et la sensibilisation en cybersécurité</strong>, la <strong>transformation cloud et IT</strong>, la gouvernance et la conduite du changement, dans la banque, le luxe, l’énergie, les infrastructures, la défense et le secteur public.',
    p3: 'J’explore également la façon dont l’<strong>IA transforme la cyberdéfense</strong>, de la détection d’anomalies à la sécurité par la déception, et je conçois des agents IA et des outils de données là où ils aident les équipes à mieux travailler.'
  },
  focus: {
    eyebrow: 'Focus actuel · Cryptographie post-quantique',
    title: 'Rendre les organisations résistantes au quantique avant le Q-day.',
    lead: 'Je suis le point de contact France des initiatives de cryptographie post-quantique de Capgemini Invent : sensibilisation, montée en compétences et feuilles de route clients. Avec mon équipe, j’ai développé l’offre de stratégie PQC L2, construite en cinq étapes.',
    agility: 'Crypto-agilité dès la conception',
    steps: {
      discover: {
        label: 'DÉCOUVRIR',
        title: 'Inventaire cryptographique',
        description: 'Cartographier où et comment la cryptographie est utilisée dans les applications, les protocoles et chez les fournisseurs.'
      },
      assess: {
        label: 'ÉVALUER',
        title: 'Évaluation du risque quantique',
        description: 'Prioriser les actifs selon la durée de vie des données et l’exposition au « harvest now, decrypt later ».'
      },
      design: {
        label: 'CONCEVOIR',
        title: 'Crypto-agilité',
        description: 'Concevoir des architectures capables de changer d’algorithmes sans reconstruire les systèmes.'
      },
      govern: {
        label: 'GOUVERNER',
        title: 'Gouvernance et feuille de route',
        description: 'Définir les responsabilités, les politiques et une feuille de route de migration alignée avec les régulateurs.'
      },
      pilot: {
        label: 'PILOTER',
        title: 'Implémentations pilotes',
        description: 'Valider la trajectoire avec des pilotes basés sur les algorithmes sélectionnés par le NIST.'
      }
    }
  },
  missionsSection: {
    eyebrow: 'Missions · 2023 → aujourd’hui',
    title: 'Neuf missions, dix clients, six secteurs.',
    lead: 'Filtrez par compétence, sélectionnez un segment de la chronologie ou ouvrez une mission pour le détail. Les clients sont décrits par secteur.',
    all: 'Toutes',
    empty: 'Aucune mission ne correspond à cette compétence.',
    earlier: 'Avant Capgemini Invent',
    present: 'aujourd’hui'
  },
  groups: {
    cyber: 'Cybersécurité',
    cloud: 'Cloud et IT',
    trans: 'Transformation et gouvernance'
  },
  tags: {
    cyber: 'Cybersécurité',
    risk: 'Cyber-risque',
    aware: 'Sensibilisation et phishing',
    cloud: 'Cloud et opérations IT',
    bid: 'Réponses à appels d’offres',
    gov: 'Gouvernance et PMO',
    change: 'Conduite du changement',
    ai: 'IA et data'
  },
  missions: {
    utility: {
      client: 'Grand énergéticien européen',
      role: 'Conduite du changement · Transformation du modèle opérationnel IT',
      metricValue: '600+',
      metricLabel: 'applications concernées',
      note: 'De retour sur le programme depuis juin 2026 pour construire un cockpit métier',
      details: [
        'Pilotage de la conduite du changement d’une transformation du modèle opérationnel IT couvrant plus de 600 applications.',
        'Co-animation de l’analyse d’impact ayant identifié plus de 13 groupes de rôles (méthode OMOC) pour qualifier et mesurer le changement, côté interne et côté client.',
        'Animation de 5 ateliers sur site et de plus de 10 sessions de sensibilisation et webinaires, et mise à jour des plans de changement pour 6 entités.',
        'Conception d’un kit de communication pour les équipes, les managers et les ambassadeurs du changement.',
        'Création d’un agent IA Copilot pour la gestion des connaissances et d’une solution de reporting Power BI pour l’hypercare.'
      ]
    },
    defence: {
      client: 'Organisation de défense et de sécurité',
      role: 'Réponse à un appel d’offres de transformation Cloud protégé · Phases 1, 3 et 4',
      metricValue: '7 ans',
      metricLabel: 'programme de transformation Cloud',
      details: [
        'Contribution à la réponse à un appel d’offres de transformation vers un Cloud protégé d’une durée de 7 ans.',
        'Co-rédaction des sections sur le modèle opérationnel Cloud, le pilotage de la migration cloud, les tendances technologiques, la conduite du changement, la stratégie de sortie et le FinOps.',
        'Coordination de plus de 10 contributeurs sur le chiffrage, l’offre technique et les bons de commande, avec plus de 20 dirigeants de 3 entités Capgemini et de partenaires.',
        'Préparation de présentations exécutives pour la direction de Capgemini Invent France.'
      ]
    },
    agency: {
      client: 'Agence publique française',
      role: 'Formation de sensibilisation à la cybersécurité pour les managers',
      metricValue: '4 sem.',
      metricLabel: 'du brief à la livraison',
      details: [
        'Conception en 4 semaines d’un atelier de cybersécurité de 3 heures pour les managers, avec exercices interactifs, auto-évaluation et plan d’action.',
        'Rédaction d’un guide pas à pas « former les formateurs » pour les futurs formateurs internes.',
        'Réalisation d’une vidéo tutorielle sur les 3 règles d’or de la cybersécurité pour les managers et sur la construction d’un plan d’action annuel.'
      ]
    },
    gcs: {
      client: 'Groupe mondial de technologie et de conseil',
      role: 'Formation cybersécurité Énergie et Utilities',
      metricValue: 'E&U',
      metricLabel: 'cursus spécifique au secteur',
      details: [
        'Développement d’une formation cybersécurité pour le secteur Énergie et Utilities couvrant les risques du secteur, les réglementations et les pratiques sécurisées tout au long du cycle de vie des projets.',
        'Entretiens avec les RSSI de grands comptes du secteur de l’énergie pour cadrer les besoins de contenu.',
        'Animation de revues hebdomadaires avec une équipe cliente internationale, en anglais.'
      ]
    },
    partnership: {
      client: 'Prestataire de services IT pour la banque',
      role: 'Gouvernance d’un partenariat stratégique',
      metricValue: 'SteerCo',
      metricLabel: 'comités de partenariat',
      details: [
        'Préparation des présentations et des rapports pour les comités de partenariat (SteerCo, points programme).',
        'Conception et animation d’un atelier avec les responsables des ventes, de la delivery et des services financiers, dont des VP, pour co-construire les plans d’action des comptes.',
        'Suivi des décisions des comités et analyse des enquêtes de satisfaction du partenariat.'
      ]
    },
    concessions: {
      client: 'Groupe mondial d’infrastructures et de concessions',
      role: 'Culture cyber, sensibilisation et programme de phishing',
      metricValue: '180k',
      metricLabel: 'utilisateurs dans 7 entités',
      details: [
        'Évaluation de la maturité sur les leviers de sensibilisation cyber et co-construction d’une feuille de route 2025–2027 : risques prioritaires, comportements cibles et KPI.',
        'Appui à un programme de sensibilisation et de phishing de 16 semaines : plus de 200 administrateurs de campagnes, 180k utilisateurs, 7 entités ; analyse d’environ 90k fiches utilisateurs.',
        'Animation de 3 sessions d’onboarding (EN, FR, ES) pour la nouvelle plateforme de phishing et PMO auprès des responsables de la sensibilisation cyber.'
      ]
    },
    publicfin: {
      client: 'Administration publique française',
      role: 'Gouvernance d’un programme cloud',
      metricValue: 'RACI',
      metricLabel: 'pour les futurs comités cloud',
      details: [
        'Préparation des présentations des comités de pilotage et opérationnels et rédaction des comptes rendus.',
        'Définition du RACI des futurs comités cloud.',
        'Création d’une présentation de retours clients pour appuyer une proposition de conduite du changement.'
      ]
    },
    luxury: {
      client: 'Groupe mondial de luxe',
      role: 'Cadre de gestion du cyber-risque à l’échelle du Groupe',
      metricValue: '3 ans',
      metricLabel: 'feuille de route de maturité',
      details: [
        'Appui à la conception et au déploiement d’un cadre de gestion du cyber-risque à l’échelle du Groupe, aligné sur ISO 31000, ISO 27005 et FAIR : gouvernance, formation, outils de suivi et feuille de route de maturité sur 3 ans.',
        'Automatisation du suivi des KPI et KRI pour l’analyse du cyber-risque (appétence au risque) avec Power Automate.',
        'Préparation de formations pour les métiers de la cyber et de présentations pour des comités de gouvernance des risques à plusieurs niveaux.'
      ]
    },
    bank: {
      client: 'Grande banque européenne',
      role: 'PMO · Programme de migration cloud',
      metricValue: '~140',
      metricLabel: 'applications dans la feuille de route',
      details: [
        'PMO d’un programme de migration à grande échelle du on-premise vers le Cloud ; la feuille de route couvrait environ 140 applications.',
        'Suivi du pilotage des streams : présentations de comités et suivi de la consommation budgétaire.',
        'Participation aux instances opérationnelles de suivi des KPI, des incidents et des risques.'
      ]
    }
  },
  earlier: {
    mantu: {
      role: 'Ingénierie d’architecture logicielle (associate)',
      details: [
        'Développement d’outils ERP/SI internes au sein d’une équipe Agile ; principal point de contact d’une équipe de production de 4 ingénieurs.',
        'Rédaction d’un article sur l’automatisation des tests avec Postman et les pipelines CI/CD Azure DevOps.',
        'C#, ASP.NET Core, SQL Server, Vue.js, Blazor, Docker, Azure DevOps.'
      ]
    },
    ece: {
      role: 'Secrétariat général',
      details: [
        'Planification des activités avec le Président, les responsables et le bureau international.',
        'Coordination de plus de 4 activités pour 11 étudiants en échange et information de 20 membres pendant la COVID-19.',
        'Suivi juridique et administratif.'
      ]
    }
  },
  skills: {
    eyebrow: 'Compétences',
    title: 'Ce que j’apporte à un programme.',
    lead: 'Sélectionnez un domaine pour voir les missions où je l’ai appliqué.',
    domains: 'Domaines',
    frameworks: 'Référentiels et méthodes',
    tools: 'Outils et technologies'
  },
  education: {
    eyebrow: 'Formation',
    title: 'Ingénierie, management et quelques prix.',
    languagesTitle: 'Langues',
    awardsTitle: 'Distinctions et certifications',
    items: {
      audencia: 'MSc Management-Ingénierie · Management et Conseil',
      harvard: 'Développement professionnel · Management et Cybersécurité',
      ece: 'Diplôme d’ingénieur · Systèmes d’information et Cybersécurité',
      bangor: 'Semestre d’échange · Ingénierie électronique',
      lycee: 'Baccalauréat scientifique français · Spécialité SVT'
    }
  },
  languages: {
    english: { name: 'Anglais', level: 'Langue maternelle / bilingue' },
    french: { name: 'Français', level: 'Langue maternelle / bilingue' },
    spanish: { name: 'Espagnol', level: 'Usage professionnel' },
    creole: { name: 'Créole haïtien', level: 'Usage professionnel' }
  },
  awards: [
    '1re place, concours scientifique C’Génial, équipe « Spectrofacile »',
    '3e place, Olympiades de Physique, équipe « Spectrofacile »',
    'Bourse d’excellence Major',
    'Certification Design Thinker',
    'Notions de base de la prévention des risques professionnels'
  ],
  contact: {
    eyebrow: 'Contact',
    title: 'Parlons de votre prochaine transformation.',
    copy: 'Copier l’e-mail',
    copied: 'Copié',
    copyUnavailable: 'Copie indisponible'
  },
  footer: {
    note: 'Les noms de clients ne sont pas communiqués ; les missions sont décrites par secteur.'
  },
  error: {
    notFound: 'Page introuvable',
    other: 'Une erreur s’est produite',
    back: 'Retour au CV'
  }
}
