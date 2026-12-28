# Sources : Girardin industriel, placement éthique ou défiscalisation ?

Consultation le 2026-12-26. Légifrance a refusé les requêtes automatisées (HTTP 403) : le texte des articles du CGI n'a pas été lu directement, les règles sont vérifiées sur leur commentaire au BOFiP. La page Girardin de l'AMF n'a pas pu être téléchargée et n'est pas citée.

Préfixe BOFiP : `https://bofip.impots.gouv.fr/bofip/`

| Affirmation | URL consultée | Date |
|---|---|---|
| Art. 199 undecies B : contribuables domiciliés en France, investissements neufs, société de portage, location d'au moins 5 ans ou durée d'utilisation | `…/1459-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-10-20240703` | 2026-12-26 |
| Rétrocession d'au moins 66 %, 56 % sous 300 000 € par exploitant, sous forme de loyer et de prix de cession réduits, rachat au terme | même page | 2026-12-26 |
| DOM : chiffre d'affaires de l'exploitant inférieur à 10 M€ | même page | 2026-12-26 |
| Secteurs exclus (conseil, éducation, santé, action sociale, banque, finance, assurance, immobilier) | `…/1434-PGP.html/identifiant=BOI-BIC-RICI-20-10-10-40-20240703` | 2026-12-26 |
| Taux en schéma locatif : 45,3 % (66 %), 44,12 % (56 %), majorations territoriales et énergies renouvelables | `…/10185-PGP.html/identifiant=BOI-BAREME-000020-20250702` | 2026-12-26 |
| Réduction au titre de l'année de mise en service ou de livraison | `…/9310-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-30-20240703` | 2026-12-26 |
| Imputation sur le seul impôt au barème, report 5 ans, perte du solde pour les non professionnels, reprise non compensable par une nouvelle réduction | `…/9313-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-40-20240703` | 2026-12-26 |
| Reprise dans les 5 ans, limitée aux 3/4 si l'exploitant cesse, écartée en cas de relocation ; cession des parts ; décès | `…/1441-PGP.html/identifiant=BOI-BIC-RICI-20-10-20-50-20240703` | 2026-12-26 |
| Agrément au-delà de 250 000 € pour un contribuable non exploitant ; secteurs sensibles dont les transports | même page | 2026-12-26 |
| Registre public des intermédiaires (art. 242 septies), RC professionnelle couvrant les risques du montage, comptes certifiés, charte, validité 3 ans | `…/13674-PGP.html/identifiant=BOI-BIC-DECLA-30-70-50-20240703` | 2026-12-26 |
| Associés de SNC tenus indéfiniment et solidairement (L.221-1 C. com.) | `…/2895-PGP.html` | 2026-12-26 |
| Plafond global 10 000 €, puis 18 000 € outre-mer | https://www.service-public.gouv.fr/particuliers/vosdroits/F31179 (affichée pour les revenus 2025) | 2026-12-26 |
| Calcul en deux temps, part retenue 34 % ou 44 %, excédent perdu | `…/7322-PGP.html/identifiant=BOI-IR-LIQ-20-20-10-30-20150618` | 2026-12-26 |
| Outre-mer : plafond spécifique de 40 000 € sur la part non rétrocédée (non cité, non limitant dans le tableau) | `…/6725-PGP.html/identifiant=BOI-IR-RICI-80-20-20-20150708` | 2026-12-26 |
| Drainage de l'épargne, rapidité du plein droit, citation IGF « structurellement inefficiente », critique jugée à relativiser | https://www.senat.fr/rap/r12-628/r12-628_mono.html (rapport de 2013) | 2026-12-26 |
| Formulaire 2042-IOM | https://www.impots.gouv.fr/sites/default/files/formulaires/2042/2025/2042_5123.pdf (vu en résultat de recherche seulement) | 2026-12-26 |
| Commission d'environ 6 %, toutes parties incluses | `src/routes/tarifs.tsx` (dépôt) | 2026-12-26 |

Calculs du cabinet : 18 000 / 34 % = 52 941 € ; 18 000 / 44 % = 40 909 € ; 8 000 / 34 % = 23 529 € ; 8 000 / 44 % = 18 182 €. Cas pédagogique : 5 600 × 66 % = 3 696 € ; 5 600 × 34 % = 1 904 € ; 5 600 × 3/4 = 4 200 €.

## À faire valider par un humain

1. Relire sur Légifrance les articles 199 undecies B, 200-0 A et 242 septies dans leur version en vigueur.
2. Loi de finances pour 2027 : en discussion à la date de rédaction d'après les débats du Sénat, issue non vérifiée. Contrôler qu'elle ne modifie ni le dispositif ni les plafonds, et que le calendrier « impôt 2027 » reste juste.
3. Commission « environ 6 % » : préciser sur quelle base (apport, investissement, réduction) et la part du cabinet. La page `/tarifs` dit « toutes parties incluses » sans base.
4. Hypothèses du cas (apport 5 000 €, gain de 12 %) : vérifier qu'elles restent plausibles au regard des offres que le cabinet voit. Le partage « 1 304 € au plus pour le montage » est une simplification.
5. Position signée « Nous ne rangeons pas le Girardin industriel dans l'épargne éthique » et « nous le déconseillons » aux profils cités : à approuver par Sébastien Petrisot.
6. Responsabilité des associés : confirmer la forme des sociétés de portage proposées par le partenaire (SNC, SAS avec agrément, autre) et les protections prévues.
7. Intérêts de retard en cas de reprise : mentionnés au conditionnel en FAQ, non vérifiés.
8. Date du 26 décembre : la mention « il reste quelques jours » vieillit dès janvier 2027, prévoir une mise à jour.
9. Hors périmètre : `dispositifs-fiscaux-demarche-ethique` présente le seuil et le plafond plus succinctement ; rien n'y a été modifié.
