# Exercice React : Gérer un Formulaire avec `useReducer`

Bienvenue dans cet exercice ! L'objectif est de vous familiariser avec le hook `useReducer` en l'utilisant pour gérer l'état d'un formulaire de connexion.

Toutes les instructions nécessaires sont affichées directement sur la page de l'application et dans les commentaires du fichier `src/App.jsx`.

## Objectif

Vous allez implémenter la logique d'un formulaire de connexion qui doit gérer plusieurs états : les valeurs des champs, l'état de chargement (pendant une fausse requête réseau), les messages d'erreur, et l'état de connexion de l'utilisateur.

## Pour commencer

1.  **Lancez le projet** :
    ```bash
    npm install
    npm run dev
    ```

2.  **Ouvrez le projet** :
    Ouvrez votre navigateur à l'adresse indiquée par Vite (généralement `http://localhost:5173`). Vous verrez le formulaire de base et les instructions détaillées.

3.  **Modifiez le code** :
    Ouvrez le fichier `src/App.jsx` dans votre éditeur de code et suivez les commentaires `// TODO` pour compléter l'exercice.

## Étapes de l'exercice

Les étapes principales que vous devrez suivre sont :

1.  **Définir l'état initial** (`initialState`) qui représentera tous les états possibles de votre formulaire.
2.  **Créer la fonction `reducer`** (`loginReducer`) qui contiendra toute la logique de mise à jour de l'état en fonction des actions reçues.
3.  **Initialiser le hook `useReducer`** dans le composant `App` pour obtenir le `state` et la fonction `dispatch`.
4.  **Connecter le JSX** au `state` et à `dispatch` pour que l'interface utilisateur soit interactive et reflète l'état actuel.

Bon courage !