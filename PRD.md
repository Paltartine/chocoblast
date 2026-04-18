# Chocoblast Application PRD

## Original Problem Statement
Application permettant d'ajouter un \"chocoblast\" pour une personne donnée. L'application doit pouvoir permettre de visualiser les chocoblasts dans l'ordre de création et de supprimer / valider un chocoblast comme effectué.

**Mise à jour**: Système d'authentification ajouté - seul l'admin peut supprimer/valider.

**Context**: Un \"chocoblast\" est un système de punition amusant en entreprise - si une personne laisse son PC déverrouillé, une autre personne peut la \"chocoblaster\" et la victime doit ramener des chocolats.

## User Personas
- **Visiteurs (tout le monde)**: Peuvent ajouter et visualiser les chocoblasts
- **Admin**: Peut en plus valider et supprimer les chocoblasts

## Core Requirements (Static)
1. ✅ Ajouter un chocoblast (nom + date automatique)
2. ✅ Visualiser les chocoblasts dans l'ordre de création
3. ✅ Supprimer un chocoblast (admin uniquement)
4. ✅ Valider/marquer un chocoblast comme effectué (admin uniquement)
5. ✅ Authentification admin

## What's Been Implemented (Jan 2026)
- **Backend**: FastAPI avec MongoDB + Auth JWT
  - POST /api/chocoblasts - Créer (public)
  - GET /api/chocoblasts - Lister (public)
  - PUT /api/chocoblasts/{id} - Valider (admin)
  - DELETE /api/chocoblasts/{id} - Supprimer (admin)
  - POST /api/auth/login - Connexion admin
  - POST /api/auth/logout - Déconnexion
  - GET /api/auth/me - Info utilisateur
- **Frontend**: React avec design Neo-Brutalist
  - Mode visiteur vs admin
  - Dialog de connexion
  - Contrôles conditionnels (checkbox/delete)
  - Toast notifications
- **Auth**: JWT httpOnly cookies, admin en dur dans BD

## Admin Credentials
- Email: admin@chocoblast.com
- Password: ChocoBoss2024!

## Tech Stack
- Backend: FastAPI, MongoDB (Motor), JWT, bcrypt
- Frontend: React, Tailwind CSS, Shadcn UI
- Fonts: Outfit (headings), Manrope (body)

## Prioritized Backlog

### P0 (Critical) - DONE
- Toutes les fonctionnalités core + authentification

### P1 (Next)
- Ajouter un commentaire/raison pour chaque chocoblast
- Filtres (voir seulement en attente / validés)

### P2 (Future)
- Statistiques par personne
- Classement des \"victimes\"
- Export des données