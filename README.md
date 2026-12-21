<p align="center">
  <a href="https://souma974.github.io/todown/"><img src="images/todown.svg" width="100%" alt="TODOWN pour Windows 64 bits — Liens, vidéos, torrents. Une seule fenêtre."></a>
</p>

<p align="center">
  <strong>Collez plusieurs liens, choisissez le format de vos vidéos et suivez chaque transfert.</strong>
</p>

<p align="center">
  <a href="https://github.com/souma974/todown/releases/download/v0.2.0/TODOWN-Setup.exe"><img src="images/download.svg" width="304" alt="Télécharger TODOWN pour Windows 64 bits"></a>
  <br>
  <sub>Version 0.2.0 · Windows x64 · EXE · 7,3 Mo · Signé par SOUMA (certificat privé)</sub>
</p>

<p align="center">
  <a href="README.en.md">English</a> ·
  <a href="https://souma974.github.io/todown/#demo">▶ Démo Pinterest</a> ·
  <a href="https://souma974.github.io/todown/#apercu">Visite interactive</a> ·
  <a href="#installation">Installation</a> ·
  <a href="https://github.com/souma974/todown/releases">Versions</a> ·
  <a href="https://github.com/souma974/todown/issues/new">Signaler un problème</a>
</p>

## Télécharger une vidéo Pinterest de A à Z

[![Lire la vidéo de démonstration de TODOWN, du lien Pinterest au MP4](video/pinterest.png)](https://souma974.github.io/todown/#demo)

**[▶ Regarder la démo · 1 min 05](https://souma974.github.io/todown/#demo)** · [Télécharger le MP4](https://souma974.github.io/todown/video/pinterest.mp4)

Suivez un téléchargement réel, du choix des outils à la vérification de l’image et du son. La vidéo utilise une voix de synthèse française et propose des sous-titres français et anglais. Le lecteur permet de passer directement à chaque étape.

**Nouveau dans la version 0.2.0** · Ouvrez **Réglages → Général → Langue** pour passer du français à l’anglais. TODOWN mémorise ce choix.

## Vos téléchargements en un coup d’œil

Sélectionnez un fichier à gauche pour afficher sa progression, son débit et le temps restant à droite. Filtrez les transferts en pause ou en erreur pour retrouver ceux qui demandent votre attention.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/downloads-dark.png">
  <img src="images/downloads-light.png" alt="Liste des transferts et fiche du fichier sélectionné dans TODOWN">
</picture>

| Vous voulez… | Dans TODOWN |
| --- | --- |
| Récupérer plusieurs fichiers | Collez un texte dans **Capture de liens**, vérifiez les disponibilités et sélectionnez les fichiers à garder. |
| Choisir la qualité d’une vidéo | Collez un lien Pinterest, YouTube, TikTok ou Facebook. Choisissez parmi les formats proposés pour cette vidéo. |
| Télécharger un torrent | Ouvrez un fichier `.torrent` ou ajoutez un lien magnet. |
| Économiser la bande passante | Fixez une limite de débit, mettez un transfert en pause et reprenez-le si le serveur le permet. |
| Retrouver un fichier terminé | Ouvrez son dossier depuis la notification de fin de téléchargement. |

### Explorer l’interface

<details>
<summary><strong>Capture de liens</strong> · Vérification et sélection des liens</summary>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/capture-dark.png">
  <img src="images/capture-light.png" alt="Vérification et sélection des liens dans TODOWN">
</picture>
</details>

<details>
<summary><strong>Choix du format vidéo</strong> · Qualité, durée et taille estimée</summary>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/format-dark.png">
  <img src="images/format-light.png" alt="Qualité, durée et taille estimée dans TODOWN">
</picture>
</details>

<details>
<summary><strong>Réglages</strong> · Thème et dossier de destination</summary>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/settings-dark.png">
  <img src="images/settings-light.png" alt="Thème et dossier de destination dans TODOWN">
</picture>
</details>

Les captures utilisent des données de démonstration. [Comparer les modes clair et sombre sur le site](https://souma974.github.io/todown/#apercu).

## Installation

1. [Téléchargez TODOWN-Setup.exe](https://github.com/souma974/todown/releases/download/v0.2.0/TODOWN-Setup.exe) depuis la [version 0.2.0](https://github.com/souma974/todown/releases/tag/v0.2.0).
2. Vérifiez le fichier avant de l’ouvrir. Le certificat SOUMA est émis par une autorité privée. Windows peut afficher un avertissement si cette autorité n’est pas reconnue sur votre ordinateur.
3. Lancez l’assistant, puis choisissez la langue et le dossier dans **Réglages → Général**.

<details>
<summary><strong>Vérifier l’empreinte SHA‑256 de la version 0.2.0</strong></summary>

Dans le dossier du fichier téléchargé, ouvrez PowerShell et exécutez la commande suivante.

```powershell
Get-FileHash .\TODOWN-Setup.exe -Algorithm SHA256
```

Le résultat doit correspondre à l’[empreinte publiée avec cette version](https://github.com/souma974/todown/releases/download/v0.2.0/SHA256SUMS.txt).

```text
e8d144c1faa78d24237baa3ec5aee8a24629fff07070eae5edff693f3d8f1eb0
```

</details>

## Première vidéo

Dans **Réglages → Vidéos en ligne**, installez **yt-dlp** si nécessaire. **FFmpeg** permet de réunir des pistes audio et vidéo séparées et de convertir l’audio en MP3.

Dans **Capture de liens**, collez l’adresse d’une vidéo que vous êtes autorisé à télécharger. Cliquez sur **Analyser les liens**, sélectionnez le format puis **Télécharger**. Les formats disponibles dépendent de la source.

## Besoin d’aide ?

Consultez les [questions fréquentes](https://souma974.github.io/todown/#faq) ou [ouvrez un ticket](https://github.com/souma974/todown/issues/new) en précisant les versions de Windows et de TODOWN, les étapes et le message d’erreur. Masquez vos données personnelles et vos liens privés.

Ce dépôt regroupe le site de présentation et les versions Windows de TODOWN. Le code source de l’application n’y est pas publié.
