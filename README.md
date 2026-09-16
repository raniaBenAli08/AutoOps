\# AutoOps



\*\*Plateforme DevOps intelligente pour la détection et la remédiation automatique des incidents dans les pipelines CI/CD\*\*



\## Description



AutoOps est un projet personnel DevOps/Cloud qui vise à automatiser la détection, la classification et la remédiation des incidents de déploiement.



L'objectif est de réduire le \*\*MTTR\*\* (Mean Time To Recovery) en détectant automatiquement les problèmes (échec de health check, erreurs de base de données, conteneur en échec, etc.) et en déclenchant des actions correctives (rollback, redémarrage, alerte...).



\## Stack technique



\- \*\*Application\*\* : Node.js + Express

\- \*\*Conteneurisation\*\* : Docker + Docker Compose

\- \*\*CI/CD\*\* : GitHub Actions

\- \*\*Monitoring\*\* : Prometheus + Grafana (en cours)

\- \*\*Environnement\*\* : Windows + WSL2 (Ubuntu)



\## Fonctionnalités actuelles



\- \[x] Application Node.js avec endpoint `/health`

\- \[x] Conteneurisation Docker

\- \[x] Pipeline CI/CD GitHub Actions (build automatique)

\- \[ ] Monitoring avec Prometheus + Grafana

\- \[ ] Moteur de classification et remédiation automatique

\- \[ ] Historique des incidents

\- \[ ] Dashboard



\## Démarrage rapide



```bash

\# Cloner le projet

git clone https://github.com/raniaBenAli08/AutoOps.git

cd AutoOps



\# Lancer l'application

docker compose up --build

