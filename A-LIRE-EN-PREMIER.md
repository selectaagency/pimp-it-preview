# PIMP IT — état du projet & propositions (V1)

> Fiche de reprise, mise à jour le 26 novembre 2026.
> Projet indépendant du site Studio Dumora. Ici : boutique + configurateur de personnalisation.

## 1. Ce qui existe déjà

- Dossier : `~/Sites/pimp-it/` — HTML/CSS/JS pur, aucun framework, s'ouvre en double-cliquant `index.html`.
- `index.html` : accueil, shop, configurateur, page projet/devis, pied de page.
- `css/pimp.css` : toute la direction artistique.
- `js/garments.js` : les dessins des produits (t-shirt, sweat, casquette, tote) et les visuels PIMP IT.
- `js/pimp.js` : le catalogue (tableau `PRODUCTS`) et toute la logique du configurateur.
- `apercus/` : captures d'écran pour montrer le rendu.
- Les images de produits sont **dessinées** (SVG). Ce sont des placeholders : de vraies photos éditoriales les remplaceront.

## 2. Structure proposée

Quatre rubriques, pas une de plus :

| Rubrique | Contenu | But |
|---|---|---|
| **SHOP** | Créations PIMP IT, filtres textile / accessoires / objets | Acheter une pièce finie |
| **CUSTOMIZE** | Le configurateur | Créer sa pièce en 6 étapes |
| **YOUR PROJECT** | Mon support + devis grandes quantités | Les cas hors configurateur |
| **CONTACT** | Formulaire, Instagram, délais | Rassurer |

Pages techniques à prévoir en plus : panier, commande, confirmation, livraison/retours, CGV, mentions légales, confidentialité.

Parcours configurateur (celui de la maquette) :
1. Support → 2. Couleur du support → 3. Taille → 4. Visuel (import ou création PIMP IT) → 5. Couleur du flex → 6. Placement (glisser, taille, angle, recto/verso) → Panier.

## 3. Direction artistique

Le mélange tient sur une règle simple : **Zara pour la structure, Pimp My Ride pour les accents.**

- Mise en page : blanc, grille large, filets fins, beaucoup d'air, typographie Archivo en très gros et très serré, libellés en petites capitales espacées.
- Accents « Pimp » : le mot-symbole en dégradé chrome, les flammes, l'étoile, l'éclair, un noir profond, l'argent. Utilisés **par touche** : le titre, un badge, un visuel de produit, jamais un fond entier.
- Interdits : dégradés arc-en-ciel, flammes partout, textures métal en fond de page, polices script.
- Animations : seulement le glissement du visuel, les survols, le bandeau. Rien qui ralentisse.
- À venir : les vraies photos (portrait, éditorial) feront 80 % de l'effet. Le noir et blanc très contrasté est le plus sûr.

## 4. Le configurateur : ce qui est faisable

| Fonction | V1 | Remarque |
|---|---|---|
| Support + couleur + taille | Oui | Simple et solide |
| Import d'un visuel (PNG, JPG, SVG) | Oui | 10 Mo max, détection de résolution |
| Déplacer / agrandir / pivoter | Oui | Déjà dans la maquette |
| Une seule couleur de flex | Oui | C'est la technique réelle |
| Plusieurs couleurs / calques | V2 | Une couleur = un passage, donc un prix |
| Ajout de texte + polices | Oui (V2 pour le choix de polices) | Le texte doit être converti en tracés |
| Recto / verso / manche | Oui, 2 à 3 zones | Selon le support |
| Aperçu 3D | Non | Cher, lourd, et n'apporte rien de plus qu'un bon 2D |
| Fichier de production | **Oui, obligatoire** | PNG 300 dpi + fiche JSON (position, cm, couleur) archivés avec la commande |

Trois limites à dire clairement au client, dès le configurateur :
- le flex découpé ne fait **qu'un aplat** : pas de photo, pas de dégradé, pas de nuance ;
- les traits plus fins que ~1,5 mm ne tiennent pas à la découpe ;
- l'aperçu à l'écran est **indicatif** : c'est l'atelier qui valide avant production.

## 5. Technique : trois options

| Option | Coût indicatif | Pour | Contre |
|---|---|---|---|
| **A. Shopify + app de personnalisation** (Zakeke, Customily, Inkybay) + thème sur mesure | 36 €/mois + 20 à 40 €/mois d'app + 12 €/an de domaine | Paiement, stock, livraison, back-office, mobile : tout est prêt. Mise en ligne rapide. | Les apps imposent leur interface ; on les habille mais on ne les réécrit pas. |
| **B. WooCommerce + plugin** (Fancy Product Designer) | ~10 €/mois d'hébergement + 60 à 100 €/an | Plus de contrôle, moins cher à long terme. | Maintenance, mises à jour, sécurité : à porter. |
| **C. Tout sur mesure** (site statique + Stripe + configurateur maison) | hébergement gratuit, Stripe ~1,5 % + 0,25 € | DA et expérience 100 % à nous, aucune limite. | Pas de back-office, pas de stock, chaque commande se gère à la main. |

**Recommandation : A pour la V1, C pour le configurateur si l'app bride le rendu.** C'est exactement ce qui a été fait sur SELECTA (app Merch branchée sur Shopify : on garde la caisse de Shopify, on garde la DA du site).

## 6. Découpage V1 / V2

**V1 — boutique qui vend (2 à 3 semaines de travail)**
- Thème sur mesure reprenant cette maquette : accueil, shop, fiche produit, panier.
- Configurateur avec support, couleur, taille, import, placement, couleur de flex, recto/verso.
- Fiche de production archivée avec chaque commande.
- Pages projet + devis (formulaire vers e-mail).
- Photos des 6 à 10 premiers produits.

**V2 — quand les premières commandes passent**
- Texte + polices, plusieurs zones, plusieurs couleurs.
- Compte client, suivi de commande, codes promo.
- Configurateur maison intégré si besoin.
- Avis clients, Instagram feed, newsletter.

## 7. Ce qu'il me faut pour continuer

1. Le vrai logo (ou on garde le mot-symbole chrome).
2. 3 à 6 photos de produits, même au téléphone, pour caler le style.
3. La liste réelle des supports vendus, avec prix et tailles.
4. Délais de fabrication et zones de livraison.
5. Le statut juridique (micro-entreprise ? SIRET ?) pour les mentions légales.
6. Décision : Shopify (option A) ou site sur mesure (option C).

## 8. Le « lab » à la Nike en 3D : possible, mais pas pour cette échelle

Techniquement, oui : un modèle 3D du vêtement (fichier `.glb`) + le visuel appliqué en texture + three.js dans le navigateur. C'est exactement ce que fait Nike By You.

Ce qu'il faut vraiment :
- un modèle 3D par support (acheté 80 à 250 €, ou modélisé) ;
- une zone d'impression calée sur le modèle (UV) pour que le visuel suive les plis ;
- un rendu qui reste fluide sur téléphone ;
- et le fichier de production, lui, reste plat : la 3D ne sert qu'à montrer.

Coût réaliste : 1 500 à 3 000 € et 2 à 4 semaines. Pour 5 commandes par mois, ça ne se rembourse jamais.

**Le compromis qui donne 90 % de l'effet pour 0 €** : de vraies photos du support (à plat, lumière douce, face + dos), le visuel incrusté par-dessus avec une ombre légère et un léger flou de tissu. C'est d'ailleurs ce que fait Nike : leurs visuels de lab sont des photos très bien éclairées, pas de la 3D temps réel.

Décision : on garde le configurateur 2D, et on passe en « rendu photo » dès qu'il y a des photos des vrais supports. La 3D reste une option V3 si la marque décolle.

## 9. Coûts réels à 5 commandes par mois

| Solution | Abonnement | Coût fixe par commande | Remarque |
|---|---|---|---|
| Shopify Basic | 36 €/mois | 7,20 € | Complet, mais disproportionné |
| **Shopify Starter** | **5 €/mois** | **1,00 €** | Panier, paiement, stock et commandes gérés par Shopify, site gardé à nous |
| Site sur mesure + Stripe | 0 €/mois | ~1,5 % + 0,25 € (≈ 0,90 € sur 40 €) | Le moins cher, mais stock et e-mails à la main |
| Big Cartel gratuit | 0 € | — | 5 produits max, pas de configurateur |

Recommandation : **Shopify Starter à 5 €/mois**. On garde la DA et le configurateur maison, et le paiement, les e-mails et le suivi des commandes sont gérés. Si le volume reste vraiment anecdotique, Stripe en direct fait tomber l'abonnement à zéro.

À ajouter dans tous les cas : domaine ~12 €/an, et les frais Stripe/Shopify Payments (1,5 % + 0,25 € par carte européenne).

## 10. Couleurs de flex

Les couleurs sont gérées dans `js/pimp.js`, tableau `FLEX_COLORS` : `stock: true` ou `false`. Une couleur épuisée s'affiche barrée et n'est plus sélectionnable. C'est la seule ligne à modifier quand le stock change.

## 11. La page catalogue (`shop.html`)

Page séparée du configurateur, faite pour **acheter les designs déjà existants** et pour **donner des idées**.

- En-tête éditorial + filtres collants (Tout / T-shirts / Sweats / Casquettes / Tote bags).
- Grille de 12 créations. Un clic ouvre la **fiche produit** : couleur, taille, prix, ajout au panier, et un bouton « Personnaliser ce design ».
- « Personnaliser ce design » renvoie au configurateur **avec le motif et le support déjà chargés** (`index.html?design=flame&support=hoodie#customize`).
- Section « Ce qui arrive » : trois pistes non produites, pour montrer la direction.
- Section « Une idée de design ? » : renvoi vers le formulaire projet.
- Le panier est partagé entre les pages (mémorisé dans le navigateur). Il compte les articles mais **ne passe pas encore commande** : c'est le branchement Stripe / Shopify qui reste à faire.

## 12. Ajouter ou modifier une création

Tout est dans `js/catalog.js`, tableau `PRODUCTS`. Un bloc = une pièce :

```js
{
  ref: 'PIMP-TEE-13',            // référence unique
  name: 'Chrome Flammes',        // nom affiché
  price: 34,                     // prix en euros
  cat: 'textile',                // textile | accessoire
  support: 'tee',                // tee | hoodie | cap | tote
  color: '#111112',              // couleur du support
  print: 'flame',                // flame | tribal | star | bolt | typo
  printColor: '#EDEEF0',         // couleur du flex
  badge: 'Nouveau',              // ou ''
  desc: '…',                     // texte de la fiche
  colors: ['#111112', '#FFFFFF'] // coloris proposés dans la fiche
}
```

Les motifs sont dans `js/garments.js`, objet `PRINTS`. Pour un vrai design, on remplacera le dessin SVG par un fichier vectoriel fourni.

## 13. Ce qui reste à brancher

1. Les vrais designs (fichiers vectoriels) à la place des motifs de démonstration.
2. Les photos de produits.
3. Le paiement : Shopify Starter (5 €/mois) ou Stripe en direct.
4. Le panier complet (page panier + frais de port + confirmation).
5. Les pages livraison, retours, CGV, mentions légales, confidentialité.
