// Tous les textes et tous les prix du site sont ici.
// Pas de numéro pour le moment. Pour en ajouter un : { label: '204 000-0000', href: 'tel:+12040000000' }. Les boutons d’appel reviennent seuls.
export const phone = null;
export const email = 'contact@mougatechsolutions.ca';

// Prix en dollars. wb : mise en place du Wi-Fi, ajoutée une fois. tv : déplacement, par visite.
export const rates = { rm: 25, os: 45, ps: 79, wf: 59, wb: 90, pj: 49, cs: 45, tr: 45, tv: 10 };
// Adresse de la partie privée PHP, si elle est installée un jour : '/mougatech/api.php'. Vide sur Netlify.
export const api = '';
export const order = ['rm', 'os', 'ps', 'wf', 'pj', 'cs', 'tr'];

export const other = { fr: 'en', en: 'fr' };

export const services = {
  rm: {
    fr: {
      slug: 'depannage-a-distance', name: 'Dépannage à distance', short: 'Un ordinateur lent, un courriel bloqué, une imprimante muette.', unit: 'l’heure',
      title: 'Dépannage informatique à distance à Winnipeg', desc: 'Un technicien certifié règle votre problème à distance, en français ou en anglais. 25 $ l’heure, facturé par demi-heure.',
      h1: 'Un problème d’ordinateur, réglé sans déplacement.', intro: 'Nous nous connectons à votre ordinateur avec votre accord, et vous voyez tout ce qui se passe à l’écran.',
      count: 'Combien d’heures ?', note: 'Facturé par demi-heure. Aucun frais de déplacement.',
      included: ['Diagnostic et réparation', 'Courriel, comptes et mots de passe', 'Mises à jour et nettoyage', 'Un résumé de ce qui a été fait'],
      when: 'Votre ordinateur est lent. Le courriel ne part plus. L’imprimante a disparu. Une mise à jour a changé quelque chose. La plupart de ces problèmes se règlent sans visite.',
    },
    en: {
      slug: 'remote-support', name: 'Remote support', short: 'A slow computer, stuck email, a silent printer.', unit: 'an hour',
      title: 'Remote computer support in Winnipeg', desc: 'A certified technician fixes your problem remotely, in English or French. $25 an hour, billed by the half hour.',
      h1: 'Computer trouble, fixed without a visit.', intro: 'We connect to your computer with your permission, and you see everything that happens on the screen.',
      count: 'How many hours?', note: 'Billed by the half hour. No travel fee.',
      included: ['Diagnosis and repair', 'Email, accounts and passwords', 'Updates and clean-up', 'A summary of what was done'],
      when: 'Your computer is slow. Email won’t send. The printer has vanished. An update changed something. Most of these problems can be fixed without a visit.',
    },
    related: ['os', 'cs', 'tr'],
  },
  os: {
    fr: {
      slug: 'depannage-au-bureau', name: 'Dépannage à votre bureau', short: 'Quand il faut quelqu’un sur place.', unit: 'l’heure, minimum 1 h',
      title: 'Dépannage informatique sur place à Winnipeg', desc: 'Un technicien certifié vient à votre bureau à Winnipeg. 45 $ l’heure, plus 10 $ de déplacement par visite.',
      h1: 'Un technicien à votre bureau, à Winnipeg.', intro: 'Certains problèmes demandent d’être sur place : un poste qui ne démarre plus, un câble, une imprimante partagée.',
      count: 'Combien d’heures ?', note: 'Minimum 1 heure.',
      included: ['Diagnostic sur place', 'Réparation et réglage des postes', 'Imprimantes et appareils partagés', 'Explications claires à votre équipe'],
      when: 'Un ordinateur ne démarre plus. Plusieurs postes ont le même problème. Vous préférez montrer ce qui se passe plutôt que l’expliquer au téléphone.',
    },
    en: {
      slug: 'on-site-support', name: 'Support at your office', short: 'When you need someone there.', unit: 'an hour, 1 h minimum',
      title: 'On-site computer support in Winnipeg', desc: 'A certified technician comes to your office in Winnipeg. $45 an hour, plus $10 travel per visit.',
      h1: 'A technician at your office in Winnipeg.', intro: 'Some problems need someone there: a computer that won’t start, a cable, a shared printer.',
      count: 'How many hours?', note: '1 hour minimum.',
      included: ['On-site diagnosis', 'Computer repair and setup', 'Printers and shared devices', 'Clear explanations for your team'],
      when: 'A computer won’t start. Several computers have the same problem. You would rather show what is happening than explain it over the phone.',
    },
    related: ['rm', 'ps', 'wf'],
  },
  ps: {
    fr: {
      slug: 'installation-de-postes', name: 'Installation d’un poste', short: 'Configuration, logiciels et transfert de vos fichiers.', unit: 'par poste',
      title: 'Installation d’ordinateurs de bureau à Winnipeg', desc: 'Vos nouveaux ordinateurs configurés et prêts à travailler : 79 $ par poste, plus 10 $ de déplacement par visite.',
      h1: 'Un nouvel ordinateur, prêt à travailler.', intro: 'Vous achetez l’ordinateur où vous voulez. Nous le configurons et nous y mettons vos logiciels et vos fichiers.',
      count: 'Combien de postes ?', note: 'Prix fixe par poste. Ordinateur et licences non compris.',
      included: ['Configuration et mises à jour', 'Comptes, courriel et logiciels', 'Transfert de vos fichiers', 'Imprimantes et accès au réseau'],
      when: 'Vous engagez quelqu’un. Vous remplacez de vieux ordinateurs. Vous ouvrez un bureau et tout doit fonctionner le premier jour.',
    },
    en: {
      slug: 'workstation-setup', name: 'Workstation setup', short: 'Configuration, software and moving your files.', unit: 'per computer',
      title: 'Office computer setup in Winnipeg', desc: 'New computers set up and ready to work: $79 each, plus $10 travel per visit.',
      h1: 'A new computer, ready to work.', intro: 'You buy the computer wherever you like. We set it up and move your software and files onto it.',
      count: 'How many computers?', note: 'Fixed price per computer. Computer and licences not included.',
      included: ['Setup and updates', 'Accounts, email and software', 'Moving your files', 'Printers and network access'],
      when: 'You are hiring. You are replacing old computers. You are opening an office and everything has to work on day one.',
    },
    related: ['wf', 'tr', 'os'],
  },
  wf: {
    fr: {
      slug: 'reseau-wifi', name: 'Installation du Wi-Fi', short: 'Pose et réglage, points d’accès non compris.', unit: '1er point d’accès, puis 59 $',
      title: 'Installation de Wi-Fi de bureau à Winnipeg', desc: 'Un Wi-Fi fiable dans tout votre bureau à Winnipeg : 149 $ le premier point d’accès, 59 $ par point d’accès de plus.',
      h1: 'Un Wi-Fi qui tient dans tout votre bureau.', intro: 'Installation et réglage de votre réseau, avec les points d’accès que vous avez déjà ou ceux que vous achetez.',
      count: 'Combien de points d’accès ?', note: 'Installation comprise. Points d’accès et câblage dans les murs non compris.',
      included: ['Choix de l’emplacement des points d’accès', 'Pose, branchement et réglage', 'Un réseau séparé pour vos visiteurs', 'Test du signal dans chaque pièce'],
      when: 'Les appels vidéo coupent. Une salle n’a pas de signal. Vous déménagez. Vos visiteurs utilisent le même réseau que votre caisse ou vos dossiers.',
    },
    en: {
      slug: 'office-wifi', name: 'Wi-Fi installation', short: 'Mounting and setup, access points not included.', unit: 'first access point, then $59',
      title: 'Office Wi-Fi installation in Winnipeg', desc: 'Reliable Wi-Fi across your Winnipeg office: $149 for the first access point, $59 for each one after.',
      h1: 'Wi-Fi that reaches your whole office.', intro: 'We install and set up your network, with the access points you already have or the ones you buy.',
      count: 'How many access points?', note: 'Installation included. Access points and in-wall cabling not included.',
      included: ['Choosing where the access points go', 'Mounting, connection and setup', 'A separate network for visitors', 'A signal test in every room'],
      when: 'Video calls drop. One room has no signal. You are moving. Your visitors use the same network as your cash register or your files.',
    },
    related: ['ps', 'cs', 'rm'],
  },
  pj: {
    fr: {
      slug: 'serveurs-infonuagique', name: 'Serveur, réseau ou infonuagique', short: 'Mise en place, migration et sauvegardes.', unit: 'l’heure',
      title: 'Serveurs et migration infonuagique à Winnipeg', desc: 'Serveurs, réseau et migration vers Azure, AWS ou Google Cloud pour les entreprises de Winnipeg. 49 $ l’heure, avec une soumission écrite.',
      h1: 'Vos serveurs et vos données, bien en place.', intro: 'Mise en place de serveurs et migrations vers Azure, AWS ou Google Cloud sans interruption.',
      count: 'Combien d’heures ?', note: 'Chaque projet commence par une soumission écrite.',
      included: ['Un plan écrit avant de commencer', 'Serveurs, comptes et partages', 'Migration de vos données', 'Sauvegardes mises en place et testées'],
      when: 'Votre serveur est vieux. Vos fichiers sont sur un seul ordinateur. Vous voulez travailler de partout. Vous ne savez pas si vos sauvegardes fonctionnent.',
    },
    en: {
      slug: 'servers-cloud', name: 'Server, network or cloud', short: 'Setup, migration and backups.', unit: 'an hour',
      title: 'Servers and cloud migration in Winnipeg', desc: 'Servers, networks and moves to Azure, AWS or Google Cloud for Winnipeg businesses. $49 an hour, with a written quote.',
      h1: 'Your servers and data, set up right.', intro: 'Server setup and seamless moves to Azure, AWS or Google Cloud.',
      count: 'How many hours?', note: 'Every project starts with a written quote.',
      included: ['A written plan before we start', 'Servers, accounts and shared folders', 'Moving your data', 'Backups set up and tested'],
      when: 'Your server is old. Your files sit on one computer. You want to work from anywhere. You don’t know whether your backups work.',
    },
    related: ['cs', 'wf', 'rm'],
  },
  cs: {
    fr: {
      slug: 'conseil-securite', name: 'Conseil et sécurité', short: 'Faire le point avant d’acheter ou de changer.', unit: 'l’heure',
      title: 'Conseil et sécurité informatique à Winnipeg', desc: 'Un avis indépendant sur votre informatique et votre sécurité, à Winnipeg. 45 $ l’heure, sans matériel à vous vendre.',
      h1: 'Un avis clair, sans rien à vous vendre.', intro: 'Nous ne vendons pas de matériel. Nos conseils portent seulement sur ce qui vous est utile.',
      count: 'Combien d’heures ?', note: 'À distance ou à votre bureau.',
      included: ['Vérification des comptes et des mots de passe', 'Vérification des sauvegardes', 'Liste des risques, par ordre d’urgence', 'Conseils avant un achat'],
      when: 'Un employé est parti et ses accès existent encore. Vous avez reçu un courriel suspect. Vous devez acheter et vous ne savez pas quoi choisir.',
    },
    en: {
      slug: 'consulting-security', name: 'Consulting and security', short: 'Take stock before you buy or change.', unit: 'an hour',
      title: 'IT consulting and security in Winnipeg', desc: 'Independent advice on your technology and security in Winnipeg. $45 an hour, with no hardware to sell you.',
      h1: 'Clear advice, with nothing to sell you.', intro: 'We don’t sell hardware. Our advice is only about what is useful to you.',
      count: 'How many hours?', note: 'Remotely or at your office.',
      included: ['A check of accounts and passwords', 'A check of your backups', 'A list of risks, most urgent first', 'Advice before you buy'],
      when: 'An employee left and still has access. You received a suspicious email. You need to buy something and don’t know what to choose.',
    },
    related: ['pj', 'rm', 'tr'],
  },
  tr: {
    fr: {
      slug: 'formation', name: 'Formation de votre équipe', short: 'En français ou en anglais, sur vos propres outils.', unit: 'l’heure',
      title: 'Formation informatique pour les équipes à Winnipeg', desc: 'Formation de votre équipe en français ou en anglais, sur vos propres outils. 45 $ l’heure pour tout le groupe.',
      h1: 'Votre équipe à l’aise avec ses outils.', intro: 'Une formation en français ou en anglais, sur les logiciels que vous utilisez vraiment, Moodle compris.',
      count: 'Combien d’heures ?', note: 'Prix pour le groupe, pas par personne.',
      included: ['Un programme adapté à votre équipe', 'Des exercices sur vos propres outils', 'Les bons réflexes de sécurité', 'Un aide-mémoire à garder'],
      when: 'Vous changez de logiciel. Les mêmes questions reviennent. De nouveaux employés arrivent. Vous gérez des cours en ligne avec Moodle.',
    },
    en: {
      slug: 'training', name: 'Team training', short: 'In English or French, on your own tools.', unit: 'an hour',
      title: 'Computer training for teams in Winnipeg', desc: 'Training for your team in English or French, on your own tools. $45 an hour for the whole group.',
      h1: 'A team at ease with its tools.', intro: 'Training in English or French on the software you really use, Moodle included.',
      count: 'How many hours?', note: 'Price for the group, not per person.',
      included: ['A program suited to your team', 'Exercises on your own tools', 'Good security habits', 'A cheat sheet to keep'],
      when: 'You are changing software. The same questions keep coming back. New employees are starting. You run online courses with Moodle.',
    },
    related: ['cs', 'ps', 'rm'],
  },
};

export const ui = {
  fr: {
    title: 'MougaTech Solutions, soutien informatique à Winnipeg', desc: 'Installation, dépannage et sécurité informatique pour les entreprises de Winnipeg, en français et en anglais. Soumission écrite avant le travail.',
    navAbout: 'À propos',
    about: { slug: 'qui-sommes-nous', title: 'Qui sommes-nous', desc: 'MougaTech Solutions est une jeune entreprise de Winnipeg : un technicien certifié, bilingue, des prix affichés et un seul interlocuteur.',
      h1: 'Qui sommes-nous', lead: 'Une jeune entreprise de Winnipeg, menée par un technicien certifié. Vous écrivez, c’est lui qui répond et c’est lui qui fait le travail.',
      storyTitle: 'Pourquoi MougaTech', story: ['Une petite entreprise a les mêmes problèmes informatiques qu’une grande, mais pas de service informatique pour les régler. Souvent, elle ne sait ni à qui s’adresser, ni combien ça va coûter.', 'Notre fondateur a installé des postes de travail et des serveurs, soutenu des utilisateurs au quotidien et rédigé des guides pour eux. Il a créé MougaTech pour offrir ce soutien aux entreprises de Winnipeg, en français et en anglais, avec des prix visibles dès le départ.'],
      promTitle: 'Nos cinq engagements', prom: [['Le prix avant le travail', 'Vous recevez une soumission écrite. Rien ne commence sans votre accord.'], ['Une réponse en 2 heures ouvrables', 'Du lundi au vendredi, de 8 h à 18 h.'], ['Des mots simples', 'Nous expliquons le problème sans jargon, en français ou en anglais.'], ['Vos accès restent à vous', 'Vos mots de passe et la configuration de votre réseau vous sont remis par écrit.'], ['Des conseils sans vente cachée', 'Nous ne vendons pas de matériel. Nous n’avons rien à gagner sur ce que vous achetez.']],
      notTitle: 'Ce que nous ne faisons pas', not: ['Pas de service 24/7. Le soir et la fin de semaine, votre message est lu le jour ouvrable suivant.', 'Pas de vente d’ordinateurs ni de licences.', 'Pas de contrat obligatoire pour un dépannage.'],
      certTitle: 'Certificats', certs: ['Google IT Support', 'Administration Moodle', 'Administration système et réseau (LinkedIn)'],
      cta: 'Parler de votre besoin', teaser: 'Vous parlez directement à la personne qui fait le travail.', teaserText: 'MougaTech est une jeune entreprise de Winnipeg dirigée par un technicien certifié. Aucune file d’attente, aucun transfert : une seule personne qui connaît votre parc informatique.', teaserLink: 'Découvrir MougaTech' },
    // Réparation d’appareils : pas de prix fixe, une soumission écrite après le diagnostic.
    repair: { slug: 'reparation', nav: 'Réparation', title: 'Réparation d’ordinateurs, de portables, de tablettes et de téléphones à Winnipeg', desc: 'Réparation d’ordinateurs, de portables, de tablettes et de téléphones à Winnipeg, en français et en anglais. Soumission écrite avant toute réparation.',
      h1: 'Réparation d’ordinateurs, de portables, de tablettes et de téléphones.', intro: 'Dites-nous quel appareil ne va pas et ce qui se passe. Vous connaissez le prix avant que la réparation commence.', cta: 'Décrire mon appareil',
      home: 'Un appareil à réparer ?', homeText: 'Ordinateurs, portables, tablettes et téléphones. Vous recevez une soumission écrite avant toute réparation.', link: 'Voir la réparation',
      listTitle: 'Ce que nous réparons', list: [
        ['Ordinateurs', ['Ne démarre plus', 'S’éteint ou redémarre seul', 'Lenteur, virus, Windows bloqué', 'Pièce défectueuse']],
        ['Portables', ['Écran cassé ou noir', 'Batterie qui ne tient plus', 'Clavier ou prise de charge', 'Surchauffe et bruit']],
        ['Tablettes', ['Vitre ou écran cassé', 'Batterie faible', 'Ne charge plus', 'Reste bloquée au démarrage']],
        ['Téléphones', ['Écran cassé', 'Batterie faible', 'Ne charge plus', 'Transfert vers un nouveau téléphone']]],
      stepsTitle: 'Comment ça se fait', steps: [['1. Décrivez l’appareil', 'La marque, le modèle et le problème. Quelques mots suffisent.'], ['2. Recevez la soumission', 'Le prix du travail et de la pièce, s’il en faut une. Rien n’est commandé sans votre accord.'], ['3. Reprenez votre appareil', 'Nous le testons avec vous avant de vous le rendre.']],
      noteTitle: 'Avant de nous le confier', note: ['Gardez une copie de vos fichiers et de vos photos si l’appareil s’allume encore.', 'Retirez la carte SIM et la carte mémoire.', 'N’écrivez jamais votre mot de passe dans un message.', 'Si la batterie est gonflée ou chaude, ne la chargez plus et dites-le-nous tout de suite.'],
      short: 'Ordinateurs, portables, tablettes et téléphones.', price: 'Sur soumission', chat: 'Oui, nous réparons les ordinateurs, les portables, les tablettes et les téléphones. Le prix est écrit dans une soumission avant toute réparation.', message: 'Réparation\nAppareil et modèle : \nProblème : ' },
    navFree: 'Diagnostic gratuit', client: 'Je suis déjà client',
    free: { slug: 'diagnostic-gratuit', title: 'Diagnostic informatique gratuit à Winnipeg', desc: 'Un diagnostic informatique gratuit de 30 minutes, à distance, pour les entreprises de Winnipeg. Vous gardez une page avec vos trois priorités.',
      h1: 'Un diagnostic informatique gratuit de 30 minutes.', intro: 'Nous regardons ensemble l’essentiel, à distance. Vous gardez une page avec vos trois priorités, même si vous n’achetez rien.', cta: 'Demander mon diagnostic gratuit',
      band: 'Vous ne savez pas par où commencer ?', bandText: 'Réservez un diagnostic à distance gratuit de 30 minutes. Vous repartez avec un plan d’action d’une page résumant vos trois priorités.',
      checkTitle: 'Ce que nous regardons', checks: ['Mots de passe et double vérification', 'Sauvegardes : existent-elles, et peut-on les relire ?', 'Mises à jour de vos ordinateurs', 'Accès encore ouverts d’anciens employés'],
      getTitle: 'Ce que vous recevez', get: 'Une page en langage simple, avec vos trois priorités et ce que chacune demande. Vous pouvez les régler vous-même, avec nous ou avec quelqu’un d’autre.', rules: 'Un diagnostic par entreprise, du lundi au vendredi. Sans contrat et sans carte de crédit. Le diagnostic ne remplace pas un audit de sécurité complet.',
      message: 'Je voudrais un diagnostic gratuit de 30 minutes.' },
    testimonialsTitle: 'Ce que disent nos clients',
    // Ajoutez ici de vrais témoignages, avec l’accord écrit du client. La section s’affiche dès le premier.
    // Exemple : { text: '…', name: 'Prénom Nom', company: 'Entreprise' }
    testimonials: [],
    chat: { open: 'Poser une question', title: 'Assistant MougaTech', note: 'Assistant automatisé. Vos messages restent dans votre navigateur.', noteAi: 'Assistant IA. Vos messages sont traités par Claude (Anthropic). Il peut se tromper : la soumission écrite fait foi. N’écrivez pas de mot de passe.', wait: 'Un instant…', close: 'Fermer l’assistant', input: 'Votre question', send: 'Envoyer',
      hello: 'Bonjour ! Je peux vous donner un prix, expliquer un service ou vous mettre en contact avec nous.', add: 'Ajouter à ma soumission', see: 'Voir le service', added: 'C’est ajouté. Votre estimation est de', request: 'Envoyer ma demande', more: 'Autre question', callUs: 'Appeler', writeUs: 'Écrire un message', pass: 'Transmettre ma question',
      start: [['prices', 'Tarifs'], ['broken', 'Mon ordinateur a un problème'], ['free', 'Diagnostic gratuit'], ['contact', 'Nous joindre']],
      pick: 'Quel service vous intéresse ?', broken: 'Le plus rapide est le dépannage à distance. Si l’ordinateur ne démarre plus, il faut une visite.',
      travel: 'Le déplacement coûte 10 $ par visite à Winnipeg. Ailleurs au Manitoba, le prix est écrit dans votre soumission. À distance, il n’y en a pas.',
      hours: 'Nous travaillons du lundi au vendredi, de 8 h à 18 h, et nous répondons en 2 heures ouvrables. Nous n’offrons pas de service 24/7.',
      contact: 'Laissez-nous un message ou écrivez à contact@mougatechsolutions.ca. Nous répondons en 2 heures ouvrables, du lundi au vendredi.',
      hardware: 'Nous ne vendons pas de matériel. Nous installons et configurons celui que vous avez déjà ou que vous achetez ailleurs.',
      tax: 'Aucune TPS n’est ajoutée pour le moment. Le prix final est écrit dans votre soumission.', area: 'Nous servons Winnipeg et le reste du Manitoba. Le dépannage à distance est aussi possible.',
      language: 'Oui, nous travaillons en français et en anglais : échanges, soumissions et factures.', who: 'Le travail est fait par un technicien certifié : Google IT Support, administration Moodle, et administration système et réseau (LinkedIn).',
      free: 'Le diagnostic dure 30 minutes, à distance, et il est gratuit. Vous gardez une page avec vos trois priorités.', hacked: 'Débranchez l’ordinateur du réseau et du Wi-Fi, ne payez rien et n’effacez rien. Écrivez-nous depuis un autre appareil. Si c’est en dehors de nos heures et que de l’argent est en jeu, appelez aussi votre banque.',
      thanks: 'Avec plaisir !', unknown: 'Je n’ai pas la réponse à cette question. Je peux la transmettre à une personne, qui vous répondra en 2 heures ouvrables.' },
    // Textes à faire relire avant le lancement officiel.
    legal: {
      privacy: { slug: 'confidentialite', title: 'Confidentialité', desc: 'Ce que le site de MougaTech Solutions fait de vos renseignements : ce que nous recevons, pourquoi, et comment les faire corriger ou supprimer.', date: 'Mise à jour : 31 décembre 2026', parts: [
        ['Ce que nous recevons', 'Quand vous nous écrivez : votre nom, votre courriel, votre téléphone si vous le donnez, votre message et l’estimation que vous avez faite. Nous ne demandons jamais de mot de passe ni de numéro de carte sur ce site.'],
        ['À quoi ça sert', 'À répondre à votre demande et à préparer votre soumission. Nous ne vendons pas vos renseignements et nous ne vous ajoutons pas à une liste d’envoi.'],
        ['Ce qui reste dans votre navigateur', 'Votre estimation est gardée dans votre onglet pour vous suivre d’une page à l’autre. Elle s’efface quand vous le fermez. Le site n’utilise ni publicité ni outil de suivi.'],
        ['L’assistant', 'Les réponses préparées restent dans votre navigateur. Quand la fenêtre indique « Assistant IA », vos messages sont traités par Claude, un service d’Anthropic, dont les serveurs peuvent être hors du Canada.'],
        ['L’hébergement', 'Le site est hébergé par Netlify, qui reçoit votre formulaire pour nous le transmettre, et des données techniques comme votre adresse IP pour afficher les pages et protéger le service.'],
        ['Vos choix', 'Écrivez-nous pour savoir ce que nous avons sur vous, le faire corriger ou le faire supprimer.']] },
      terms: { slug: 'conditions', title: 'Conditions', desc: 'Les règles simples du site de MougaTech Solutions : prix affichés, soumission, déplacement et matériel.', date: 'Mise à jour : 31 décembre 2026', parts: [
        ['Les prix affichés', 'Ce sont des estimations en dollars canadiens. Votre soumission écrite donne le prix final. Aucune TPS n’est ajoutée pour le moment.'],
        ['La soumission', 'Le travail commence seulement après votre accord. Si le besoin change en cours de route, nous vous donnons le nouveau prix avant de continuer.'],
        ['Le déplacement', '10 $ par visite à Winnipeg. Ailleurs au Manitoba, le prix est écrit dans votre soumission.'],
        ['Le matériel et les licences', 'Nous n’en vendons pas. Vous les achetez où vous voulez, et leur garantie dépend du vendeur ou du fabricant.'],
        ['Les réponses', 'Nous répondons en 2 heures ouvrables, du lundi au vendredi, de 8 h à 18 h. Nous n’offrons pas de service d’urgence 24/7.'],
        ['L’assistant et les conseils du site', 'Ils donnent une information générale. Seule votre soumission écrite nous engage.']] },
    },
    strong: [['Français et anglais', 'Du premier message à la facture'], ['Winnipeg et à distance', 'Sur place à Winnipeg; sur soumission ailleurs au Manitoba'], ['Soumission écrite d’abord', 'Rien ne commence sans votre accord']],
    form: { service: 'Service', choose: 'Choisir un service', other: 'Autre ou je ne sais pas', where: 'Où faut-il intervenir ?', places: ['Je ne sais pas', 'À mon bureau', 'À distance'], size: 'Nombre d’ordinateurs', sizes: ['Choisir', '1', '2 à 5', '6 à 15', '16 et plus'] },
    zone: 'Winnipeg et ailleurs au Manitoba, et à distance',
    pages: { services: { title: 'Services et tarifs', desc: 'Dépannage, postes, Wi-Fi, serveurs, sécurité et formation à Winnipeg. Tarifs clairs, confirmés dans une soumission écrite.' },
      steps: { slug: 'comment-ca-fonctionne', title: 'Comment ça fonctionne', desc: 'De votre premier message au travail terminé : trois étapes, une soumission écrite et les réponses aux questions fréquentes.', lead: 'Trois étapes, et vous connaissez le prix avant le début du travail.' },
      contact: { title: 'Nous joindre', desc: 'Demandez une soumission ou posez une question à MougaTech Solutions, à Winnipeg. Réponse en 2 heures ouvrables.', lead: 'Quelques mots suffisent. Vous recevez une réponse en 2 heures ouvrables.', edit: 'Modifier mon estimation', estTitle: 'Votre estimation' }, tagline: 'Soutien informatique simple et fiable à Winnipeg, en français et en anglais.', seeAll: 'Voir tous les services et tarifs' },
    skip: 'Aller au contenu', menu: 'Menu', navServices: 'Services et tarifs', navSteps: 'Comment ça fonctionne', navContact: 'Contact', langName: 'English', langShort: 'EN', home: 'MougaTech Solutions — Accueil',
    h1: 'Une seule personne dédiée à tous vos besoins informatiques.', sub: 'Installation, réparation et sécurité pour les entreprises de Winnipeg — sur place ou à distance, en français et en anglais.',
    ctaPrice: 'Estimer mon coût', ctaCall: 'Appeler le', call: 'Appeler', write: 'Nous joindre', myPrice: 'Estimer mon coût', reply: 'Réponse en moins de 2 heures ouvrables, du lundi au vendredi, de 8 h à 18 h.',
    needsTitle: 'En quoi pouvons-nous vous aider ?',
    needs: [['rm', 'Un ordinateur en panne ou lent', '25 $/h, à distance'], ['wf', 'Wi-Fi lent ou instable', '149 $, incluant l’installation d’un point d’accès'], ['ps', 'Installation d’un nouvel ordinateur', '79 $/ordinateur'], ['cs', 'Protection de vos données', '45 $/h en conseil et sécurité informatique']],
    pricesSub: 'Choisissez un service pour en savoir plus. Les tarifs sont des points de départ : votre soumission écrite confirme le prix.', less: 'Retirer', more: 'Ajouter', addTo: 'Ajouter à l’estimation', from: 'Tarif de départ',
    estTitle: 'Votre estimation', empty: 'Pas certain de ce qu’il vous faut ?', emptyText: 'Décrivez votre situation en quelques mots. Nous vous dirons quel service convient, et combien il coûte.', total: 'Total', ask: 'Demander une soumission', final: 'Le prix final est confirmé dans une soumission écrite, après une courte discussion.', travel: 'Déplacement à Winnipeg',
    steps: [['1. Vous expliquez le besoin', 'Par courriel, par le formulaire ou avec l’estimation. Vous avez une réponse en 2 heures ouvrables.'], ['2. Vous recevez une soumission écrite', 'Le travail prévu et le prix, en français ou en anglais. Rien ne commence sans votre accord.'], ['3. Le travail est fait', 'À votre bureau ou à distance, par un technicien certifié. La facture suit la soumission.']],
    quoteTitle: 'Vous savez ce que vous payez avant de commencer.', quoteName: 'Exemple de soumission', quoteLines: [['Installation du Wi-Fi, 2 points d’accès', 208], ['Installation d’un poste', 79], ['Déplacement à Winnipeg', 10]],
    certs: 'Le travail est fait par un technicien certifié : Google IT Support, administration Moodle, et administration système et réseau (LinkedIn).',
    faqTitle: 'Questions fréquentes',
    faq: [['Le prix affiché est-il final ?', 'C’est une estimation. Le prix final est écrit dans votre soumission, avant le début du travail. Aucune TPS n’est ajoutée pour le moment.'], ['Facturez-vous le déplacement ?', 'Oui, 10 $ par visite à Winnipeg. Ailleurs au Manitoba, le prix est écrit dans votre soumission. Le dépannage à distance n’a pas de frais de déplacement.'], ['Vendez-vous du matériel ?', 'Non, nous offrons seulement des services. Nous installons et configurons le matériel que vous avez déjà ou que vous achetez ailleurs. Pour une réparation, la pièce nécessaire est écrite dans votre soumission.'], ['Travaillez-vous en anglais ?', 'Oui. Les échanges, les soumissions et les factures se font en français ou en anglais.']],
    contactTitle: 'Parlons de votre besoin', hours: 'Du lundi au vendredi, 8 h à 18 h', place: 'Winnipeg, Manitoba',
    name: 'Nom', mail: 'Courriel', tel: 'Téléphone (facultatif)', need: 'Votre besoin', joined: 'Estimation jointe à la demande :', send: 'Envoyer ma demande', privacy: 'Vos coordonnées servent seulement à répondre à cette demande.',
    slogan: 'Propulsez vos idées', incTitle: 'Ce qui est compris', whenTitle: 'Quand faire appel à nous', doubt: 'Un doute ? Décrivez votre situation, nous vous répondons en 2 heures ouvrables.', relTitle: 'Souvent demandé avec ce service', trip: 'Ajoutez 10 $ de déplacement par visite.', allServices: 'Tous les services et tarifs',
    notFound: 'Cette page n’existe pas.', back: 'Retour à l’accueil',
    js: { lang: 'fr', travel: 'Déplacement à Winnipeg', sending: 'Envoi en cours…', ok: 'Merci ! Votre demande est reçue. Nous vous écrirons à l’adresse indiquée.', fields: 'Entrez votre nom et un courriel valide.', empty: 'Choisissez un service ou décrivez votre besoin.', busy: 'Trop de demandes pour le moment. Écrivez-nous par courriel.', mail: 'Il reste une étape : envoyez votre demande avec votre application de courriel.', open: 'Ouvrir mon courriel', or: 'ou écrivez à', subject: 'Demande de soumission', total: 'Total' },
  },
  en: {
    title: 'MougaTech Solutions, IT support in Winnipeg', desc: 'Setup, repair and security for Winnipeg businesses, in English and French. A written quote before any work.',
    navAbout: 'About Us',
    about: { slug: 'about', title: 'About us', desc: 'MougaTech Solutions is a young Winnipeg business: one certified, bilingual technician, posted prices and a single point of contact.',
      h1: 'About us', lead: 'A young Winnipeg business led by a certified technician. When you write, he answers, and he does the work.',
      storyTitle: 'Why MougaTech', story: ['A small business has the same computer problems as a large one, but no IT department to fix them. Often it doesn’t know who to ask or what it will cost.', 'Our founder has set up workstations and servers, supported users day to day and written guides for them. He started MougaTech to bring that support to Winnipeg businesses, in English and French, with prices you can see up front.'],
      promTitle: 'Our five commitments', prom: [['The price before the work', 'You get a written quote. Nothing starts until you agree.'], ['A reply within 2 business hours', 'Monday to Friday, 8 a.m. to 6 p.m.'], ['Plain words', 'We explain the problem without jargon, in English or French.'], ['Your access stays yours', 'You get your passwords and network setup in writing.'], ['Advice with nothing to sell', 'We don’t sell hardware. We gain nothing from what you buy.']],
      notTitle: 'What we don’t do', not: ['No 24/7 service. Evening and weekend messages are read the next business day.', 'No sales of computers or licences.', 'No contract required for a repair.'],
      certTitle: 'Certificates', certs: ['Google IT Support', 'Moodle administration', 'System and network administration (LinkedIn)'],
      cta: 'Tell us what you need', teaser: 'You talk to the person who does the work.', teaserText: 'MougaTech is a young Winnipeg business led by a certified technician. No queues, no transfers—just one dedicated tech who knows your setup.', teaserLink: 'Meet MougaTech' },
    repair: { slug: 'repair', nav: 'Repair', title: 'Computer, laptop, tablet and phone repair in Winnipeg', desc: 'Computer, laptop, tablet and phone repair in Winnipeg, in English and French. A written quote before any repair.',
      h1: 'Computer, laptop, tablet and phone repair.', intro: 'Tell us which device is giving you trouble and what it does. You know the price before the repair starts.', cta: 'Describe my device',
      home: 'Have a device to repair?', homeText: 'Computers, laptops, tablets and phones. You get a written quote before any repair.', link: 'See device repair',
      listTitle: 'What we repair', list: [
        ['Computers', ['Won’t start', 'Shuts down or restarts by itself', 'Slow, infected or stuck in Windows', 'Faulty part']],
        ['Laptops', ['Broken or black screen', 'Battery that no longer lasts', 'Keyboard or charging port', 'Overheating and noise']],
        ['Tablets', ['Cracked glass or screen', 'Weak battery', 'Won’t charge', 'Stuck on startup']],
        ['Phones', ['Broken screen', 'Weak battery', 'Won’t charge', 'Moving to a new phone']]],
      stepsTitle: 'How it goes', steps: [['1. Describe the device', 'The brand, the model and the problem. A few words are enough.'], ['2. Get the quote', 'The price of the work, and of the part if one is needed. Nothing is ordered until you approve.'], ['3. Take your device back', 'We test it with you before we return it.']],
      noteTitle: 'Before you hand it over', note: ['Keep a copy of your files and photos if the device still turns on.', 'Take out the SIM card and memory card.', 'Never write your password in a message.', 'If the battery is swollen or hot, stop charging it and tell us right away.'],
      short: 'Computers, laptops, tablets and phones.', price: 'By quote', chat: 'Yes, we repair computers, laptops, tablets and phones. The price is written in a quote before any repair.', message: 'Repair\nDevice and model: \nProblem: ' },
    navFree: 'Free Checkup', client: 'I’m already a client',
    free: { slug: 'free-checkup', title: 'Free IT checkup in Winnipeg', desc: 'A free 30-minute remote IT checkup for Winnipeg businesses. You keep a one-page summary with your three priorities.',
      h1: 'A free 30-minute IT checkup.', intro: 'We go over the essentials together, remotely. You keep one page with your three priorities, even if you buy nothing.', cta: 'Book my free checkup',
      band: 'Not sure where to start?', bandText: 'Book a free 30-minute remote checkup. You get a 1-page action plan with your top three priorities.',
      checkTitle: 'What we look at', checks: ['Passwords and two-step verification', 'Backups: do they exist, and can they be restored?', 'Updates on your computers', 'Access that former employees still have'],
      getTitle: 'What you get', get: 'One page in plain language, with your three priorities and what each one takes. You can handle them yourself, with us or with someone else.', rules: 'One checkup per business, Monday to Friday. No contract and no credit card. The checkup does not replace a full security audit.',
      message: 'I would like a free 30-minute checkup.' },
    testimonialsTitle: 'What our clients say',
    testimonials: [],
    chat: { open: 'Ask a question', title: 'MougaTech Assistant', note: 'Automated assistant. Your messages stay in your browser.', noteAi: 'AI assistant. Your messages are processed by Claude (Anthropic). It can be wrong: the written quote is what counts. Don’t share passwords.', wait: 'One moment…', close: 'Close the assistant', input: 'Your question', send: 'Send',
      hello: 'Hello! I can give you a price, explain a service or put you in touch with us.', add: 'Add to my quote', see: 'See the service', added: 'Added. Your estimate is', request: 'Send my request', more: 'Another question', callUs: 'Call', writeUs: 'Write a message', pass: 'Pass on my question',
      start: [['prices', 'Pricing'], ['broken', 'My computer has a problem'], ['free', 'Free checkup'], ['contact', 'Contact Us']],
      pick: 'Which service are you interested in?', broken: 'Remote support is the fastest. If the computer won’t start, it needs a visit.',
      travel: 'Travel is $10 per visit in Winnipeg. Elsewhere in Manitoba, the price is written in your quote. Remote work has no travel fee.',
      hours: 'We work Monday to Friday, 8 a.m. to 6 p.m., and reply within 2 business hours. We don’t offer 24/7 service.',
      contact: 'Leave us a message or write to contact@mougatechsolutions.ca. We reply within 2 business hours, Monday to Friday.',
      hardware: 'We don’t sell hardware. We install and set up what you already have or buy elsewhere.',
      tax: 'No GST is added for now. The final price is written in your quote.', area: 'We serve Winnipeg and the rest of Manitoba. Remote support is also available.',
      language: 'Yes, we work in English and French: messages, quotes and invoices.', who: 'The work is done by a certified technician: Google IT Support, Moodle administration, and system and network administration (LinkedIn).',
      free: 'The checkup takes 30 minutes, remotely, and it’s free. You keep one page with your three priorities.', hacked: 'Disconnect the computer from the network and Wi-Fi, pay nothing and delete nothing. Write to us from another device. If it’s outside our hours and money is at stake, call your bank too.',
      thanks: 'You’re welcome!', unknown: 'I don’t have the answer to that. I can pass it on to a person, who will reply within 2 business hours.' },
    // Texts to review before the official launch.
    legal: {
      privacy: { slug: 'privacy', title: 'Privacy', desc: 'What the MougaTech Solutions website does with your information: what we receive, why, and how to have it corrected or deleted.', date: 'Updated: December 31, 2026', parts: [
        ['What we receive', 'When you write to us: your name, your email, your phone number if you give it, your message and the estimate you made. We never ask for a password or card number on this site.'],
        ['What it is for', 'To answer your request and prepare your quote. We don’t sell your information and we don’t add you to a mailing list.'],
        ['What stays in your browser', 'Your estimate is kept in your tab so it follows you from page to page. It is erased when you close the tab. The site uses no advertising and no tracking tool.'],
        ['The assistant', 'Prepared answers stay in your browser. When the window says “AI assistant”, your messages are processed by Claude, a service from Anthropic, whose servers may be outside Canada.'],
        ['Hosting', 'The site is hosted by Netlify, which receives your form to pass it on to us, and technical data such as your IP address to display pages and protect the service.'],
        ['Your choices', 'Write to us to find out what we have about you, or to have it corrected or deleted.']] },
      terms: { slug: 'terms', title: 'Terms', desc: 'The simple rules of the MougaTech Solutions website: posted prices, quotes, travel and hardware.', date: 'Updated: December 31, 2026', parts: [
        ['Posted prices', 'They are estimates in Canadian dollars. Your written quote gives the final price. No GST is added for now.'],
        ['The quote', 'Work starts only after you agree. If the need changes along the way, we give you the new price before we continue.'],
        ['Travel', '$10 per visit in Winnipeg. Elsewhere in Manitoba, the price is written in your quote.'],
        ['Hardware and licences', 'We don’t sell any. You buy them where you like, and their warranty depends on the seller or manufacturer.'],
        ['Replies', 'We reply within 2 business hours, Monday to Friday, 8 a.m. to 6 p.m. We don’t offer 24/7 emergency service.'],
        ['The assistant and advice on this site', 'They give general information. Only your written quote commits us.']] },
    },
    strong: [['English and French', 'From first message to final invoice'], ['Winnipeg and remote', 'On site in Winnipeg; by quote elsewhere in Manitoba'], ['Written quote first', 'Nothing starts until you approve']],
    form: { service: 'Service', choose: 'Choose a service', other: 'Other or not sure', where: 'Where is help needed?', places: ['Not sure', 'At my office', 'Remotely'], size: 'Number of computers', sizes: ['Choose', '1', '2 to 5', '6 to 15', '16 or more'] },
    zone: 'Winnipeg, Manitoba (remote across the province)',
    pages: { services: { title: 'Services & Pricing', desc: 'Repair, workstations, Wi-Fi, servers, security and training in Winnipeg. Clear rates, confirmed in a written quote.' },
      steps: { slug: 'how-it-works', title: 'How It Works', desc: 'From your first message to finished work: three steps, a written quote and answers to common questions.', lead: 'Three steps, and you know the price before the work starts.' },
      contact: { title: 'Contact Us', desc: 'Ask MougaTech Solutions in Winnipeg for a quote or send a question. Reply within 2 business hours.', lead: 'A few words are enough. You get a reply within 2 business hours.', edit: 'Change my estimate', estTitle: 'Your estimate' }, tagline: 'Straightforward IT support in Winnipeg, in English and French.', seeAll: 'See all services & pricing' },
    skip: 'Skip to content', menu: 'Menu', navServices: 'Services & Pricing', navSteps: 'How It Works', navContact: 'Contact', langName: 'Français', langShort: 'FR', home: 'MougaTech Solutions — Home',
    h1: 'One dedicated person for all your IT needs.', sub: 'Setup, repair, and security for Winnipeg businesses—on site or remotely, in English and French.',
    ctaPrice: 'Get an Estimate', ctaCall: 'Call', call: 'Call', write: 'Contact Us', myPrice: 'Get an Estimate', reply: 'Reply within 2 business hours, Monday to Friday, 8 a.m. to 6 p.m.',
    needsTitle: 'What do you need help with?',
    needs: [['rm', 'Computer trouble or slowdowns', '$25/hr, remote support'], ['wf', 'Slow or dropping Wi-Fi', '$149, including installation of 1 access point'], ['ps', 'Setting up a new computer', '$79/computer'], ['cs', 'Protecting your data', '$45/hr for security & IT consulting']],
    pricesSub: 'Choose a service to learn more. Rates are starting points: your written quote confirms the price.', less: 'Remove', more: 'Add', addTo: 'Add to estimate', from: 'Starting rate',
    estTitle: 'Your estimate', empty: 'Not sure what you need?', emptyText: 'Describe your situation in a few words. We’ll tell you which service fits and what it costs.', total: 'Total', ask: 'Request a quote', final: 'The final price is confirmed in a written quote, after a short conversation.', travel: 'Travel in Winnipeg',
    steps: [['1. You explain what you need', 'By email, with the form or with the estimate. You get a reply within 2 business hours.'], ['2. You get a written quote', 'The planned work and the price, in English or French. Nothing starts until you agree.'], ['3. The work gets done', 'At your office or remotely, by a certified technician. The invoice matches the quote.']],
    quoteTitle: 'You know what you’ll pay before we start.', quoteName: 'Quote, example', quoteLines: [['Wi-Fi installation, 2 access points', 208], ['Workstation setup', 79], ['Travel in Winnipeg', 10]],
    certs: 'The work is done by a certified technician: Google IT Support, Moodle administration, and system and network administration (LinkedIn).',
    faqTitle: 'Common questions',
    faq: [['Is the posted price final?', 'It is an estimate. The final price is written in your quote before any work starts. No GST is added for now.'], ['Do you charge for travel?', 'Yes, $10 per visit in Winnipeg. Elsewhere in Manitoba, the price is written in your quote. Remote support has no travel fee.'], ['Do you sell hardware?', 'No, we offer services only. We install and set up the hardware you already have or buy elsewhere. For a repair, any part needed is written in your quote.'], ['Do you work in French?', 'Yes. Conversations, quotes and invoices are available in English or French.']],
    contactTitle: 'Tell us what you need', hours: 'Monday to Friday, 8 a.m. to 6 p.m.', place: 'Winnipeg, Manitoba',
    name: 'Name', mail: 'Email', tel: 'Phone (optional)', need: 'What you need', joined: 'Estimate attached to your request:', send: 'Send my request', privacy: 'We use your details only to answer this request.',
    slogan: 'Empower your ideas', incTitle: 'What’s included', whenTitle: 'When to get in touch', doubt: 'Not sure? Describe your situation and we’ll reply within 2 business hours.', relTitle: 'Often requested with this service', trip: 'Add $10 travel per visit.', allServices: 'All services & pricing',
    notFound: 'This page does not exist.', back: 'Back to the home page',
    js: { lang: 'en', travel: 'Travel in Winnipeg', sending: 'Sending…', ok: 'Thank you! We have your request and will write to the address you gave.', fields: 'Enter your name and a valid email.', empty: 'Choose a service or describe what you need.', busy: 'Too many requests right now. Please email us.', mail: 'One step left: send your request with your email app.', open: 'Open my email', or: 'or write to', subject: 'Quote request', total: 'Total' },
  },
};

export const money = (n, lang) => {
  const s = (n % 1 ? n.toFixed(2) : String(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u00a0');
  return lang === 'en' ? '$' + s : s.replace('.', ',') + '\u00a0$';
};
export const first = (k) => rates[k] + (k === 'wf' ? rates.wb : 0);
export const url = (k, lang) => `/${lang}/services/${services[k][lang].slug}/`;
export const freeUrl = (lang) => `/${lang}/${ui[lang].free.slug}/`;
export const aboutUrl = (lang) => `/${lang}/${ui[lang].about.slug}/`;
export const servicesUrl = (lang) => `/${lang}/services/`;
export const stepsUrl = (lang) => `/${lang}/${ui[lang].pages.steps.slug}/`;
export const contactUrl = (lang) => `/${lang}/contact/`;
export const legalUrl = (k, lang) => `/${lang}/${ui[lang].legal[k].slug}/`;
export const repairUrl = (lang) => `/${lang}/${ui[lang].repair.slug}/`;
