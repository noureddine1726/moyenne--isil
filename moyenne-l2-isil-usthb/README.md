# 🎓 Calculateur de Moyenne - L2 ISIL USTHB S3

Application web moderne pour calculer la moyenne générale du Semestre 3 de Licence 2 ISIL à l'USTHB.

## ✨ Fonctionnalités

- **Interface moderne et élégante** avec animations fluides
- **Calcul automatique** de la moyenne générale pondérée
- **Sauvegarde automatique** des notes dans le navigateur
- **Statistiques détaillées** : note min/max, nombre de modules remplis
- **Statut de validation** : Admis / Rattrapage / Non admis
- **Design responsive** : fonctionne sur mobile, tablette et desktop
- **Raccourcis clavier** pour une utilisation rapide

## 📚 Modules inclus

L'application inclut tous les modules du Semestre 3 avec leurs coefficients officiels :

| Module | Coefficient |
|--------|-------------|
| Algorithmique et Structures de Données 2 | 6 |
| Programmation Orientée Objet | 5 |
| Architecture des Ordinateurs 2 | 4 |
| Bases de Données | 5 |
| Mathématiques 3 (Probabilités) | 4 |
| Théorie des Langages | 4 |
| Anglais Technique 3 | 2 |

**Total des coefficients : 30**

## 🚀 Utilisation

1. **Ouvrir l'application** : Double-cliquez sur `index.html`
2. **Entrer les notes** : Saisissez vos notes (0-20) pour chaque module
3. **Calculer** : Cliquez sur "Calculer la Moyenne" ou appuyez sur `Ctrl+Enter`
4. **Consulter les résultats** : Votre moyenne et les statistiques s'affichent automatiquement

### Raccourcis clavier

- `Ctrl/Cmd + Enter` : Calculer la moyenne
- `Ctrl/Cmd + R` : Réinitialiser le formulaire

## 📊 Interprétation des résultats

- **≥ 10/20** : ✓ Admis(e) - Vous validez le semestre
- **8-9.99/20** : ⚠ Rattrapage - Vous devez passer les rattrapages
- **< 8/20** : ✗ Non admis(e) - Le semestre n'est pas validé

## 💾 Sauvegarde des données

Vos notes sont automatiquement sauvegardées dans votre navigateur (localStorage). Vous pouvez fermer et rouvrir l'application sans perdre vos données.

## 🎨 Caractéristiques techniques

- **HTML5** pour la structure
- **CSS3** avec variables CSS et animations modernes
- **JavaScript Vanilla** (pas de dépendances)
- **Design System** complet avec tokens de couleur
- **Animations fluides** et micro-interactions
- **Responsive Design** avec Mobile-First

## 📱 Compatibilité

- ✅ Chrome / Edge (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Tous les navigateurs modernes

## ⚠️ Avertissement

Cet outil est fourni à titre **indicatif uniquement**. Les résultats affichés ne sont pas officiels. Veuillez toujours vérifier vos résultats auprès de votre administration universitaire.

## 📝 Notes

- Les notes doivent être comprises entre 0 et 20
- Vous pouvez entrer des décimales (ex: 15.5)
- Le calcul se fait automatiquement quand tous les modules sont remplis
- Vous pouvez calculer avec seulement quelques modules remplis

## 🔧 Personnalisation

Pour modifier les modules ou coefficients, éditez le fichier `script.js` :

```javascript
const modules = [
    { id: 'algo', name: 'Nom du module', coefficient: 6 },
    // Ajoutez ou modifiez les modules ici
];
```

## 📄 Licence

Ce projet est libre d'utilisation pour les étudiants de l'USTHB.

---

**Développé pour les étudiants de L2 ISIL - USTHB**

Bonne chance pour vos examens ! 🎯
