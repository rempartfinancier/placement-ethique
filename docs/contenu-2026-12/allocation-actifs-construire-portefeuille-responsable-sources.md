# Sources : allocation d'actifs d'un portefeuille responsable

Toutes les consultations datent du 26/12/2026.

Abréviations :
- OPEF = https://www.vie-publique.fr/files/rapport/pdf/299892.pdf (Observatoire des produits d'épargne financière, rapport 2025)
- SP = https://www.service-public.gouv.fr/particuliers/vosdroits/

| Affirmation | URL consultée | Date |
|---|---|---|
| Choix des classes d'actifs et des zones = principal levier de performance potentielle et de risque ; actions les plus performantes et volatiles sur long terme | OPEF | 26/12/2026 |
| Horizons : moins de 3 ans, 3 à 10 ans, plus de 10 ans | OPEF | 26/12/2026 |
| Recueil de la capacité à subir des pertes, de la tolérance au risque et des préférences de durabilité | OPEF | 26/12/2026 |
| Livret A 1,7 %, plafond 22 950 € | SP F2365 | 26/12/2026 |
| LDDS 1,7 %, plafond 12 000 € | SP F2368 | 26/12/2026 |
| LEP 2,50 %, plafond 10 000 €, sous condition de revenus | SP F2367 | 26/12/2026 |
| Fonds en euros : prépondérance d'obligations, garantie le plus souvent nette de frais de gestion | OPEF | 26/12/2026 |
| Taux moyen des fonds en euros : 2,6 % en 2024, 1,9 % par an sur 2015-2024 (France Assureurs) | OPEF, tableau T7 | 26/12/2026 |
| Performances et volatilités par catégorie (monétaire, obligations, actions, diversifiés) : Quantalys, 2015-2024 | OPEF, tableau T23 | 26/12/2026 |
| UC immobilières : -6,7 % en 2024 ; revente de parts de SCPI parfois difficile | OPEF | 26/12/2026 |
| Frais de gestion moyens 2023 : 0,64 % (euros), 0,85 % (UC), source ACPR | OPEF, tableau T9 | 26/12/2026 |
| Label ISR : référentiel en vigueur au 01/03/2024, exclusions charbon, non conventionnels, nouveaux projets | https://www.senat.fr/rap/r23-692-1/r23-692-1_mono.html | 26/12/2026 |
| Greenfin : part verte majoritaire, exclusion fossile à 5 %, nucléaire réintégré en janvier 2024 | même rapport | 26/12/2026 |
| Fonds 90/10 : 5 à 10 % en titres solidaires (rapport sur le projet de loi ESS, 2013) | https://www.senat.fr/rap/l13-084/l13-0848.html | 26/12/2026 |
| Au moins une UC ISR, une Greenfin, une solidaire ; planchers de la gestion pilotée et minimum de non coté | SP F15274 | 26/12/2026 |
| PEA : actions européennes et fonds éligibles ; pas d'imposition sans retrait | SP F2385 | 26/12/2026 |
| FGAP : 70 000 € par assuré, souscripteur ou bénéficiaire | https://www.senat.fr/rap/l26-156-21/l26-156-212.html | 26/12/2026 |
| HCSF : restriction des rachats trois mois au plus, renouvelables une fois | https://www.senat.fr/questions/base/2017/qSEQ170700330.html | 26/12/2026 |
| Garantie des dépôts 100 000 € ; livrets réglementés garantis par l'État | https://www.garantiedesdepots.fr/en/discover-my-guarantees/I-have-savings-and-other-bank-accounts-what-are-my-guarantees | 26/12/2026 |
| PER : gestion pilotée par défaut | SP F34982 | 26/12/2026 |
| Assurance vie : imposition au rachat ; prélèvements sociaux du fonds en euros prélevés chaque année | SP F22414 et F15274 | 26/12/2026 |
| Compte-titres : PFU à 31,4 % | SP F21618 | 26/12/2026 |

## Points à faire valider par un humain

1. **Exemples A et B : conservés**, sur décision prise le 26/12/2026. Le cabinet n'a communiqué aucune allocation (`profils.ts`, `lignes: null`) : les deux répartitions par classe d'actifs ont été construites pour l'article et y sont présentées comme telles.
2. **Avertissement repris tel quel** (`AVERTISSEMENT_PROFIL_TYPE`, importé) : il parle d'un backtest, alors que les exemples n'affichent aucune performance. Il dit aussi « après étude de votre profil ».
3. **Règles de pratique signées « nous »** : précaution de 3 à 6 mois de dépenses (6 à 12 pour un indépendant), seuil de rééquilibrage de 5 points, thématiques plafonnées à 10 % par thème et 25 % au total, socle large d'au moins la moitié des actions, réduction du risque 3 à 5 ans avant l'échéance, répartition du fonds en euros entre deux assureurs au-delà de 70 000 €.
4. **Légifrance refuse les accès automatisés et le site de l'AMF est en maintenance jusqu'au 28/12.** Les règles sont donc sourcées sur des pages secondaires. À recouper avec les textes en vigueur : HCSF (art. L. 631-2-1 du code monétaire et financier, la source est une réponse ministérielle de 2017), FGAP (la source est un rapport sur le PLF 2027), fonds 90/10 (source de 2013).
5. **Label ISR immobilier** : la phrase sur la démarche de progrès reprend le contenu déjà publié sur le site ; lelabelisr.fr n'était pas accessible.
6. **Qualitatif sans source chiffrée** : report des poids sectoriels après exclusion des fossiles, poids des entreprises américaines dans les fonds « monde », recoupement des premières lignes entre fonds d'actions.
