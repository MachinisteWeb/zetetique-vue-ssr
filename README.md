# Coup Critique #

Version : 1.0.3

NodeAtlas : 3.0.2

**For an international version of this README.md, [see below](#international-version).**



## Avant-propos ##

Ce dépôt contient le code source du site Coup Critique, sans les données. Le site est une application Vue avec rendu côté serveur, développée avec [NodeAtlas](https://node-atlas.js.org/).

Il peut vous servir d'inspiration pour créer vos propres sites !

Pour mieux comprendre l'architecture JavaScript du site, [vous pouvez lire cet article](https://blog.lesieur.name/structurer-le-javascript-de-son-site-avec-ou-sans-framework/).



## Lancer le site en local ##

Redis doit être installé et démarré sur la machine.

Les données du site doivent être présentes dans le dossier `../data/zetetique/`, à côté de ce dépôt. Ce dossier contient notamment les variations, les actualités, les comptes membres et `smtp.json`.

Installez ensuite les dépendances du projet. NodeAtlas 3.0.2 est déclaré dans `package.json` :

```bash
npm install
```

Puis lancez le serveur de développement :

```bash
npm start
```

Cette commande exécute `server.na`, qui démarre NodeAtlas avec `webconfig.json`.

Le site est accessible à l'adresse suivante :

- *http://localhost:7776/*

NodeAtlas 3.0.2 nécessite Node.js `^20.19.0`, `^22.13.0` ou `>= 24`.



## Mêmes fichiers, configuration différente ##

Vous pouvez lancer ce projet avec un autre fichier de configuration.

`webconfig.production.json` est déjà présent dans le dépôt. Il active le cache, HTTPS et les fichiers minifiés, pour le nom d'hôte `www.zetetique.wiki`.

Depuis la racine du dépôt :

```bash
npm run prod
```

Cette commande exécute `www.zetetique.wiki.na`, qui démarre NodeAtlas avec `webconfig.production.json`.

La connexion se fait sur la page `/espace-membres/` :

- *http://localhost:7776/espace-membres/*

Les comptes sont définis dans `../data/zetetique/data/users.json`. Le mot de passe y est stocké sous forme d'empreinte SHA-1.

Générez l'empreinte SHA-1 de votre mot de passe avec :

```bash
node sha1-generator.js "votre mot de passe"
```

Copiez la valeur affichée dans le champ `password` du compte concerné.

Vous pouvez aussi viser un autre webconfig, par exemple `webconfig.production.json` :

```bash
npx node-atlas --webconfig webconfig.production.json
```



## Exemple en ligne ##

Vous pouvez voir ce dépôt en fonctionnement à l'adresse : [https://www.zetetique.wiki/](https://www.zetetique.wiki/).



-----



## International Version ##

Version: 1.0.3

NodeAtlas: 3.0.2

### Overview ###

This repository contains the source code of the Coup Critique website, without the data. The website is a Vue application with server-side rendering, developed with [NodeAtlas](https://node-atlas.js.org/english/).

You can use it as inspiration to create your own websites!

To better understand the JavaScript architecture of the website, [you can read this article](https://blog.lesieur.name/structurer-le-javascript-de-son-site-avec-ou-sans-framework/).



### Run the website locally ###

Redis must be installed and running on the machine.

The website data must be present in the `../data/zetetique/` directory, next to this repository. This directory contains, among other things, the variations, the news, the member accounts, and `smtp.json`.

Then install the project dependencies. NodeAtlas 3.0.2 is declared in `package.json`:

```bash
npm install
```

Then start the development server:

```bash
npm start
```

This command runs `server.na`, which starts NodeAtlas with `webconfig.json`.

The website is available at the following address:

- *http://localhost:7776/*

NodeAtlas 3.0.2 requires Node.js `^20.19.0`, `^22.13.0`, or `>= 24`.



### Same files, different configuration ###

You can start this project with another configuration file.

`webconfig.production.json` is already present in the repository. It enables cache, HTTPS, and minified files, for the hostname `www.zetetique.wiki`.

From the repository root:

```bash
npm run prod
```

This command runs `www.zetetique.wiki.na`, which starts NodeAtlas with `webconfig.production.json`.

Sign-in is on the `/espace-membres/` page:

- *http://localhost:7776/espace-membres/*

Accounts are defined in `../data/zetetique/data/users.json`. The password is stored there as a SHA-1 fingerprint.

Generate the SHA-1 fingerprint of your password with:

```bash
node sha1-generator.js "your password"
```

Copy the printed value into the `password` field of the relevant account.

You can also target another webconfig, for example `webconfig.production.json`:

```bash
npx node-atlas --webconfig webconfig.production.json
```



### Online example ###

You can see this repository running at: [https://www.zetetique.wiki/](https://www.zetetique.wiki/).
