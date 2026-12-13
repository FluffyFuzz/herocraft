# HeroCraft

> Créateur de personnage de style RPG, avec aperçu 3D, réalisé dans le cadre du cours **Introduction au développement Web**.

## Présentation du projet

HeroCraft est un site web de création de personnage inspiré des jeux vidéo de rôle (RPG), comme Skyrim. L'utilisateur choisit une classe, donne une identité à son héros, répartit des points de compétence et définit son alignement moral. Pendant ce temps, son personnage s'affiche en 3D et tourne sur lui-même au centre de la page.

L'interface reprend l'ambiance des menus de jeux de rôle : fond sombre, bordures dorées et police médiévale Cinzel.

## Fonctionnalités

### 1. Identité du personnage
- **Classe** : Guerrier, Magicien, Assassin, Nain ou Elfe. Chaque classe a son propre modèle 3D, son arme et ses statistiques de base.
- **Prénom et nom**, **sexe** et **ville de naissance**. Les villes sont regroupées par nations fictives (State of Oclana, Brautan Commonwealth, Yamada kyōwakoku, Veríssimo República, Royaume de Pubreau).
- **Background / histoire** : zone de texte libre pour inventer le passé du personnage.

### 2. Répartition des points de statistiques
- Le joueur dispose de **30 points** à répartir entre 7 statistiques : Charme, Résistance magique, Résistance physique, Éloquence, Agilité, Chance et Intelligence (de 0 à 8 chacune).
- Il peut aussi acheter **4 capacités spéciales** : pickpocket, crochetage, escalade et parler avec les animaux.
- Le coût d'une capacité **dépend de la classe** (6 points par défaut, avec des rabais selon la classe). Par exemple, le crochetage ne coûte que 3 points à l'Assassin.
- Le compteur de points se met à jour en direct, et un message d'erreur s'affiche si le joueur dépense plus de points qu'il n'en a.
- Changer de classe remet les points à zéro.

### 3. Statistiques fixes selon la classe
Le panneau du bas affiche les statistiques qui dépendent uniquement de la classe choisie : arme, points d'XP, mana, faim, soif, points de vie, discrétion, dégâts magiques, dégâts au corps-à-corps et dégâts à distance. Les valeurs s'affichent sous forme de **jauges** dont la largeur correspond au pourcentage.

| Classe | Arme | Points forts |
|--|--|--|
| Guerrier | Épée, bouclier | Points de vie, corps-à-corps |
| Magicien | Baguette magique | Mana, dégâts magiques |
| Assassin | Dague, sarbacane | Discrétion, corps-à-corps, distance |
| Nain | Hache de guerre | Points de vie, corps-à-corps |
| Elfe | Arc | Dégâts à distance, discrétion |

### 4. Alignement moral
Le bouton **« Choisir l'alignement »** ouvre un panneau avec 5 curseurs :
- Mal intentionné ↔ Bien intentionné
- Égoïste ↔ Altruiste
- Corrompu ↔ Intègre
- Agressif ↔ Passif
- Désobéit à la loi ↔ Obéit à la loi

À partir de ces valeurs, le site calcule un alignement (**Cruel, Fourbe, Neutre, Vertueux** ou **Héroïque**) et l'illustre par une image qui change en direct.

### 5. Aperçu 3D du personnage
- Le modèle 3D (format `.fbx`, avec textures `.tga`) de la classe choisie est chargé avec Three.js.
- Le personnage est centré automatiquement, la caméra s'ajuste à sa taille, et il tourne sur lui-même en continu.
- L'affichage s'adapte quand on redimensionne la fenêtre.

### 6. Impression / sauvegarde
Un bouton permet d'**imprimer la fiche du personnage** ou de la **sauvegarder en PDF** grâce à la fonction d'impression du navigateur.

## Technologies utilisées

| Technologie | Description |
|--|--|
| HTML | Structure de la page : formulaires et balises  pour les statistiques. |
| CSS | Mise en page avec CSS Grid et Flexbox, variables CSS, dégradés et police Google Fonts Cinzel. |
| JavaScript | Logique du site : calcul des points, statistiques par classe, alignement, événements ddEventListener et modules import. |
| WebGL | Technologie du navigateur qui affiche la 3D grâce à la carte graphique. Three.js l'utilise via WebGLRenderer. |
| Three.js| Bibliothèque JavaScript permettant de créer et d'afficher des scènes 3D dans une page web. Chargée par CDN avec une import map. |
| Git / GitHub | Gestion des versions et travail d'équipe. |

## Architecture du projet

```
herocraft
├── index.html                   # Page principale (formulaires, panneaux de stats, zone 3D)
├── README.md
├── css/
│   └── style.css                # Thème visuel et mise en page
├── js/
│   ├── main.js                  # Scène 3D Three.js : chargement et rotation du modèle
│   └── stat.js                  # Logique : points, capacités, stats par classe, alignement
└── assets/
    ├── img/                     # Images de l'alignement moral
    ├── troll_warlord/           # Modèle 3D du Guerrier
    ├── spectre/                 # Modèle 3D du Magicien
    ├── phantom_assassin_base/   # Modèle 3D de l'Assassin
    ├── zuus/                    # Modèle 3D du Nain
    └── keeper_of_the_light/     # Modèle 3D de l'Elfe
```

### Fonctionnement du code
- **`main.js`** crée la scène, la caméra, les lumières et le moteur de rendu. Quand l'utilisateur change de classe, la fonction `chargerPersonnage()` charge le fichier `.fbx` correspondant, retire l'ancien modèle, puis centre le nouveau. La boucle `animate()` le fait tourner.
- **`stat.js`** contient les données du jeu sous forme de tableaux : `statMatrix` (statistiques de chaque classe), `gearArray` (armes) et `skillMatrix` (coût des capacités selon la classe). Des écouteurs d'événements recalculent les points restants et l'alignement à chaque modification.

## Lancer le projet

### En local
Le site utilise des modules JavaScript et charge des fichiers 3D. Il doit donc être ouvert avec un **serveur local** : un simple double-clic sur `index.html` ne suffit pas.

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/FluffyFuzz/herocraft.git
   ```
2. Ouvrir le dossier dans **VSCodium** et lancer l'extension **Live Preview** (clic droit sur `index.html` → *Show Preview*).
3. Une connexion Internet est nécessaire pour charger Three.js et la police depuis leur CDN.

### En ligne
Le site est aussi accessible directement via GitHub grâce son service d'hébergement gratuit : [Herocraft](https://fluffyfuzz.github.io/herocraft/)

## Difficultés rencontrées
- **Charger des modèles 3D** au format FBX avec leurs textures TGA, et les centrer correctement dans la scène.
- **Organiser la mise en page** de plusieurs panneaux (formulaire, aperçu 3D, statistiques, alignement) avec CSS Grid et Flexbox.
- **Travailler à plusieurs** sur le même dépôt GitHub.

## Améliorations possibles
- Améliorer la lisibilité, notamment dans l'aperçu global de la page (zoom 100%) et l'impact des alignement moral
- Utiliser les animations incluses dans les modèles 3D (marche, attaque…)
- Sauvegarder le personnage dans le navigateur localStorage.
- Alléger les modèles 3D (format `.glb` compressé) pour accélérer le chargement.
- Rendre le site *responsive* pour les téléphones et tablettes.

## Crédits
- Modèles 3D des personnages : héros du jeu [Dota 2](https://www.dota2.com/workshop/requirements) (Valve), utilisés uniquement dans un cadre scolaire et non commercial.
- Bibliothèque 3D : [Three.js](https://threejs.org).
- Police : [Cinzel](https://fonts.google.com/specimen/Cinzel) (Google Fonts).

## Auteurs
- Alec GERMAIN (GERA10080400)
- Anil RAMATOLA (RAMA01029900)
- Octave ROUFFAUD (ROUO16090500)
- William COMSEL (COMW07080700)