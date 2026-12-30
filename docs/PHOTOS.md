# Photographies du site

Fichiers dans `public/images/photos/`, déclarés dans `src/content/photos.ts`, affichés par `src/components/Photo.tsx`.

Toutes viennent d'Unsplash et sont publiées sous la licence Unsplash (usage commercial libre, sans attribution obligatoire). Téléchargées le 28/12/2026 depuis `images.unsplash.com`, converties en WebP. Ce sont des photographies d'illustration : aucune ne montre le cabinet, ses locaux ou ses clients.

La photo de chaque article (en-tête et vignette de `/articles`) est choisie dans `src/content/photos-articles.ts`. Un article absent de ce fichier reçoit la photo de repli de sa catégorie.

## Images de partage (og:image, twitter:image)

`public/og/<chemin>.jpg` (1200×630) compose une photo du tableau ci-dessous, le titre de la page, « Placement-éthique.fr », la mention de risque ou la rubrique, et le crédit « Photo : auteur (Unsplash) ». Après l'ajout d'une page ou un changement de titre : `bun run og`, puis committer `public/og/` et `scripts/og/manifeste.json`. Sans cela, la page affiche l'image de l'accueil. Photos, mentions et remplacements : `scripts/og/regles.mjs`. Les photos à texte ou marque lisible et à architecture récente ne sont pas composées.

| Fichier | Sujet | Auteur | Lieu indiqué | Page source |
|---|---|---|---|---|
| `eoliennes-horizon.webp` | Rangée d'éoliennes à l'horizon d'une plaine, sous un grand ciel | Karsten Würth | non indiqué | https://unsplash.com/photos/ZKWgoRUYuMk |
| `eoliennes-tournesols.webp` | Champ de tournesols devant un parc éolien | JOHANNA MONTOYA | Seville, Spain | https://unsplash.com/photos/PRumW--tkc4 |
| `eoliennes-orage.webp` | Deux éoliennes dans un champ sous un ciel d'orage | Daria Nepriakhina | non indiqué | https://unsplash.com/photos/49Q0vhYLMD0 |
| `campagne-vallee.webp` | Vallée cultivée au pied des Pyrénées, à Enveitg | Antoine Beauvillain | Enveitg, France | https://unsplash.com/photos/DQNs-72u860 |
| `montagnes-bleues.webp` | Lignes de crêtes bleutées au-dessus d'Annecy | Antoine Rault | Annecy, France | https://unsplash.com/photos/IhWRrZx4-kk |
| `cretes-brume.webp` | Crêtes corses dans la brume du matin | Olivier Russo | Vivario, France | https://unsplash.com/photos/Hq4a_H12qkA |
| `sentier-foret.webp` | Sentier forestier couvert de feuilles, éclairé par le soleil d'automne | Adrien Tutin | Laon, France | https://unsplash.com/photos/x8xJpClTvR0 |
| `cote-rocheuse.webp` | Côte rocheuse et mer turquoise près de Saint-Malo | Luc Dobigeon | Saint-Malo, France | https://unsplash.com/photos/BdvZQL0iebM |
| `paris-toits.webp` | Les toits de Paris vus d'en haut, la tour Eiffel au loin | Anthony DELANOIX | Hyatt Regency Paris Étoile | https://unsplash.com/photos/Hk7l6DmgO7Q |
| `champ-laboure.webp` | Un champ labouré à côté d'un champ en herbe | elizabeth lies | Unnamed Road, 49722 El Perdigón, Zamora, Spain, El Perdigón | https://unsplash.com/photos/YbgPWfWlvkE |
| `fenaison.webp` | Fenaison avec un attelage de chevaux | Vladimir Kudinov | non indiqué | https://unsplash.com/photos/OT5nbP2m24I |
| `champ-ble.webp` | Champ de blé vert traversé par des traces de tracteur | D O M I N I K J P W | Leopoldsdorf, Austria | https://unsplash.com/photos/ygCOdo61k3E |
| `epis-ble.webp` | Épis au bord d'un champ, en fin de journée | Zugr | non indiqué | https://unsplash.com/photos/kmF_Aq8gkp0 |
| `potager.webp` | Salades et herbes aromatiques dans un potager surélevé | Markus Spiske | Gesees, Deutschland | https://unsplash.com/photos/bk11wZwb9F4 |
| `arbre-prairie.webp` | Un arbre seul au-dessus d'une prairie en fleurs | Silvestri Matteo | non indiqué | https://unsplash.com/photos/6-C0VRsagUw |
| `grange-verger.webp` | Grange et verger au lever du soleil | Philipp Reiner | non indiqué | https://unsplash.com/photos/qPJ6eRAMmCM |
| `botte-de-foin.webp` | Bottes de foin dans un champ embrumé | Michal Kubicek | non indiqué | https://unsplash.com/photos/0AbVUUorULU |
| `route-foret-automne.webp` | Route qui traverse une forêt d'automne, vue du ciel | Will Suddreth | non indiqué | https://unsplash.com/photos/F5OImWxy25E |
| `foret-lumiere.webp` | Rayons de soleil entre les troncs d'une forêt | Pascal van de Vendel | Bergen-Hohne, Lohheide, Germany | https://unsplash.com/photos/xhD49fKOzw0 |
| `carnet-stylo.webp` | Bloc-notes ligné et stylo posés sur une table | Jess Bailey | Coffs Harbour, Australia | https://unsplash.com/photos/H7LEJZnrhSU |
| `livre-the.webp` | Livre ouvert et tasse de thé fumante | Carli Jeen | non indiqué | https://unsplash.com/photos/15YDf39RIVc |
| `page-ombres.webp` | Page imprimée posée sur une table, dans une lumière rasante | Camille Brodard | Estavayer-le-Lac, Estavayer, Suisse | https://unsplash.com/photos/32KY5byUI-Q |
| `lecture-jardin.webp` | Deux personnes lisent le journal à une table de jardin, vues du dessus | Dora Reis | non indiqué | https://unsplash.com/photos/nsvba88g24M |
| `mains-argile.webp` | Mains d'un potier qui travaille l'argile | Alex Jones | non indiqué | https://unsplash.com/photos/Tq4YjCa2BSc |
| `famille-plage.webp` | Deux adultes et un enfant, de dos, face à la mer | Natalya Zaritskaya | Paphos, Cyprus | https://unsplash.com/photos/SIOdjcYotms |
| `randonneuse.webp` | Randonneuse de dos dans une vallée fleurie | Holly Mandarich | Crested Butte, United States | https://unsplash.com/photos/UVyOfX3v0Ls |
| `marcheur-horizon.webp` | Marcheur immobile devant un horizon de montagnes | Andreas Chu | Drakolimni of Tymfi, Greece | https://unsplash.com/photos/YodH2WzN6YU |
| `enfant-plage.webp` | Enfant assis sur un ballon, face à la mer | Vanessa Bumbeers | Praia do Itamambuca, Brazil | https://unsplash.com/photos/ympe58UPxnU |
| `plante-bureau.webp` | Plante verte posée sur un bureau blanc | Liana Mikah | non indiqué | https://unsplash.com/photos/BS_1XGRkIH4 |
| `pile-de-livres.webp` | Pile de livres sur une petite table | Karl Joshua Bernal | Philippines, Cebu, Cebu City, Stamp Coffee House | https://unsplash.com/photos/yDcKk1BNovo |
| `graminees-mer.webp` | Graminées au bord de la mer, sur la côte d'Opale | Valentin | Hardelot-Plage, Neufchâtel-Hardelot, France | https://unsplash.com/photos/QKZ0bak8_KE |
| `immeubles-ville.webp` | Immeubles d'habitation et toits d'une grande ville, par temps clair | Ferran Fusalba Roselló | non indiqué | https://unsplash.com/photos/mCx_ftBYNLw |
| `facades-colorees.webp` | Façades d'immeubles à bandeaux jaunes, verts et orange | rotekirsche20 | non indiqué | https://unsplash.com/photos/663m8HsG95I |
| `fenetre-pierre.webp` | Petite fenêtre fleurie dans un mur de pierre claire | Paweł Wojciechowski | non indiqué | https://unsplash.com/photos/k-Fqo6-TEsY |
| `amethyste.webp` | Cristaux d'améthyste sur fond blanc | Irina Iacob | non indiqué | https://unsplash.com/photos/NyapZuexFaQ |
| `sous-bois-chemin.webp` | Chemin de terre entre de hauts troncs, dans une lumière verte | Lukasz Szmigiel | non indiqué | https://unsplash.com/photos/jFCViYFYcus |
| `sapins-vus-du-ciel.webp` | Forêt de sapins vue du ciel | Jason Leem | Mount Saint Helens, United States | https://unsplash.com/photos/50bzI1F6urA |
| `torrent-rochers.webp` | Torrent entre des rochers, au pied des arbres | kazuend | non indiqué | https://unsplash.com/photos/cCthPLHmrzI |
| `riviere-meandres.webp` | Rivière en méandres dans une plaine verte, vue d'en haut | Dan Roizer | The Gambia | https://unsplash.com/photos/GygPFmXGD1o |
| `riviere-montagne.webp` | Coude d'une rivière au pied d'une montagne | Leon Ephraïm | non indiqué | https://unsplash.com/photos/xV8uGe9gd6k |
| `lac-foret-ciel.webp` | Lac turquoise bordé par une forêt, vu du ciel | Andreas Gücklhorn | Lake Brienz, Switzerland | https://unsplash.com/photos/mawU2PoJWfU |
| `lac-brume-reflet.webp` | Île boisée reflétée dans un lac couvert de brume | Juan Davila | non indiqué | https://unsplash.com/photos/P8PlK2nGwqA |
| `passerelle-foret.webp` | Passerelle qui s'enfonce dans une forêt dense | Tim Swaan | Whangarei Falls, Whangarei, New Zealand | https://unsplash.com/photos/eOpewngf68w |
| `viaduc-train.webp` | Train à vapeur sur un viaduc de pierre, dans des collines vertes | Jack Anstey | Glenfinnan Viaduct, Glenfinnan, United Kingdom | https://unsplash.com/photos/XVoyX7l9ocY |
| `phare-falaise.webp` | Phare rouge et blanc au pied d'une falaise | Nick Diamantidis | Heachy Head, Brighton, UK | https://unsplash.com/photos/jkPKQWK1sKU |
| `livre-feuille-morte.webp` | Feuille d'érable posée sur un livre ouvert | Ksenia Makagonova | Downtown Eastside, Vancouver, BC | https://unsplash.com/photos/LuK-MuZ-yf0 |
| `plantes-en-pot.webp` | Deux plantes en pot sur une table en bois | Alex Perri | Toronto, Canada | https://unsplash.com/photos/m2D-AFuWV9s |
| `carnets-empiles.webp` | Pile de carnets usés aux couvertures de couleur | Zachary Cohen | Mountain View, United States | https://unsplash.com/photos/TZNo2zmrpaA |
| `globe-terrestre.webp` | Globe terrestre ancien | Nathaniel Yeo | Airport Boulevard, Tokyu Hands, Singapore | https://unsplash.com/photos/fVMtx2tmL0Q |
| `boussole-main.webp` | Main tenant une boussole devant un paysage de collines | Heidi Fin | Melbourne, Australia | https://unsplash.com/photos/M2Kxb80gqcc |
| `velo-mur-ocre.webp` | Vélo à panier fleuri contre un mur ocre | ORNELLA BINNI | non indiqué | https://unsplash.com/photos/vSl1odYyd8w |
| `semis-godets.webp` | Main qui sème des graines dans des godets de terre | Markus Spiske | Bräuningshof, Langensendelbach, Deutschland | https://unsplash.com/photos/1fxcQYy5OXc |
| `collines-toscane.webp` | Vignes et fermes dans les collines du Chianti | Rowan Heuvel | Castellina In Chianti | https://unsplash.com/photos/xYYBo69fvQE |
| `grappe-raisin-vert.webp` | Grappe de raisin vert sur la vigne | David Todd McCarty | Cape May County, NJ, USA | https://unsplash.com/photos/MoU9RTtaxWw |
| `moutons-pre.webp` | Moutons dans un pré, face à l'objectif | Tanner Yould | San Marcos Foothills Preserve, Santa Barbara, United States | https://unsplash.com/photos/nbklTnbXZ68 |
| `troupeau-colline.webp` | Troupeau de moutons dispersé sur une colline | George Hiles | Highclere Castle, Highclere, United Kingdom | https://unsplash.com/photos/c8ET5XvBwnU |
| `cadre-ruche.webp` | Main gantée tenant un cadre de ruche couvert d'abeilles | Bianca Ackermann | Stuttgart, Deutschland | https://unsplash.com/photos/ys-sZZkdT1s |
| `hameau-givre.webp` | Hameau sur une colline givrée, sous un ciel rose | Alexander Slash | Sirnea, Brasov | https://unsplash.com/photos/c5Fm2UZwzBU |
| `banc-bord-de-lac.webp` | Bancs au bord d'un lac, sur un tapis de feuilles | Baard Hansen | Sandvika, Norway | https://unsplash.com/photos/jJuYXZdLg84 |
| `banc-mur-lierre.webp` | Banc en bois contre un mur couvert de lierre | Ashley Baxter | Switzerland | https://unsplash.com/photos/1jEcoFpvfEI |
| `chalets-lac.webp` | Chalets au bord d'un lac de montagne, devant des mélèzes | Vincentiu Solomon | Rifugio Lago Nambino, Madonna di Campiglio, Italy | https://unsplash.com/photos/7MH4ped6_Mo |
| `toits-tuiles.webp` | Toits de tuiles rouges d'une vieille ville, vus d'en haut | Jay Wennington | non indiqué | https://unsplash.com/photos/7R9JQJB9R2A |
| `volet-bleu.webp` | Volet bleu et plante grimpante sur un mur clair | Pete Walls | Hoi An, Hoi An, Vietnam | https://unsplash.com/photos/F8cqx-8Gj-Q |
| `tasse-fumante.webp` | Main tenant une tasse fumante | Mink Mingle | non indiqué | https://unsplash.com/photos/AbcqHhW5hpk |
| `passage-dune.webp` | Chemin de planches à travers la dune jusqu'à la mer | Aleksandra Boguslawska | non indiqué | https://unsplash.com/photos/MS7KD9Ti7FQ |
| `chaises-plage.webp` | Deux chaises bleues sur une plage, face à l'eau | Aaron Burden | non indiqué | https://unsplash.com/photos/cEukkv42O40 |
| `rondins-empiles.webp` | Rondins de bois empilés, vus de face | Angie Muldowney | non indiqué | https://unsplash.com/photos/mhggGZl58nw |
| `champ-lavande.webp` | Champ de lavande en fleurs devant une rangée d'arbres | Andrew Ridley | Banstead, United Kingdom | https://unsplash.com/photos/-fdLwPMi7iQ |
| `branches-olivier.webp` | Personne tenant des branches d'olivier | the Bialons | non indiqué | https://unsplash.com/photos/ztB6AOiu0zM |
| `pommes-dans-les-mains.webp` | Trois pommes dans le creux des mains | Natalie Grainger | Hendersonville, United States | https://unsplash.com/photos/DapP9j2DJMQ |
| `barque-lac-calme.webp` | Proue d'un canoë sur un lac immobile | Aaron Burden | Denton Township | https://unsplash.com/photos/ufFIweqSPd4 |
| `colonnade.webp` | Colonnade de pierre sous un ciel bleu | Ashim D’Silva | Palace of Fine Arts Theatre, San Francisco, United States | https://unsplash.com/photos/_4HhZOUEwmw |
| `serre-botanique.webp` | Grande serre remplie de plantes | Kenny Orr | Jardins et Serres d’Auteuil, Paris, France | https://unsplash.com/photos/Up86yr8gM54 |
| `album-photos-mains.webp` | Mains feuilletant un livre illustré parmi des fleurs séchées | micheile henderson | non indiqué | https://unsplash.com/photos/dfxMoMfFZ74 |
| `pinede-lumiere.webp` | Soleil rasant entre les troncs d'une pinède | Steven Kamenar | non indiqué | https://unsplash.com/photos/MMJx78V7xS8 |
| `parcelles-ciel.webp` | Parcelles agricoles vues du ciel | Ryan Spencer | non indiqué | https://unsplash.com/photos/tu5JVdcsUus |
| `vallee-automne.webp` | Vallée en automne au pied des Dolomites | Cristina Gottardi | non indiqué | https://unsplash.com/photos/ajYKLDAa9tQ |
| `table-soleil.webp` | Table et bancs en bois près d'une baie vitrée, au soleil | Harry Tang | non indiqué | https://unsplash.com/photos/G1ebTFoqLlM |
| `facade-volets.webp` | Façade ocre aux volets bleus, à Roussillon | Bertrand Borie | Roussillon, France | https://unsplash.com/photos/OTP0nlljatI |
| `hameau-alpage.webp` | Hameau de chalets de bergers dans un alpage | Ales Krivec | non indiqué | https://unsplash.com/photos/JnZGbOKqJfU |
| `alpage-vache.webp` | Vache dans un alpage, des sommets au loin | Ales Krivec | non indiqué | https://unsplash.com/photos/Eb-noaTwHiU |
| `salle-claire.webp` | Grande table en bois dans une pièce claire | Clay Banks | Roxbury, NY, USA | https://unsplash.com/photos/urH155LONWs |
