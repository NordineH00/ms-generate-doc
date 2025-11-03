# ------------------------------
# Étape 1 : Build du projet TypeScript
# ------------------------------
FROM node:20-alpine AS builder

# Crée le répertoire de travail
WORKDIR /app

# Copie les fichiers de dépendances
COPY package*.json ./

# Installe toutes les dépendances
RUN npm ci

# Copie le code source
COPY . .

# Compile le projet TypeScript en JavaScript
RUN npm run build


# ------------------------------
# Étape 2 : Image finale légère pour exécution
# ------------------------------
FROM node:20-alpine AS runner

WORKDIR /app

# Copie uniquement les fichiers nécessaires au runtime
COPY package*.json ./
RUN npm ci --omit=dev

# Copie les fichiers compilés depuis le builder
COPY --from=builder /app/dist ./dist


# Variables d'environnement par défaut
ENV NODE_ENV=production
ENV NATS_URL=nats://nats:4222
ENV MONGO_DB=mongodb://root:root@mongo:27017/docgen?authSource=admin

# Commande de démarrage
CMD ["node", "dist/main.js"]
