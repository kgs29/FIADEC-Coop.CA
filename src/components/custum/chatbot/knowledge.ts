/**
 * Base de connaissances du chatbot FIADEC.
 *
 * Source : « FIADEC – Manuel de procédures » (pages 86 à 105 : chèques, virements,
 * politique et procédures de crédit). Seules les informations utiles aux membres et
 * aux visiteurs sont exposées ici ; les écritures comptables, la clôture de journée et
 * les contrôles internes restent volontairement hors du chatbot public.
 *
 * Les mots-clés sont saisis sans accent (le moteur normalise aussi la saisie).
 * Les montants issus du manuel sont donnés à titre indicatif : le manuel présente
 * quelques écarts internes (ancienneté 3 ou 6 mois, taux, frais de dossier).
 */

export type Lang = "fr" | "en";

export type Localized<T> = Readonly<Record<Lang, T>>;

export type KbEntry = Readonly<{
  id: string;
  /** Libellé court, utilisé pour les boutons de suggestion. */
  label: Localized<string>;
  keywords: Localized<readonly string[]>;
  answer: Localized<string>;
  /**
   * Entrée « vue d'ensemble » : son score est plafonné et elle perd les égalités,
   * afin qu'une question précise l'emporte toujours sur un thème général.
   */
  generic?: boolean;
  /** Ajoute la mention « informations indicatives » sous la réponse. */
  indicative?: boolean;
  link?: Readonly<{ href: string; label: Localized<string> }>;
  /** Identifiants des entrées proposées ensuite comme questions suivantes. */
  related?: readonly string[];
}>;

export const INDICATIVE_NOTE: Localized<string> = {
  fr: "ℹ️ Information indicative issue de notre manuel de procédures : confirmez les montants et conditions exacts auprès de votre agence.",
  en: "ℹ️ Indicative information from our procedures manual: please confirm exact amounts and conditions with your branch.",
};

const CONTACT_LINK = {
  href: "/web/contact-us",
  label: { fr: "Nous contacter", en: "Contact us" },
} as const;

export const KNOWLEDGE_BASE: readonly KbEntry[] = [
  // ───────────────────────────── Salutations & contact ─────────────────────────────
  {
    id: "greeting",
    label: { fr: "Bonjour", en: "Hello" },
    keywords: {
      fr: ["bonjour", "bonsoir", "salut", "coucou", "hello", "bonne journee", "salutations"],
      en: ["hello", "hi", "hey", "good morning", "good evening", "good afternoon", "greetings"],
    },
    answer: {
      fr: "Bonjour ! 👋 Je peux vous renseigner sur les crédits (conditions, taux, dossier, délais), les virements et l'encaissement de chèques. Posez votre question ou choisissez un sujet ci-dessous.",
      en: "Hello! 👋 I can help with loans (conditions, rates, application, timelines), transfers and cheque cashing. Ask your question or pick a topic below.",
    },
    related: ["credit_overview", "virement_overview", "cheque_encaissement", "credit_eligibility"],
  },
  {
    id: "thanks",
    label: { fr: "Merci", en: "Thanks" },
    keywords: {
      fr: ["merci", "merci beaucoup", "super", "parfait", "ok merci", "je vous remercie"],
      en: ["thanks", "thank you", "thank you very much", "great", "perfect", "much appreciated"],
    },
    answer: {
      fr: "Avec plaisir ! 😊 N'hésitez pas si vous avez d'autres questions.",
      en: "You're welcome! 😊 Feel free to ask if you have other questions.",
    },
    related: ["credit_overview", "virement_overview"],
  },
  {
    id: "human_contact",
    label: { fr: "Parler à un conseiller", en: "Talk to an advisor" },
    keywords: {
      fr: [
        "conseiller", "agent", "humain", "parler a quelqu un", "rendez vous", "rdv",
        "contacter", "joindre", "telephone", "appeler", "agence", "adresse", "email", "mail",
      ],
      en: [
        "advisor", "agent", "human", "speak to someone", "appointment", "contact", "call",
        "phone", "branch", "address", "email", "reach",
      ],
    },
    answer: {
      fr: "Un conseiller peut vous recevoir en agence (Yaoundé, Douala, Dschang). Utilisez notre formulaire de contact, ou passez directement à l'agence avec votre CNI ou passeport valide.",
      en: "An advisor can meet you at a branch (Yaoundé, Douala, Dschang). Use our contact form, or visit a branch directly with your valid ID card or passport.",
    },
    link: CONTACT_LINK,
    related: ["credit_documents", "complaints"],
  },
  {
    id: "complaints",
    label: { fr: "Faire une réclamation", en: "Make a complaint" },
    keywords: {
      fr: [
        "plainte", "reclamation", "reclamer", "mecontent", "probleme avec", "recours",
        "contester", "refus de credit", "credit refuse", "demande rejetee",
      ],
      en: ["complaint", "complain", "unhappy", "dissatisfied", "appeal", "contest", "loan refused", "rejected application"],
    },
    answer: {
      fr: "Les plaintes des clients sont reçues et instruites par le Comité de Surveillance et d'Audit Interne, qui garde un secret absolu sur les crédits accordés ou refusés. Adressez votre réclamation à votre agence ou via notre page de contact.",
      en: "Customer complaints are received and investigated by the Supervisory and Internal Audit Committee, which keeps credit decisions strictly confidential. Send your complaint to your branch or through our contact page.",
    },
    link: CONTACT_LINK,
    related: ["human_contact", "credit_process"],
  },

  // ───────────────────────────── Crédit ─────────────────────────────
  {
    id: "credit_types",
    generic: true,
    label: { fr: "Types de crédit", en: "Loan types" },
    keywords: {
      fr: [
        "type de credit", "types de credit", "types de pret", "type de pret", "produits de credit",
        "quels credits", "quels prets", "credit consommation", "pret consommation", "consommation",
        "credit production", "activite de production", "pret logement", "credit logement", "logement",
        "maison", "construire", "terrain", "agriculture", "elevage", "artisanat", "commerce",
        "avance sur salaire",
      ],
      en: [
        "loan types", "types of loans", "credit products", "which loans", "consumer loan",
        "production loan", "business loan", "housing loan", "home loan", "mortgage", "house", "land",
        "agriculture", "farming", "trade", "salary advance",
      ],
    },
    answer: {
      fr: "Nos crédits se répartissent en :\n• Consommation : achats de biens, événements, avances sur salaire\n• Activités de production : agriculture, élevage, artisanat, petite industrie, commerce\n• Logement : achat de terrain ou de maison, construction, rénovation\n• Découvert (sur salaire domicilié)\n• Marchés publics et privés",
      en: "Our loans fall into:\n• Consumer: goods, events, salary advances\n• Production activities: agriculture, livestock, crafts, small industry, trade\n• Housing: land or house purchase, construction, renovation\n• Overdraft (on a domiciled salary)\n• Public and private contracts",
    },
    link: { href: "/web/services", label: { fr: "Voir nos produits", en: "See our products" } },
    related: ["credit_eligibility", "credit_rates", "credit_duration", "credit_overdraft"],
  },
  {
    id: "credit_overview",
    generic: true,
    label: { fr: "Crédit", en: "Loans" },
    keywords: {
      fr: ["credit", "credits", "pret", "prets", "emprunt", "emprunter", "financement", "financer", "demander un credit", "obtenir un credit", "avoir un credit"],
      en: ["loan", "loans", "credit", "borrow", "borrowing", "financing", "finance", "apply for a loan", "get a loan"],
    },
    answer: {
      fr: "FIADEC accorde des crédits à ses membres selon leur capacité de remboursement, après une étude collégiale du dossier (la garantie vient en complément, elle ne remplace jamais la capacité de rembourser).\n\nSur quoi voulez-vous des précisions ? Conditions, documents, taux, durée, garanties, remboursement…",
      en: "FIADEC grants loans to its members based on their repayment capacity, after a collegial review of the file (collateral is only a complement and never replaces repayment capacity).\n\nWhat would you like to know? Conditions, documents, rates, duration, guarantees, repayment…",
    },
    related: ["credit_types", "credit_eligibility", "credit_documents", "credit_rates", "credit_process"],
  },
  {
    id: "credit_eligibility",
    label: { fr: "Conditions pour un crédit", en: "Loan eligibility" },
    keywords: {
      fr: [
        "condition", "conditions", "conditions d acces", "eligible", "eligibilite", "criteres",
        "qui peut avoir un credit", "puis je avoir un credit", "pour avoir un credit", "anciennete",
        "etre membre", "apport personnel", "liste noire", "anemcam", "qualifier", "exigences",
      ],
      en: [
        "conditions", "requirements", "requirements to get a loan", "requirements for a loan", "conditions to get a loan", "eligible", "eligibility", "criteria", "who can get a loan",
        "can i get a loan", "seniority", "membership length", "be a member", "personal contribution",
        "blacklist", "qualify",
      ],
    },
    answer: {
      fr: "Pour demander un crédit, il faut notamment :\n• être membre depuis au moins 3 mois et avoir un dossier d'ouverture de compte complet\n• avoir épargné régulièrement et mouvementé son compte\n• avoir une CNI ou un passeport valide\n• avoir un projet/une activité viable et une capacité de remboursement démontrée (source de revenu vérifiable)\n• apporter au moins 20 % du coût du projet quand c'est applicable\n• proposer des garanties (épargne bloquée, caution, etc.)\n• avoir remboursé son précédent prêt, sans antécédent négatif ni inscription sur la liste noire ANEMCAM\n\nNe sont pas éligibles : les membres en impayé, ceux avec un engagement en cours problématique, les adhérents de moins de 3 mois et ceux ayant fait une fausse déclaration.",
      en: "To apply for a loan you generally need:\n• at least 3 months of membership and a complete account-opening file\n• regular savings and account activity\n• a valid national ID card or passport\n• a viable project/activity and demonstrated repayment capacity (verifiable income)\n• at least 20% personal contribution to the project cost where applicable\n• guarantees (blocked savings, guarantor, etc.)\n• a fully repaid previous loan, no negative history and no ANEMCAM blacklisting\n\nNot eligible: members with unpaid debts, those with problematic ongoing commitments, members of less than 3 months and anyone who made a false declaration.",
    },
    indicative: true,
    related: ["credit_documents", "credit_guarantees", "credit_savings", "credit_process"],
  },
  {
    id: "credit_documents",
    label: { fr: "Documents du dossier", en: "Application documents" },
    keywords: {
      fr: [
        "dossier", "dossier de credit", "documents", "pieces", "pieces a fournir", "constituer",
        "demande manuscrite", "lettre de demande", "quels documents", "papiers", "cni", "plan de localisation",
        "fiche technique",
      ],
      en: [
        "file", "application", "application file", "documents", "papers", "required documents",
        "handwritten request", "application letter", "id card", "location plan", "technical sheet",
      ],
    },
    answer: {
      fr: "Votre dossier de crédit comprend :\n• une demande manuscrite signée (adresse, objet du crédit, montant, garanties proposées, cautions, durée et modalités de remboursement)\n• la photocopie de votre CNI portant la mention « dépôt pour crédit », la date et la signature\n• le plan de localisation de votre domicile\n• une fiche technique décrivant l'activité envisagée\n\nSi vous ne savez ni lire ni écrire, deux témoins signent à votre place (mention « lu et approuvé »). Selon le crédit, des justificatifs de garantie (titres fonciers, factures, etc.) sont aussi demandés.",
      en: "Your loan file includes:\n• a signed handwritten request (address, purpose, amount, proposed guarantees, guarantors, duration and repayment terms)\n• a photocopy of your ID card marked \"deposited for credit\", dated and signed\n• a location plan of your home\n• a technical sheet describing the planned activity\n\nIf you cannot read or write, two witnesses sign for you. Depending on the loan, guarantee documents (land titles, invoices, etc.) are also required.",
    },
    related: ["credit_process", "credit_guarantees", "credit_eligibility", "credit_fees"],
  },
  {
    id: "credit_rates",
    label: { fr: "Taux d'intérêt", en: "Interest rates" },
    keywords: {
      fr: [
        "taux", "taux d interet", "taux de credit", "taux credit", "interet", "interets",
        "combien coute un credit", "cout du credit", "pourcentage", "18", "20", "24",
      ],
      en: ["rate", "rates", "interest", "interest rate", "interest rates", "how much does a loan cost", "cost of credit", "percentage"],
    },
    answer: {
      fr: "Les taux d'intérêt varient selon le produit (fourchette générale : 10 % à 24 %). À titre indicatif :\n• Consommation : 18 % (prêt couvert par l'épargne)\n• Activité de production : 20 %\n• Logement : 18 %\n• Marchés publics et privés : 18 %\n• Découvert : 4 % (intérêts déduits au décaissement)\n\nLe taux est fixé pour la durée du prêt et les intérêts sont calculés sur le capital restant dû.",
      en: "Interest rates depend on the product (general range: 10% to 24%). Indicatively:\n• Consumer: 18% (loan covered by savings)\n• Production activity: 20%\n• Housing: 18%\n• Public and private contracts: 18%\n• Overdraft: 4% (interest deducted at disbursement)\n\nThe rate is fixed for the loan term and interest is calculated on the outstanding principal.",
    },
    indicative: true,
    related: ["credit_fees", "credit_duration", "credit_repayment", "credit_penalty"],
  },
  {
    id: "credit_fees",
    label: { fr: "Frais de dossier", en: "Application fees" },
    keywords: {
      fr: [
        "frais", "frais de dossier", "frais d etude", "frais de mise en place", "achat de la demande",
        "formulaire de demande", "cout du dossier", "commission credit", "etude de dossier",
      ],
      en: ["fees", "file fees", "application fee", "processing fee", "setup fee", "cost of application", "commission"],
    },
    answer: {
      fr: "Les frais varient selon le crédit : achat du formulaire de demande (environ 1 000 à 5 000 FCFA) et frais de dossier de l'ordre de 1 % à 4 % du montant (davantage pour les marchés publics, avec un minimum). Ils sont payables à la demande et au renouvellement s'il y a lieu. Une assurance et un renforcement des parts sociales/fonds de solidarité s'ajoutent à la mise en place.",
      en: "Fees depend on the loan: purchase of the application form (about 1,000 to 5,000 FCFA) and a processing fee of roughly 1% to 4% of the amount (higher for public contracts, with a minimum). They are payable at application and at renewal if applicable. Insurance and a top-up of shares/solidarity fund apply at set-up.",
    },
    indicative: true,
    related: ["credit_rates", "credit_insurance", "credit_disbursement"],
  },
  {
    id: "credit_duration",
    label: { fr: "Durée du crédit", en: "Loan duration" },
    keywords: {
      fr: [
        "duree", "duree maximale", "duree du pret", "duree d un pret", "duree du credit", "combien de temps pour rembourser", "echeance", "mois", "maximum",
        "plafond", "montant maximum", "combien puis je emprunter", "montant du credit", "limite",
      ],
      en: [
        "duration", "maximum duration", "term", "loan term", "how long to repay", "months", "maximum", "ceiling", "limit",
        "maximum amount", "how much can i borrow", "loan amount",
      ],
    },
    answer: {
      fr: "La durée dépend du crédit et ne dépasse en principe pas 24 mois :\n• Consommation et production : 24 mois maximum\n• Logement : jusqu'à 48 mois\n• Découvert : 1 mois renouvelable\n• Marchés publics/privés : selon les termes du contrat\n\nLa durée est adaptée à la durée de vie du bien financé et à votre capacité de paiement. Le montant maximal dépend du plafond du produit (environ 5 % du passif ou du capital de la coopérative) et des règles prudentielles.",
      en: "Duration depends on the loan and in principle does not exceed 24 months:\n• Consumer and production: up to 24 months\n• Housing: up to 48 months\n• Overdraft: 1 month, renewable\n• Public/private contracts: as per the contract terms\n\nThe term is matched to the life of the financed asset and your repayment capacity. The maximum amount depends on the product ceiling (around 5% of the cooperative's liabilities or capital) and prudential rules.",
    },
    indicative: true,
    related: ["credit_rates", "credit_savings", "credit_approval_levels"],
  },
  {
    id: "credit_savings",
    label: { fr: "Épargne requise", en: "Required savings" },
    keywords: {
      fr: [
        "epargne", "epargne minimale", "epargne bloquee", "30", "40", "combien d epargne",
        "epargne obligatoire", "epargner", "part sociale", "parts sociales", "fonds de solidarite",
      ],
      en: [
        "savings", "minimum savings", "blocked savings", "how much savings", "required savings",
        "save", "share capital", "shares", "solidarity fund",
      ],
    },
    answer: {
      fr: "Tout crédit doit être couvert par une épargne :\n• en règle générale, au moins 30 % du montant du crédit (40 % pour les projets plus risqués comme l'achat de terrain ou la construction)\n• cette épargne doit exister au moment de la demande et ne jamais provenir du crédit demandé\n\nÀ la mise en place, les parts sociales et le fonds de solidarité sont aussi augmentés (minimum 10 % du montant accordé), avant l'octroi du crédit.",
      en: "Every loan must be backed by savings:\n• generally at least 30% of the loan amount (40% for riskier projects such as land purchase or construction)\n• these savings must exist at application time and never come from the requested loan\n\nAt set-up, shares and the solidarity fund are also increased (minimum 10% of the amount granted), before the loan is released.",
    },
    indicative: true,
    related: ["credit_guarantees", "credit_eligibility", "credit_penalty"],
  },
  {
    id: "credit_guarantees",
    label: { fr: "Garanties", en: "Guarantees" },
    keywords: {
      fr: [
        "garantie", "garanties", "caution", "cautionnement", "hypotheque", "titre foncier", "gage",
        "nantissement", "caution solidaire", "caution hypothecaire", "domiciliation du salaire",
        "domicilier", "bien en garantie", "garant",
      ],
      en: [
        "guarantee", "guarantees", "collateral", "guarantor", "surety", "mortgage", "land title",
        "pledge", "salary domiciliation", "domicile salary",
      ],
    },
    answer: {
      fr: "Outre l'épargne bloquée, FIADEC peut demander des garanties additionnelles :\n• domiciliation de votre salaire à la coopérative\n• caution solidaire (acte signé, avec la mention manuscrite du montant maximal garanti, en lettres et en chiffres)\n• biens immeubles : titre foncier (ou preuve du début de la procédure) avec hypothèque aux frais de l'emprunteur ; pas d'hypothèque de second rang\n• biens meubles : gage (avec ou sans dépossession) ; nantissement du fonds de commerce, du matériel professionnel, des véhicules, des stocks, des valeurs mobilières\n\nUn simple certificat de vente de terrain légalisé n'est en principe pas retenu (exceptions possibles en zone rurale).",
      en: "Besides blocked savings, FIADEC may require additional guarantees:\n• domiciliation of your salary at the cooperative\n• joint guarantor (signed deed with the guaranteed maximum amount handwritten in words and figures)\n• real estate: land title (or proof that the titling procedure has started) with a mortgage at the borrower's expense; no second-rank mortgages\n• movable assets: pledge (with or without dispossession); lien on business assets, professional equipment, vehicles, stock, securities\n\nA mere legalised land sale certificate is generally not accepted (exceptions may apply in rural areas).",
    },
    indicative: true,
    related: ["credit_savings", "credit_documents", "credit_disbursement"],
  },
  {
    id: "credit_process",
    label: { fr: "Étapes d'un crédit", en: "Loan process" },
    keywords: {
      fr: [
        "etapes", "processus", "procedure", "comment obtenir un credit", "comment ca marche",
        "comment demander", "etude", "comite de credit", "approbation", "delai", "combien de temps",
        "quand", "reponse", "decision", "notification", "visite",
      ],
      en: [
        "steps", "process", "procedure", "how to get a loan", "how does it work", "how to apply",
        "review", "credit committee", "approval", "delay", "how long", "when", "answer", "decision",
        "notification", "visit",
      ],
    },
    answer: {
      fr: "Les étapes d'un crédit :\n1. Dépôt de la demande et du dossier à l'agence (enregistrée dans le registre des demandes)\n2. Étude du dossier : analyse de la capacité et de la volonté de remboursement, visite chez vous et chez votre caution\n3. Décision du Comité de Crédit (il se réunit toutes les deux semaines) puis notification\n4. Vous avez 1 mois après notification pour accomplir les formalités de déblocage, sinon la décision devient caduque\n5. Signature des documents, prise des garanties, assurance, puis déblocage\n\nAprès le déblocage, une visite de suivi a lieu dans la semaine, puis régulièrement.",
      en: "Loan steps:\n1. Submit the application and file at the branch (recorded in the loan request register)\n2. File review: repayment capacity and willingness analysis, visit to your home and your guarantor\n3. Credit Committee decision (it meets every two weeks), then notification\n4. You have 1 month after notification to complete the release formalities, otherwise the decision lapses\n5. Signing of documents, collateral, insurance, then disbursement\n\nAfter disbursement, a follow-up visit takes place within a week, then regularly.",
    },
    indicative: true,
    related: ["credit_documents", "credit_approval_levels", "credit_disbursement"],
  },
  {
    id: "credit_approval_levels",
    label: { fr: "Qui approuve le crédit ?", en: "Who approves the loan?" },
    keywords: {
      fr: [
        "qui decide", "qui approuve", "qui autorise", "autorisation", "comite d agence",
        "comite de direction", "conseil d administration", "niveau d approbation", "500 000",
        "1 000 000", "5 000 000",
      ],
      en: [
        "who decides", "who approves", "who authorises", "authorization", "authorisation", "branch committee",
        "management committee", "board of directors", "approval level", "approval limits",
      ],
    },
    answer: {
      fr: "L'octroi suit le principe de collégialité. Selon le montant (prêts couverts par l'épargne et la garantie) :\n• Comité d'agence : jusqu'à 500 000 FCFA\n• Comité de direction : jusqu'à 1 000 000 FCFA\n• Comité de crédit : jusqu'à 5 000 000 FCFA\n• Conseil d'Administration : au-delà, sur proposition du Comité de crédit",
      en: "Approval follows the collegial principle. Depending on the amount (loans covered by savings and collateral):\n• Branch committee: up to 500,000 FCFA\n• Management committee: up to 1,000,000 FCFA\n• Credit committee: up to 5,000,000 FCFA\n• Board of Directors: above that, on the Credit Committee's proposal",
    },
    indicative: true,
    related: ["credit_process", "credit_duration"],
  },
  {
    id: "credit_disbursement",
    label: { fr: "Déblocage des fonds", en: "Loan disbursement" },
    keywords: {
      fr: [
        "deblocage", "debloquer", "decaissement", "mise en place", "convention de pret", "reconnaissance de dette",
        "billet a ordre", "tableau d amortissement", "amortissement", "recevoir l argent", "recevoir les fonds",
        "fiche de mise en place",
      ],
      en: [
        "disbursement", "release of funds", "release", "set up", "loan agreement", "acknowledgement of debt",
        "promissory note", "amortization", "amortisation", "repayment schedule", "receive the money", "receive funds",
      ],
    },
    answer: {
      fr: "Avant le déblocage, toutes les conditions fixées par le Comité doivent être remplies :\n• convention de prêt (et convention hypothécaire si hypothèque, établie par un notaire)\n• garanties prises et formalisées\n• tableau d'amortissement signé (« lu et approuvé »)\n• reconnaissance de dette signée et légalisée, billet à ordre\n• acte de cautionnement signé par la caution\n• assurance du crédit et augmentation des parts sociales/fonds de solidarité\n• fiche de mise en place signée par les responsables habilités\n\nLes fonds sont versés à la coopérative ou par virement bancaire selon le produit.",
      en: "Before disbursement, all conditions set by the Committee must be met:\n• loan agreement (and mortgage agreement drawn up by a notary if secured by a mortgage)\n• collateral taken and formalised\n• signed amortisation schedule (\"read and approved\")\n• signed, legalised acknowledgement of debt and promissory note\n• guarantor's signed deed of surety\n• loan insurance and top-up of shares/solidarity fund\n• set-up form signed by the authorised officers\n\nFunds are paid at the cooperative or by bank transfer depending on the product.",
    },
    indicative: true,
    related: ["credit_insurance", "credit_repayment", "credit_guarantees"],
  },
  {
    id: "credit_repayment",
    label: { fr: "Remboursement", en: "Repayment" },
    keywords: {
      fr: [
        "remboursement", "rembourser", "payer mon credit", "mensualite", "echeance", "paiement",
        "remboursement anticipe", "rembourser avant", "differe", "recu", "traite", "capital",
      ],
      en: [
        "repayment", "repay", "pay my loan", "monthly payment", "instalment", "installment", "payment",
        "early repayment", "repay early", "deferral", "receipt", "principal",
      ],
    },
    answer: {
      fr: "Chaque remboursement comprend le capital, les intérêts et les taxes. Les intérêts sont payables mensuellement ; un différé du capital est possible selon le cycle de production. Vous pouvez rembourser votre prêt par anticipation à tout moment. Tout remboursement se fait contre un reçu de la coopérative ou par virement.\n\nEn cas de retard, le montant versé couvre d'abord les pénalités, puis les intérêts, puis le capital.",
      en: "Each repayment covers principal, interest and taxes. Interest is payable monthly; a principal deferral is possible depending on the production cycle. You may repay early at any time. All repayments are made against a cooperative receipt or by transfer.\n\nIf you are late, payments apply first to penalties, then interest, then principal.",
    },
    related: ["credit_penalty", "credit_rates", "credit_rescheduling"],
  },
  {
    id: "credit_penalty",
    label: { fr: "Retard & pénalités", en: "Late payment & penalties" },
    keywords: {
      fr: [
        "penalite", "penalites", "retard", "en retard", "impaye", "impayes", "amende", "defaut de paiement",
        "je ne peux pas payer", "poursuite", "poursuites", "action judiciaire", "justice", "saisie",
      ],
      en: [
        "penalty", "penalties", "late", "late payment", "overdue", "unpaid", "fine", "default",
        "i cannot pay", "legal action", "lawsuit", "seizure",
      ],
    },
    answer: {
      fr: "Un prêt est en retard dès que l'échéance n'est pas payée en totalité à la date prévue. Une pénalité de 1,5 % par mois s'applique alors sur l'échéance en retard.\n\nSi le retard atteint 60 jours, l'épargne bloquée en garantie est utilisée pour rembourser le solde. En dernier recours, après échec du recouvrement amiable et autorisation du Conseil d'Administration, la coopérative peut engager des poursuites judiciaires.\n\nEn cas de difficulté, contactez votre agence au plus tôt : un rééchelonnement peut être étudié.",
      en: "A loan is overdue as soon as the instalment is not paid in full on the due date. A penalty of 1.5% per month then applies to the late instalment.\n\nIf the delay reaches 60 days, the savings blocked as collateral are used to repay the balance. As a last resort, after amicable recovery fails and with Board authorisation, the cooperative may take legal action.\n\nIf you are struggling, contact your branch early: rescheduling can be considered.",
    },
    indicative: true,
    link: CONTACT_LINK,
    related: ["credit_rescheduling", "credit_repayment"],
  },
  {
    id: "credit_rescheduling",
    label: { fr: "Rééchelonnement", en: "Rescheduling" },
    keywords: {
      fr: ["reechelonnement", "reechelonner", "refinancement", "refinancer", "renegocier", "etaler", "allonger", "prolonger"],
      en: ["rescheduling", "reschedule", "refinancing", "refinance", "renegotiate", "extend", "spread out"],
    },
    answer: {
      fr: "Après une analyse approfondie de votre situation, FIADEC peut rééchelonner ou refinancer un prêt en retard ou échu si vous avez prouvé votre volonté et votre capacité à rembourser. La procédure est la même que pour un nouveau prêt ; les intérêts courus, pénalités et frais de dossier sont payés ou déduits du nouveau prêt. Le rééchelonnement est limité à deux fois pendant la durée du prêt.",
      en: "After an in-depth review of your situation, FIADEC may reschedule or refinance an overdue or matured loan if you have shown your willingness and ability to repay. The procedure is the same as for a new loan; accrued interest, penalties and file fees are paid or deducted from the new loan. Rescheduling is limited to twice during the life of the loan.",
    },
    indicative: true,
    related: ["credit_penalty", "credit_repayment"],
  },
  {
    id: "credit_insurance",
    label: { fr: "Assurance crédit", en: "Loan insurance" },
    keywords: {
      fr: [
        "assurance", "assure", "deces", "invalidite", "incendie", "explosion", "assurance vie",
        "assurance credit", "groupe emprunteur", "prime d assurance", "emprunteur decede",
      ],
      en: [
        "insurance", "insured", "death", "disability", "fire", "explosion", "life insurance",
        "loan insurance", "borrower insurance", "insurance premium", "borrower dies",
      ],
    },
    answer: {
      fr: "Tous les crédits sont assurés. L'assurance garantit le paiement du capital restant dû en cas de décès ou d'invalidité permanente et totale de l'emprunteur (hors échéances déjà échues et impayées). Elle couvre aussi l'incendie et l'explosion des investissements ou équipements hypothéqués. Les frais d'assurance sont réglés à la mise en place du crédit.",
      en: "All loans are insured. The insurance covers the outstanding principal in case of the borrower's death or permanent total disability (excluding instalments already due and unpaid). It also covers fire and explosion of mortgaged investments or equipment. Insurance fees are paid when the loan is set up.",
    },
    indicative: true,
    related: ["credit_fees", "credit_disbursement"],
  },
  {
    id: "credit_overdraft",
    label: { fr: "Découvert", en: "Overdraft" },
    keywords: {
      fr: ["decouvert", "decouvert bancaire", "avance sur compte", "salaire domicilie", "effet a l encaissement"],
      en: ["overdraft", "account advance", "domiciled salary", "bill for collection"],
    },
    answer: {
      fr: "Le découvert est accordé aux membres qui domicilient leur salaire à la coopérative et ont un effet à l'encaissement déposé à FIADEC.\n• Taux : 4 % (intérêts calculés et déduits au décaissement)\n• Durée : 1 mois, renouvelable\n• Plafond : 100 % de la partie libre du salaire (secteur public) ou 50 % (secteur privé)",
      en: "The overdraft is granted to members who domicile their salary at the cooperative and have a bill lodged for collection at FIADEC.\n• Rate: 4% (interest calculated and deducted at disbursement)\n• Term: 1 month, renewable\n• Ceiling: 100% of the free portion of salary (public sector) or 50% (private sector)",
    },
    indicative: true,
    related: ["credit_rates", "credit_guarantees"],
  },
  {
    id: "credit_contracts",
    label: { fr: "Marchés publics", en: "Public contracts" },
    keywords: {
      fr: [
        "marche public", "marches publics", "marche prive", "marches prives", "bon de commande",
        "contrat", "financement de contrat", "attestation de virement", "appel d offres", "domiciliation du marche",
      ],
      en: [
        "public contract", "public contracts", "private contract", "purchase order", "contract financing",
        "irrevocable transfer", "tender", "domiciliation of the contract",
      ],
    },
    answer: {
      fr: "FIADEC finance les marchés publics et privés et les bons de commande selon les termes des prêts pour activités de production. En plus de l'épargne (au moins 30 %) et des garanties, il faut domicilier le marché à la coopérative et fournir une attestation de virement irrévocable signée par l'organisme ou la direction générale qui a émis le marché. La durée suit les termes du contrat ; taux indicatif : 18 %.",
      en: "FIADEC finances public and private contracts and purchase orders on the terms of production loans. In addition to savings (at least 30%) and guarantees, the contract must be domiciled at the cooperative and an irrevocable transfer certificate signed by the issuing body or its general management is required. The term follows the contract; indicative rate: 18%.",
    },
    indicative: true,
    related: ["credit_guarantees", "credit_fees", "credit_rates"],
  },

  // ───────────────────────────── Virements ─────────────────────────────
  {
    id: "virement_overview",
    generic: true,
    label: { fr: "Virements", en: "Transfers" },
    keywords: {
      fr: ["virement", "virements", "virer", "transferer", "transfert", "envoyer de l argent", "envoyer de l'argent", "compte a compte", "ordre de virement"],
      en: ["transfer", "transfers", "wire", "send money", "account to account", "transfer order", "bank transfer"],
    },
    answer: {
      fr: "Un virement débite le compte du donneur d'ordre pour créditer un autre compte (un tiers ou vous-même), sur la base d'un ordre écrit.\n• Virement simple : une seule opération\n• Virement permanent : opérations multiples et périodiques\n• Virement émis : les fonds partent de FIADEC (sur place ou déplacé)\n• Virement reçu : les fonds arrivent d'une autre institution ou d'un particulier\n\nQue voulez-vous savoir ?",
      en: "A transfer debits the payer's account to credit another account (a third party or yourself), based on a written order.\n• Simple transfer: a single operation\n• Standing order: multiple, periodic operations\n• Outgoing transfer: funds leave FIADEC (same-branch or inter-branch)\n• Incoming transfer: funds arrive from another institution or an individual\n\nWhat would you like to know?",
    },
    related: ["virement_ordre", "virement_sur_place", "virement_deplace", "virement_recu"],
  },
  {
    id: "virement_ordre",
    label: { fr: "Remplir un ordre de virement", en: "Filling a transfer order" },
    keywords: {
      fr: [
        "ordre de virement", "mentions obligatoires", "remplir un ordre", "mentions", "formulaire de virement",
        "que faut il ecrire", "comment faire un virement", "faire un virement", "effectuer un virement",
      ],
      en: [
        "transfer order", "mandatory information", "fill a transfer", "transfer form", "what to write",
        "how to make a transfer", "make a transfer", "do a transfer",
      ],
    },
    answer: {
      fr: "L'ordre de virement doit être écrit, signé et contenir :\n• la date d'exécution et la mention « ordre de virement »\n• le numéro du compte à débiter, le nom et l'adresse du donneur d'ordre\n• le montant en chiffres et en lettres\n• le motif du virement\n• la destination des fonds (FIADEC ou banque) et le numéro du compte à créditer\n• la signature du donneur d'ordre",
      en: "The transfer order must be written, signed and contain:\n• the execution date and the words \"transfer order\"\n• the number of the account to debit, and the payer's name and address\n• the amount in figures and in words\n• the purpose of the transfer\n• the destination of the funds (FIADEC or a bank) and the number of the account to credit\n• the payer's signature",
    },
    related: ["virement_refus", "virement_sur_place", "virement_deplace"],
  },
  {
    id: "virement_refus",
    label: { fr: "Pourquoi mon virement est refusé ?", en: "Why was my transfer refused?" },
    keywords: {
      fr: [
        "virement refuse", "virement impossible", "virement rejete", "pourquoi refuse", "absence de provision",
        "provision insuffisante", "solde insuffisant", "rature", "surcharge", "montant different",
        "non execute", "refus de virement",
      ],
      en: [
        "transfer refused", "transfer rejected", "transfer impossible", "why refused", "insufficient funds",
        "insufficient balance", "no funds", "erasure", "overwriting", "amount mismatch", "not executed",
      ],
    },
    answer: {
      fr: "Un virement ordonné ne peut pas être effectué lorsque :\n• le compte n'a pas la provision suffisante\n• le montant en chiffres diffère du montant en lettres\n• il y a des ratures ou surcharges sur les noms ou numéros de comptes\n• le bénéficiaire n'est pas précisé\n• la signature du donneur d'ordre est absente",
      en: "An ordered transfer cannot be executed when:\n• the account lacks sufficient funds\n• the amount in figures differs from the amount in words\n• names or account numbers contain erasures or overwriting\n• the beneficiary is not specified\n• the payer's signature is missing",
    },
    related: ["virement_ordre", "virement_sur_place"],
  },
  {
    id: "virement_sur_place",
    label: { fr: "Virement sur place", en: "Same-branch transfer" },
    keywords: {
      fr: ["virement sur place", "compte a compte", "meme institution", "virement interne", "gratuit", "sans frais", "feuillet", "feuillets", "3 feuillets"],
      en: ["same branch transfer", "account to account", "same institution", "internal transfer", "free", "no fees", "copy", "copies", "3 copies"],
    },
    answer: {
      fr: "Le virement sur place (compte à compte) transfère des fonds entre deux comptes domiciliés à FIADEC, sans frais.\n\nVous remplissez et signez un ordre en 3 feuillets ; le guichetier vérifie la provision et les mentions, appose le cachet de la mutuelle, puis : feuillet blanc pour vous, rose à la comptabilité, jaune conservé par la mutuelle pour d'éventuels contrôles.",
      en: "A same-branch (account-to-account) transfer moves funds between two accounts held at FIADEC, free of charge.\n\nYou fill in and sign a 3-copy order; the teller checks the funds and mandatory details, applies the cooperative stamp, then: white copy for you, pink to accounting, yellow kept by the cooperative for possible audits.",
    },
    related: ["virement_ordre", "virement_deplace", "virement_refus"],
  },
  {
    id: "virement_deplace",
    label: { fr: "Virement déplacé", en: "Inter-branch transfer" },
    keywords: {
      fr: [
        "virement deplace", "autre agence", "autre institution", "vers une banque", "compte liaison",
        "virement vers une autre agence", "commission de virement", "virement emis", "virement vers une banque",
      ],
      en: [
        "inter branch transfer", "other branch", "other institution", "to a bank", "liaison account",
        "transfer to another branch", "transfer commission", "outgoing transfer", "transfer to a bank",
      ],
    },
    answer: {
      fr: "Pour un virement déplacé (vers une autre agence ou institution), vous établissez un ordre en faveur du compte de liaison en précisant l'agence et le bénéficiaire. Le guichetier contrôle la provision et les informations, vise et appose le cachet (feuillet blanc pour vous, rose à la comptabilité, jaune conservé).\n\nLe Directeur établit ensuite l'ordre vers la banque de la mutuelle, visé par un Administrateur signataire, et le dépose à la banque contre décharge. Des commissions s'appliquent : renseignez-vous en agence sur leur montant.",
      en: "For an inter-branch transfer (to another branch or institution) you draw up an order in favour of the liaison account, stating the branch and beneficiary. The teller checks funds and details, signs and stamps (white copy for you, pink to accounting, yellow kept).\n\nThe Director then prepares the order to the cooperative's bank, countersigned by an authorised Director on the board, and lodges it at the bank against a receipt. Commissions apply: ask your branch for the amount.",
    },
    indicative: true,
    related: ["virement_ordre", "virement_recu", "virement_sur_place"],
  },
  {
    id: "virement_recu",
    label: { fr: "Virement reçu", en: "Incoming transfer" },
    keywords: {
      fr: [
        "virement recu", "virements recus", "recevoir un virement", "attendre un virement", "mon virement n est pas arrive",
        "virement non credite", "historique bancaire", "coup de telephone", "paiement par telephone", "virement non identifie",
        "retirer un virement", "toucher un virement",
      ],
      en: [
        "incoming transfer", "received transfer", "receive a transfer", "waiting for a transfer", "my transfer has not arrived",
        "transfer not credited", "bank history", "phone call", "payment by phone", "unidentified transfer",
        "withdraw a transfer", "collect a transfer",
      ],
    },
    answer: {
      fr: "Un virement reçu n'est payé au bénéficiaire qu'après avoir été crédité sur le compte bancaire de FIADEC, ce que prouve uniquement l'historique bancaire. Aucun virement reçu n'est payé sur simple appel téléphonique.\n\nSi le bénéficiaire n'est pas identifié, les fonds sont mis en attente ; présentez-vous alors à l'agence avec le reçu du virement, pièce d'identité à l'appui, pour être crédité.",
      en: "An incoming transfer is only paid to the beneficiary once it has been credited to FIADEC's bank account, which only the bank statement can prove. No incoming transfer is paid on the strength of a phone call.\n\nIf the beneficiary cannot be identified, the funds are held pending; come to the branch with the transfer receipt and your ID to be credited.",
    },
    related: ["virement_salaire", "virement_deplace", "human_contact"],
  },
  {
    id: "virement_salaire",
    label: { fr: "Salaires & pensions", en: "Salaries & pensions" },
    keywords: {
      fr: [
        "salaire", "salaires", "pension", "pensions", "retraite", "retraites", "cnps", "agent public",
        "fonctionnaire", "virement de salaire", "paie", "solde",
      ],
      en: [
        "salary", "salaries", "pension", "pensions", "retirement", "retiree", "cnps", "civil servant",
        "public servant", "salary transfer", "payroll", "wages",
      ],
    },
    answer: {
      fr: "Les agents publics peuvent recevoir leurs salaires ou pensions de retraite à FIADEC. Votre compte n'est toutefois crédité qu'après que la banque de rattachement a crédité le compte bancaire de FIADEC (confirmé par l'historique bancaire) ; une commission sur virement de salaire peut être prélevée.\n\nDomicilier votre salaire à FIADEC est aussi une garantie appréciée pour certains crédits et le découvert.",
      en: "Public servants can receive their salaries or pensions at FIADEC. Your account is credited only after the partner bank has credited FIADEC's bank account (confirmed by the bank statement); a commission on salary transfers may apply.\n\nDomiciling your salary at FIADEC is also a valued guarantee for some loans and the overdraft.",
    },
    indicative: true,
    related: ["virement_recu", "credit_overdraft", "credit_guarantees"],
  },

  // ───────────────────────────── Chèques ─────────────────────────────
  {
    id: "cheque_encaissement",
    label: { fr: "Encaisser un chèque", en: "Cashing a cheque" },
    keywords: {
      fr: [
        "cheque", "cheques", "encaisser", "encaissement", "encaisser un cheque", "bordereau de remise",
        "bordereau", "visa", "deposer un cheque", "toucher un cheque", "remise de cheque", "passeport",
        "cni expiree", "cni perimee", "carte perimee",
      ],
      en: [
        "cheque", "cheques", "check", "checks", "cash a cheque", "cashing", "deposit slip", "slip",
        "endorsement", "deposit a cheque", "cheque deposit", "passport", "expired id", "expired card",
      ],
    },
    answer: {
      fr: "Pour encaisser un chèque à FIADEC :\n• présentez une CNI authentique et en cours de validité (une CNI de plus de 10 ans est refusée ; à défaut, un passeport valide est accepté)\n• le guichetier appose son visa au verso (montant, nom et numéro de compte du bénéficiaire, signature) et vous fait remplir un bordereau de remise\n• le bordereau est cacheté et vous recevez le feuillet blanc ; le feuillet rose, agrafé au chèque, part à la comptabilité\n\nLa provision est vérifiée sur le compte du tireur avant paiement.",
      en: "To cash a cheque at FIADEC:\n• show a genuine, valid national ID card (an ID older than 10 years is refused; a valid passport is accepted instead)\n• the teller endorses the back of the cheque (amount, beneficiary's name and account number, signature) and has you fill in a deposit slip\n• the slip is stamped and you keep the white copy; the pink copy, stapled to the cheque, goes to accounting\n\nFunds in the drawer's account are checked before payment.",
    },
    related: ["virement_overview", "human_contact", "credit_overview"],
  },
];

export const ENTRY_BY_ID: ReadonlyMap<string, KbEntry> = new Map(
  KNOWLEDGE_BASE.map((entry) => [entry.id, entry]),
);

/** Suggestions proposées quand aucune réponse ne correspond. */
export const DEFAULT_SUGGESTION_IDS: readonly string[] = [
  "credit_overview",
  "virement_overview",
  "cheque_encaissement",
  "human_contact",
];
