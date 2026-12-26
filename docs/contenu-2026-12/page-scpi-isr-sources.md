# Page `/scpi-isr` : sources et points à valider

Toutes les consultations datent du 26 décembre 2026. Hôtes lus : service-public.gouv.fr et
bofip.impots.gouv.fr. Légifrance et economie.gouv.fr ont répondu 403, amf-france.org 503,
lelabelisr.fr n'est pas ouvert dans la session.

## Affirmations vérifiées

| Affirmation de la page | URL consultée | Date de la source |
|---|---|---|
| Revenus fonciers : barème de l'impôt ; micro-foncier jusqu'à 15 000 € avec abattement de 30 % ; au réel, intérêts d'emprunt déductibles | https://www.service-public.gouv.fr/particuliers/vosdroits/F1991 | vérifiée le 15/04/2026 |
| Micro-foncier fermé au porteur de parts qui ne loue pas aussi un immeuble nu en direct (CGI, art. 32, 2-d) | https://bofip.impots.gouv.fr/bofip/3973-PGP.html (BOI-RFPI-DECLA-10, § 80) | version en ligne au 26/12/2026 |
| Prélèvements sociaux de 17,2 % sur les revenus fonciers et les plus-values immobilières en 2026 ; 18,6 % pour le cas général ; 17,2 % sur l'assurance vie | https://www.service-public.gouv.fr/particuliers/vosdroits/F2329 | vérifiée le 30/06/2026 |
| Plus-value immobilière : 19 % d'impôt, 17,2 % de prélèvements sociaux, exonération d'impôt après 22 ans et de prélèvements sociaux après 30 ans | https://www.service-public.gouv.fr/particuliers/vosdroits/F10864 | vérifiée le 15/04/2026 |
| IFI : seuil de 1 300 000 € | https://www.service-public.gouv.fr/particuliers/vosdroits/F138 | vérifiée le 06/03/2026 |
| IFI : parts de sociétés immobilières et unités de compte immobilières des assurances vie rachetables dans l'assiette ; en règle générale l'usufruitier déclare | https://www.service-public.gouv.fr/particuliers/vosdroits/F563 | vérifiée le 06/03/2026 |
| Tranches du barème : 0, 11, 30, 41, 45 % | https://www.service-public.gouv.fr/particuliers/vosdroits/F1419 | vérifiée le 12/11/2026 |
| Renonciation à un contrat d'assurance vie : 30 jours calendaires | https://www.service-public.gouv.fr/particuliers/vosdroits/F15268 | vérifiée le 08/10/2026 |
| Grille du cabinet : frais d'entrée ~12 % identiques en direct, ~6 % rétrocédés, cashback 2 % à partir de 100 000 €, aucune commission annuelle | page `/tarifs` (`src/routes/tarifs.tsx`) et brief §2.4 | grille confirmée le 06/07/2026 |
| Frais des deux assurances vie : entrée jusqu'à 1 %, gestion 1,08 % et 1,00 %/an | `src/lib/simulateur-placements/contrats.ts` (valeurs importées) | juillet 2026 |

Le tableau « il vous reste pour 100 € » additionne le taux de la tranche et 17,2 %. C'est un
calcul de notre main, annoncé comme simplifié (CSG déductible et revenus étrangers ignorés).

## Non vérifié en session (sources officielles inaccessibles)

1. **Label ISR immobilier** : ce qu'il couvre, audit par un organisme indépendant, durée limitée,
   référentiel « en cours de révision ». Écrit sans date ni chiffre, d'après les articles déjà
   publiés sur le site (`guide-achat-scpi-isr`, `scpi-isr-vs-scpi-classique`). À relire sur
   lelabelisr.fr et sur l'arrêté publié au JO fin novembre 2026 ; préciser la date d'entrée en
   vigueur du nouveau référentiel une fois lue.
2. **« Le label s'est largement répandu parmi les SCPI »** : ordre de grandeur repris du guide
   d'achat du site (source professionnelle), sans chiffre ici.
3. **Article L. 214-94 du CMF** (écart entre prix de souscription et valeur de reconstitution) :
   cité sans le chiffre de 10 %, faute d'avoir pu relire le texte.
4. **Mécanique AMF** : agrément des sociétés de gestion, délai de jouissance, retrait compensé en
   capital variable, marché secondaire en capital fixe, valeur de retrait. Écrit en termes
   généraux, sans chiffre. La page amf-france.org sur les SCPI a répondu 503.
5. **Plus-values immobilières appliquées aux parts de SCPI** : le régime est vérifié pour les
   immeubles ; son application aux parts (CGI, art. 150 UB) n'a pas été relue.
6. **Absence de délai de renonciation général pour des parts en direct** ; délais particuliers en
   cas de démarchage ou de crédit affecté : formulé prudemment, à confirmer.
7. **Durée de détention « huit à dix ans »** : usage des DIC, déjà publié sur le site ; ce n'est
   pas un chiffre légal.
8. **Loi de finances pour 2027** : statut non vérifiable d'ici. La page décrit le droit 2026.

## Points à valider par le cabinet

1. Trois placeholders visibles : assiette et modalités du cashback de 2 % ; liste des SCPI
   distribuées ; SCPI référencées en unités de compte dans les deux contrats, frais appliqués,
   part des loyers reversée, offre en nue-propriété et accompagnement d'un achat à crédit.
2. Exemple à 20 000 € (2 400 € de frais, 1 200 € rétrocédés, 17 600 € de valeur de retrait) :
   arithmétique sur les taux arrondis de `/tarifs`, en supposant que les 12 % s'appliquent au
   montant souscrit.
3. Positions signées : la détention en direct en pleine propriété devient le mode le moins
   efficace à partir de la tranche à 30 % ; achat à crédit seulement si la mensualité est payable
   sans le revenu de la SCPI ; l'immobilier passe avant le label ; six situations où nous
   déconseillons.
4. Phrase sur notre intérêt à la souscription (« elle nous donne un intérêt à ce que vous
   souscriviez plutôt qu'à ce que vous attendiez ») : choix de transparence, à confirmer.
5. « Nous ne rachetons pas vos parts et nous n'organisons pas leur revente » : à confirmer.
