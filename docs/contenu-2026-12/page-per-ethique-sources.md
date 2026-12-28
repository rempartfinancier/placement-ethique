# Page `/per-ethique` : sources et points à valider

Toutes les consultations datent du 26 décembre 2026. Hôtes lus : service-public.gouv.fr.
Légifrance et economie.gouv.fr ont répondu 403, amf-france.org 503 : rien n'a pu y être relu
(voir « Non vérifié en session »).

## Affirmations vérifiées

| Affirmation de la page | URL consultée | Date de la source |
|---|---|---|
| PER disponible depuis le 1er octobre 2019 ; sortie en capital, en rente ou les deux ; PER compte-titres ou PER d'assurance ; bénéficiaires désignés sur le PER d'assurance | https://www.service-public.gouv.fr/particuliers/vosdroits/F34982 | vérifiée le 12/10/2026 |
| Gestion pilotée par défaut, profil « équilibré horizon retraite », 4 profils | idem | idem |
| Versements déductibles par défaut, renonciation possible à chaque versement ; plus de déduction après 70 ans depuis le 01/01/2026 | idem | idem |
| Plafond salarié : 10 % des revenus d'activité N-1 nets de frais ; plancher 4 710 € pour les versements 2026 ; cotisations de retraite supplémentaire et abondement en déduction | idem | idem |
| Report des plafonds non utilisés : 5 ans à partir du plafond 2026 ; 3 ans pour 2024 (jusqu'en 2027) et 2025 (jusqu'en 2028) | idem | idem |
| Déblocage : liquidation de la pension ou âge légal ; sept cas de sortie anticipée (liste reprise telle quelle) ; fiscalité selon le motif | idem | idem |
| Sortie en capital : versements déduits au barème sans abattement de 10 % et sans prélèvements sociaux ; gains au PFU de 31,4 % (12,8 % + 18,6 %) depuis le 01/01/2026 | idem | idem |
| Sortie en rente : barème après abattement de 10 % ; prélèvements sociaux de 18,6 % sur 70/50/40/30 % de la rente selon l'âge | idem | idem |
| Versements non déduits : capital exonéré, gains au PFU | idem | idem |
| Décès, PER d'assurance : avant 70 ans abattement 152 500 € par bénéficiaire, 20 % jusqu'à 700 000 €, 31,25 % au-delà ; après 70 ans abattement global 30 500 € puis droits de succession ; PER compte-titres dans la succession | idem | idem |
| Transfert d'un ancien contrat (PERP, Madelin, Préfon, Perco, article 83) : frais jusqu'à 5 % si détention < 10 ans, délai maximal de 4 mois | idem | idem |
| Transfert PER vers PER : gratuit après 5 ans, 1 % maximum avant ; 2 mois pour le gestionnaire quitté | idem | idem |
| PERP et Madelin fermés à la souscription depuis le 01/10/2020 | idem | idem |
| Barème de l'impôt : tranches à 0, 11, 30, 41 et 45 % | https://www.service-public.gouv.fr/particuliers/vosdroits/F1419 | vérifiée le 12/11/2026 |
| Prélèvements sociaux : 18,6 % sur les revenus de placement en 2026, 17,2 % maintenus sur l'assurance vie | https://www.service-public.gouv.fr/particuliers/vosdroits/F2329 | vérifiée le 30/06/2026 |
| PASS 2026 : 48 060 € (PASS 2027 : 48 900 €, arrêté du 18/11/2026) | https://www.service-public.gouv.fr/particuliers/actualites/A15386 | mise à jour le 02/12/2026 |
| Renonciation : 30 jours calendaires, lettre recommandée | https://www.service-public.gouv.fr/particuliers/vosdroits/F15268 | vérifiée le 08/10/2026 |
| Frais du cabinet : entrée 1 % / 0,50 % / 0 %, gestion PER 1,00 %/an, souscription en rendez-vous | `src/lib/simulateur-placements/contrats.ts` et `/tarifs` (valeurs importées, non recopiées) | `CONTRATS_MAJ` : juillet 2026 |

## Frais de transfert : 1 % ou 5 % ?

Les deux chiffres sont exacts et ne visent pas le même cas. 1 % (0 % après cinq ans) : transfert
d'un PER vers un autre PER. 5 % (si le contrat a moins de dix ans) : transfert d'un ancien produit
(PERP, Madelin, etc.) vers un PER. Source des deux : fiche service-public F34982, rubriques
« Transfert d'anciens produits d'épargne vers le PER individuel » et « Transfert du PER individuel
vers un autre PER ». Les articles de code (L. 224-6 et suivants du CMF) n'ont pas pu être relus,
Légifrance répondant 403. La page écrit les deux plafonds côte à côte.

## Points à valider par un humain

1. **Loi de finances pour 2027.** Statut non vérifiable d'ici (Légifrance et economie.gouv.fr
   inaccessibles ; rien dans les actualités service-public au 23/12/2026). La page décrit le droit
   2026 et l'annonce. À relire dès la publication au JO : plafonds, âge limite de déduction, taux
   du PFU, barème.
2. **Plafond 2027 (plancher 4 806 €, maximum 38 448 €).** Calculé par nous : 10 % et 8 × 10 % du
   PASS 2026. Service-public n'affiche que l'année 2026, avec un plancher de 4 710 € et un maximum
   de 38 448 € : ce maximum correspond au PASS 2026, pas au PASS 2025 (qui donnerait 37 680 €).
   L'incohérence est côté service-public ; à trancher sur le BOFiP (BOI-IR-BASE-20-50-20) ou
   l'article 163 quatervicies du CGI.
3. **Plafond des indépendants.** Écrit sans chiffre, avec la seule référence à l'article 154 bis
   du CGI, non relu. Service-public renvoie à des « règles particulières » sans les détailler.
4. **Socle solidaire et labellisé du PER collectif** (article L. 224-3 du CMF) : repris du guide
   d'achat du site, non relu.
5. **« La sortie en capital d'un PERP ou d'un Madelin est limitée »** : repris du guide d'achat
   du site, non relu sur source officielle.
6. **Offre du cabinet.** Trois placeholders visibles : intitulé commercial des deux PER et fonds en
   euros ; barème d'arbitrage, de gestion pilotée et de rente ; composition des grilles de gestion
   pilotée. La phrase « nous ne distribuons pas de PER compte-titres ni de PER d'entreprise » est
   déduite de `/tarifs` : à confirmer.
7. **Positions signées par le cabinet**, à assumer ou à retirer : le PER tient à partir de la
   tranche à 30 % ; à tranche égale nous regardons d'abord l'assurance vie ; nous déconseillons
   l'option irrévocable pour la rente ; garder l'ancien contrat s'il porte un taux garanti ou une
   table de mortalité figée.
8. **Exemple à 10 000 €** (100 € d'entrée, environ 99 € de gestion la première année) :
   arithmétique sur la grille, sans hypothèse de rendement.
