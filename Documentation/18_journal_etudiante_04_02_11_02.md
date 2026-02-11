# Journal de projet (point de vue d'etudiante)

Ce document resume tout ce que nous avons construit, en deux sessions: `04.02` (premiere moitie des taches) et `11.02` (deuxieme moitie des taches).

## 04.02 - Premiere moitie des taches

Pendant cette premiere partie, j'ai surtout pose les fondations techniques du projet.

1. J'ai structure le repository avec des dossiers clairs (`frontend/`, `backend/`, `tools/`, `shared/`) et j'ai defini des contrats JSON partages pour les frames de choregraphie et les soumissions de runs.
2. J'ai monte le backend FastAPI avec des routes modulaires (`auth`, `songs`, `runs`, `leaderboard`, `health`), des schemas Pydantic, une configuration environnement (`pydantic-settings`) et des tests pytest.
3. J'ai initialise le frontend avec React + Vite + TypeScript, en ajoutant une base d'UI, la gestion des variables d'environnement et une configuration TypeScript stricte.
4. J'ai mis en place la qualite de code: ESLint/Prettier pour le frontend, Ruff/Black pour le backend, scripts de verification, et un `.gitignore` racine propre.
5. J'ai configure une CI GitHub Actions avec deux jobs (`backend` et `frontend`) pour automatiser lint, format-check, tests et build.
6. J'ai implemente la gestion du flux webcam cote frontend avec un hook dedie (permissions + cycle de vie) et un composant de preview reutilisable.
7. J'ai ajoute l'overlay de pose en temps reel avec MediaPipe (inference, rendu canvas, filtre de visibilite, boucle `requestAnimationFrame`, FPS/latence, mode miroir, logs de performance).
8. J'ai corrige des problemes TypeScript de nullabilite dans la boucle live, puis j'ai ajoute les tests frontend dans la CI et ignore `frontend/tsconfig.tsbuildinfo`.
9. J'ai cree les premiers outils de preprocessing/validation (`preprocess_choreography.py`, `validate_choreography_json.py`), ajoute les dependances (`jsonschema`), un exemple JSON valide et la documentation d'usage.

## 11.02 - Deuxieme moitie des taches

Dans cette deuxieme partie, j'ai transforme la base technique en boucle de gameplay complete.

1. J'ai construit les fondations du moteur de scoring: types de domaine, vecteurs articulaire ponderes, utilitaires vectoriels, similarite cosinus, confidence gating, smoothing temporel, jugements (`Perfect`, `Good`, `Miss`), combo/score, et tests Vitest.
2. J'ai integre le scoring en live dans le flux pose, avec un adaptateur landmarks MediaPipe -> moteur de score, une source de choregraphie de reference stub et l'affichage des metriques (`Judgment`, `Score`, `Combo`, `Similarity`).
3. J'ai remplace l'etat statique du jeu par une vraie machine d'etats (transitions pures), ajoute l'orchestration gameplay (countdown, phase de jeu, resultat), les boutons `Start Round` / `Reset` et les bornes de session de scoring.
4. J'ai introduit une source de choregraphie specifique a la musique: contrats de piste/frames/etapes, piste salsa de pratique, normalisation temporelle, interpolation de frames et recherche d'etape active.
5. J'ai relie la duree des rounds aux metadonnees de choregraphie (au lieu d'une constante fixe) et j'ai affiche le coaching d'etapes en direct dans l'UI.
6. J'ai ajoute un outil de profilage de dataset (`profile_dance_simulation_dataset.py`) pour etudier les donnees Kaggle, avec `kagglehub` et `pandas` dans les dependances.
7. J'ai integre un panneau video de reference dans l'application pour pratiquer la choregraphie, avec layout cote-a-cote (video + camera/scoring), configuration Vite pour servir `Dances/` et styles responsives.
8. J'ai complete l'experience avec l'autoplay de la video au lancement d'un round et son arret/reset hors phase active.

## Bilan personnel

En tant qu'etudiante, j'ai appris a avancer par couches: d'abord des contrats solides et une architecture propre, puis la vision ordinateur en temps reel, ensuite la logique metier (scoring + etats), et enfin l'experience utilisateur (coaching + video + orchestration complete). Le projet est passe d'un squelette technique a un prototype de jeu de danse coherent, testable et evolutif.
