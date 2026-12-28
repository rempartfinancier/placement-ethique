# GUIDE-STYLE — écrire comme le cabinet, pas comme un générateur de texte

> S'applique à TOUT texte visible du site : pages, outils, articles, emails.
> Complète `docs/GUIDE-AGENT.md` (règles réglementaires) et
> `docs/GUIDE-ARTICLE.md` (structure des articles). En cas de conflit sur le
> fond réglementaire, GUIDE-AGENT fait foi ; sur la forme, c'est ce guide.

Le lecteur visé est un épargnant méfiant, qui a déjà lu dix sites de
gestion de patrimoine. Il repère en trois lignes un texte produit à la
chaîne, et il en conclut que personne n'est derrière. Chaque règle
ci-dessous vise un tic précis relevé sur le site en décembre 2026.

## 1. Les tics à supprimer

1. **Le tiret cadratin en incise (« — »).** Zéro dans le corps d'un texte.
   Remplacer par une virgule, deux-points, des parenthèses ou deux phrases.
   Seul usage toléré : le séparateur d'un intitulé (« EXP Capital — ORIAS »),
   et encore, préférer « · » ou une virgule.
2. **La fausse opposition.** « Ce n'est pas X, c'est Y », « X, pas Y »,
   « pas seulement X, mais Y », « elle se vérifie, elle ne se proclame pas ».
   Dire Y directement. Une seule opposition de ce type par page, et
   uniquement quand le lecteur croit réellement X.
3. **La triade rythmique.** « Vérifier. Expliquer. Accompagner. », « clair,
   simple, transparent ». On énumère ce qu'il y a à énumérer : deux éléments
   s'il y en a deux, quatre s'il y en a quatre.
4. **La phrase de chute.** Pas de formule sentencieuse en fin de paragraphe
   (« C'est là que tout se joue. », « Et cela change tout. »). Le paragraphe
   s'arrête quand l'information est donnée.
5. **Les mots-béquilles.** À retirer ou remplacer par le fait précis :
   vraiment, réellement, concrètement, en clair, sans jargon, essentiel,
   crucial, clé, véritable, radical(e), au cœur de, sur mesure, clé en main,
   décrypter, tour d'horizon, la bonne nouvelle, la vraie question, autrement
   dit, tout simplement, en toute transparence, il convient de, il est
   important de noter. « Vraiment » reste permis dans un titre qui reprend
   une requête d'internaute, pas ailleurs.
6. **Le texte qui parle de lui-même.** « Dans cet article, nous allons
   voir… », « Ce guide répond à cinq questions », « Voyons maintenant »,
   « Passons à ». On entre dans le sujet.
7. **La question rhétorique suivie de sa réponse.** « Pourquoi ? Parce
   que… », « Le résultat ? … ». Les H2 en forme de question d'internaute
   restent la règle des articles ; c'est dans le corps qu'on les évite.
8. **La puce à amorce en gras.** « **Un contrat.** C'est l'enveloppe… »
   répété sur cinq puces. Une liste sert à des éléments parallèles et
   courts ; un raisonnement s'écrit en paragraphes. Pas de gras au milieu
   d'une phrase pour insister : le gras signale un terme défini ou un
   chiffre qu'on doit retrouver en relisant en diagonale.
9. **La symétrie mécanique.** Trois cartes, trois colonnes, trois
   paragraphes de même longueur, toutes les sections au même gabarit.
   Varier la longueur des phrases et des blocs selon ce qu'il y a à dire.
10. **Emojis, coches en série, Majuscules À Chaque Mot, guillemets droits.**
    Guillemets français « », pas d'emoji, capitale initiale seulement.

## 2. Les formats trouillards à supprimer

Le site est tenu à des mentions obligatoires (GUIDE-AGENT §2) : elles
restent. Ce qui disparaît, c'est la prudence de confort.

1. **Une réserve par incertitude, dite une fois.** Pas trois « à notre
   connaissance » par paragraphe, pas de « Rien de ce qui suit n'est un
   conseil personnalisé » recopié dans chaque section. La mention de risque
   de perte en capital et « les performances passées… » figurent une fois,
   près de la projection ou du chiffre concerné.
2. **« Cela dépend de votre situation » est interdit seul.** Dire de quoi
   cela dépend, et dans quel sens : « au-delà de 150 000 € de primes versées
   après 70 ans, l'argument successoral tombe ».
3. **Prendre position quand le fait est établi.** « Non, on ne peut pas
   transférer une assurance vie d'un assureur à un autre. » Quand le cabinet
   a un avis, il le signe : « nous déconseillons », « à notre avis ».
4. **Répondre d'abord.** La réponse vient dans la première phrase, les
   nuances ensuite. Pas de paragraphe d'approche.
5. **Pas de faux équilibre.** « Chaque solution a ses avantages et ses
   inconvénients » n'est pas une conclusion. Dire laquelle convient à qui.
6. **Pas de titre fourre-tout.** « Ce qu'il faut retenir », « En résumé »,
   « Les points clés » : remplacer par un titre qui porte l'information
   (« Avant 8 ans, le rachat coûte plus cher »).

## 3. Ce qu'on veut lire à la place

- **Le « nous » d'un cabinet de deux personnes.** Des phrases que Sébastien
  ou Alexandre diraient à voix haute en rendez-vous. Le « je » est permis
  dans un article signé.
- **Du précis.** Un numéro d'article de loi, le nom du document où trouver
  l'information, un montant, une date, un délai. Jamais d'invention : un cas
  chiffré est annoncé comme exemple pédagogique, avec ses hypothèses.
- **Du métier.** Ce qu'on vérifie en premier dans un contrat, la question
  qu'on pose toujours, l'erreur qu'on voit le plus souvent. Sans inventer de
  client ni d'anecdote : ce qui relève de la pratique s'écrit au présent de
  généralité (« la clause bénéficiaire standard est souvent laissée telle
  quelle »).
- **Des phrases de longueurs inégales**, des paragraphes de deux à six
  lignes, et un vocabulaire d'usage : « coûter » plutôt que « représenter un
  coût », « vérifier » plutôt que « procéder à la vérification ».
- **Un ton d'égal à égal.** Le lecteur est adulte et intelligent. On ne le
  félicite pas, on ne le rassure pas par principe, on ne lui fait pas la
  morale.

## 4. Contrôle avant de rendre un texte

```bash
grep -c "—" <fichier>                      # 0 attendu hors intitulés
grep -ciE "vraiment|concrètement|en clair|sans jargon|essentiel" <fichier>
grep -ciE "n'est pas [^.]{3,60}, c'est|pas seulement" <fichier>
```

Puis relire à voix haute. Toute phrase qui pourrait figurer telle quelle sur
le site d'un concurrent est à réécrire ou à supprimer.
