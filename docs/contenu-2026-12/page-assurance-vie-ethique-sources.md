# Page `/assurance-vie-ethique` : sources et points à valider

Rédaction et vérifications : 26 décembre 2026. Fichier de la page :
`src/routes/assurance-vie-ethique.tsx`.

## 1. Affirmations vérifiées sur source officielle

Toutes les pages ci-dessous ont été lues en direct le 26/12/2026 (HTTP 200).

| Affirmation de la page | URL consultée | Date de la source |
|---|---|---|
| Rachat avant 8 ans : 12,8 % ou barème sur option | https://www.service-public.gouv.fr/particuliers/vosdroits/F22414 | fiche vérifiée le 15/04/2026 |
| Rachat après 8 ans : abattement 4 600 € / 9 200 €, pour l'ensemble des contrats | idem | idem |
| Après 8 ans : 7,5 % jusqu'au seuil de 150 000 € de primes (tous contrats), 12,8 % au-delà | idem | idem |
| Prélèvements sociaux sur les gains d'assurance vie : 17,2 % | idem | idem |
| Décès, primes versées avant 70 ans : 152 500 € par bénéficiaire, 20 % jusqu'à 700 000 €, 31,25 % au-delà | idem | idem |
| Décès, primes versées après 70 ans : 30 500 € pour l'ensemble des contrats, partagé entre bénéficiaires, droits de succession au-delà | idem | idem |
| Conjoint marié ou partenaire de Pacs exonéré | idem | idem |
| Fonds en euros garanti par l'assureur ; unités de compte : seul le nombre de parts est garanti | https://www.service-public.gouv.fr/particuliers/vosdroits/F15274 | fiche vérifiée le 25/09/2026 |
| Obligation de proposer au moins une UC labellisée ISR, une Greenfin et une solidaire | idem | idem |
| Gestion libre ou pilotée ; profils prudent, équilibré, dynamique | idem | idem |
| Rachat versé dans un délai maximal de 2 mois | idem | idem |
| Un mineur ne souscrit pas lui-même, ses parents le font à sa place | https://www.service-public.gouv.fr/particuliers/vosdroits/F15268 | fiche vérifiée le 08/10/2026 |
| DIC : niveau de risque classé de 1 à 7 | idem | idem |
| Compte rendu écrit des exigences et besoins, prise en compte des préférences de durabilité | idem | idem |
| Renonciation : 30 jours calendaires à compter de l'information de la conclusion du contrat ; restitution intégrale sous 30 jours calendaires | idem | idem |
| Sans bénéficiaire désigné, le capital retombe dans la succession | idem | idem |
| L'assurance vie n'est pas couverte par la garantie des dépôts ; elle relève du FGAP, distinct du FGDR | https://www.garantiedesdepots.fr/fr/connaitre-mes-garanties/je-detiens-des-comptes-et-des-livrets-bancaires-quelles-sont-mes-garanties | page non datée |

## 2. Sources officielles non consultables le 26/12/2026

- **legifrance.gouv.fr** : HTTP 403 sur toute lecture directe. Les deux
  articles liés dans la page (R. 423-7 du Code des assurances, L. 631-2-1 du
  Code monétaire et financier) n'ont été vus qu'à travers les extraits d'un
  moteur de recherche. En conséquence la page ne donne **aucun chiffre** tiré
  de ces articles : ni le plafond du FGAP, ni les durées de limitation des
  rachats.
- **amf-france.org** : HTTP 503, site en maintenance annoncée du 23/12 18 h au
  28/12 9 h. Aucune affirmation de la page ne repose sur l'AMF.
- **economie.gouv.fr** : HTTP 403 (protection anti-robot).
- **impots.gouv.fr** : la page « bénéficiaire d'une assurance vie » était en
  mode dégradé (délestage du portail). La fiscalité au décès est donc sourcée
  sur service-public.gouv.fr uniquement.

## 3. Loi de finances pour 2027 : chiffres qui en dépendent

Constat au 26/12/2026, établi par recherche web (pièces de saisine publiées
sur conseil-constitutionnel.fr sous le n° 2026-919 DC, datées du 21/12/2026,
et sources secondaires concordantes) : texte adopté définitivement le
18/12/2026, déféré au Conseil constitutionnel, non promulgué. Ni Légifrance ni
le site du Conseil n'ont pu être lus directement depuis cette session.

Selon des sources secondaires (cabinets, presse patrimoniale), un article
conditionne l'accès au régime des articles 125-0 A et 757 B du CGI (primes en
numéraire, nature des unités de compte, fonds dédiés sans actifs liés au
souscripteur). Le contenu exact n'a pas été lu sur source primaire.

Dépendent de ce texte dans la page :

- le tableau des rachats (12,8 %, 7,5 %, abattements, seuil de 150 000 €) ;
- le tableau « au décès » pour les versements après 70 ans (30 500 €) ;
- le paragraphe « L'assurance vie luxembourgeoise », qui dit que ce type de
  contrat est « en partie » visé ;
- les questions 6, 7 et 8 de la FAQ (et leur JSON-LD).

La page publie le droit en vigueur au 26/12/2026 et l'annonce. **À relire dès
la décision du Conseil et la publication au Journal officiel.** Le taux de
17,2 % dépend, lui, de la loi de financement de la sécurité sociale : à
revérifier aussi après promulgation de la LFSS pour 2027.

## 4. Données du cabinet reprises du dépôt (non revérifiées à l'extérieur)

- Grille de frais d'entrée et frais de gestion : `/tarifs` et
  `src/lib/simulateur-placements/contrats.ts`.
- Assureurs, distributeurs, existence des versions capitalisation, grille
  contractuelle maximale plus élevée, écart de « 0,4 à 0,5 point » avec les
  contrats en ligne : article
  `avis-patrimoine-vie-plus-uaf-life-version-absolue` (août 2026).
- « Non, on ne peut pas transférer une assurance vie d'un assureur à un
  autre » : formulation de `docs/GUIDE-STYLE.md` §2.3.

## 5. Points à valider par un humain

1. **Grille d'entrée par tranche.** L'exemple à 300 000 € calcule 2 500 €
   (1 % sur 200 000 € puis 0,50 % sur 100 000 €). Si la grille s'applique au
   taux de la tranche atteinte sur la totalité du versement, le chiffre
   devient 1 500 € : à confirmer et corriger dans le tableau `exemples`.
2. **Trois placeholders visibles** dans le tableau des contrats : frais de
   gestion du fonds en euros (0,6 % « à confirmer » dans `contrats.ts` pour
   Patrimoine Vie Plus, non renseigné pour Version Absolue 2), frais
   d'arbitrage et de rachat des deux contrats.
3. **Fonds en euros.** `contrats.ts` indique `fondsEurosDisponible: false`
   pour Version Absolue 2, alors que l'article « avis » décrit deux fonds en
   euros sur ce contrat. La page reste générale et ne nomme aucun fonds ; la
   contradiction entre les deux fichiers est à lever.
4. **PER.** `contrats.ts` donne Patrimoine Vie Plus en assurance vie et PER,
   l'article « avis » dit que le cabinet ne le distribue pas en PER. Sans
   effet sur cette page, mais à trancher.
5. **Pratiques du cabinet affirmées par la page** : contrats « tous deux de
   droit français » ; « nous ne gérons pas votre contrat à votre place, aucun
   arbitrage sans votre accord » ; revue annuelle des supports ; échanges en
   visioconférence ; relecture des contrats existants avant toute ouverture.
6. **Contrat de capitalisation** : fiscalité des retraits identique à
   l'assurance vie, entrée dans la succession, possibilité de le donner.
   Écrit sans chiffre, non vérifié sur source primaire.
7. **Assurance vie luxembourgeoise** : « imposée comme un contrat français »
   et « montants élevés » reprennent l'article du site, sans source officielle
   consultée (aucun hôte luxembourgeois ouvert).
8. **Contrat pour un enfant** : « il en dispose à sa majorité, sauf
   aménagement prévu à l'avance » reprend l'article du site (pacte adjoint).
9. **Plafond du FGAP et pouvoirs du HCSF** : ajouter les chiffres une fois les
   articles R. 423-7 et L. 631-2-1 relus sur Légifrance.
10. **Liste des supports** : `fonds.ts` est vide (statut « À VALIDER »). La
    page l'écrit ; à mettre à jour quand la liste sera communiquée.
11. **Typecheck** : `tsc --noEmit` remonte 3 erreurs dans des fichiers que
    cette PR ne touche pas (`src/lib/antispam.test.ts`, `src/routes/__root.tsx`,
    `src/routes/articles.$slug.tsx`), présentes aussi sans ce changement.
