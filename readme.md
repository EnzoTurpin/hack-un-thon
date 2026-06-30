# TechCorp FinBot — Guide de déploiement

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et démarré
- [Node.js](https://nodejs.org/) (v18+) et npm installés

---

## 1. Démarrer les containers

Depuis la racine du projet :

```bash
docker compose up -d
```

Cela démarre deux services :
- **ollama** sur le port `11434` — serveur de modèles
- **triton** sur les ports `8000` / `8001` / `8002` — serveur d'inférence

---

## 2. Créer le modèle custom (une seule fois)

Cette étape télécharge le modèle de base `phi3.5` (~2 Go) et crée le modèle `techcorp-phi3-fin` à partir du `Modelfile` :

```bash
docker compose exec ollama bash /setup_ollama.sh
```

Vérifier que le modèle est bien créé :

```bash
docker compose exec ollama ollama list
```

`techcorp-phi3-fin:latest` doit apparaître dans la liste.

---

## 3. Lancer l'interface web

```bash
cd interface-web-chat
npm install
npm run dev
```

L'interface est accessible sur [http://localhost:5173](http://localhost:5173).

---

## Configuration du backend

Le fichier `interface-web-chat/.env` contrôle quel backend est utilisé :

```env
# Choisir le backend : "ollama" ou "triton"
VITE_INFERENCE_BACKEND=triton
```

| Valeur | Description |
|--------|-------------|
| `triton` | Passe par Triton Inference Server (défaut) |
| `ollama` | Appelle Ollama directement, plus simple |

> Après avoir modifié le `.env`, relancer `npm run dev`.

---

## Architecture

```
docker compose up -d
        │
        ├── ollama (port 11434)
        │       └── modèle techcorp-phi3-fin (Phi-3.5 + system prompt finance)
        │
        └── triton (port 8000)
                └── model_repository/phi35_financial
                        └── appelle ollama via HTTP interne

interface-web-chat (npm run dev → port 5173)
        └── proxy Vite → triton:8000 ou ollama:11434
```

---

## Commandes utiles

```bash
# Voir les logs Triton en temps réel
docker compose logs triton -f

# Tester le modèle en ligne de commande
docker compose exec ollama ollama run techcorp-phi3-fin "Qu'est-ce que le CAC 40 ?"

# Tester l'API Triton directement
curl http://localhost:8000/v2/models/phi35_financial

# Arrêter tous les containers
docker compose down
```
