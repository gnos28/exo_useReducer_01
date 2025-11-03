import './App.css';

// Exercice: Gérer un formulaire de connexion avec useReducer

// --- INSTRUCTIONS ---
// 1. État Initial: Définissez un `initialState` pour le formulaire.
//    Il doit contenir:
//    - username: '' (string)
//    - password: '' (string)
//    - isLoading: false (boolean)
//    - error: null (string|null)
//    - isLoggedIn: false (boolean)

// 2. Reducer: Créez une fonction `loginReducer(state, action)`.
//    Elle doit gérer les actions suivantes:
//    - 'FIELD_CHANGE': Met à jour `username` ou `password`.
//    - 'LOGIN': Passe `isLoading` à true et réinitialise `error`.
//    - 'SUCCESS': Passe `isLoggedIn` à true, `isLoading` à false, et vide les champs.
//    - 'ERROR': Passe `isLoading` à false, stocke un message dans `error`, et vide les champs.
//    - 'LOGOUT': Réinitialise l'état à `initialState`.

// 3. useReducer: Initialisez le state et la fonction dispatch en utilisant le hook `useReducer`.

// 4. Logique de Connexion:
//    - Dans `handleSubmit`, dispatchez l'action 'LOGIN'.
//    - Simulez un appel réseau avec setTimeout (1 seconde).
//    - Si username est "admin" et password est "password", dispatchez 'SUCCESS'.
//    - Sinon, dispatchez 'ERROR'.

// 5. JSX:
//    - Liez les champs `input` aux valeurs du state.
//    - Utilisez `dispatch` dans les `onChange` pour mettre à jour les champs.
//    - Affichez le message d'erreur s'il existe.
//    - Désactivez le bouton de connexion si `isLoading` est true.
//    - Affichez un message de bienvenue et un bouton "Se déconnecter" si `isLoggedIn` est true.

// TODO: Étape 1 - Définir l'état initial
const initialState = {};

// TODO: Étape 2 - Créer la fonction reducer
function loginReducer(state, action) {
  switch (action.type) {
    // Ajoutez les cas pour chaque action ici
    default:
      return state;
  }
}

function App() {
  // TODO: Étape 3 - Initialiser useReducer
  // const [state, dispatch] = ...

  // Simulez les valeurs du state pour que le JSX ne casse pas au début
  const { username, password, isLoading, error, isLoggedIn } = {
    username: '',
    password: '',
    isLoading: false,
    error: null,
    isLoggedIn: false,
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Étape 4 - Gérer la soumission du formulaire
  };

  const handleLogout = () => {
    // TODO: Gérer la déconnexion
  }

  return (
    <div className="App">
      <div className="login-container">
        {isLoggedIn ? (
          <div>
            <h1>Bienvenue, admin!</h1>
            <button onClick={handleLogout}>Se déconnecter</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h1>Connexion</h1>
            {error && <p className="error">{error}</p>}
            <div className="form-group">
              <label htmlFor="username">Utilisateur</label>
              <input
                type="text"
                id="username"
                value={username}
                // TODO: Étape 5 - Dispatcher l'action 'FIELD_CHANGE'
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                type="password"
                id="password"
                value={password}
                // TODO: Étape 5 - Dispatcher l'action 'FIELD_CHANGE'
              />
            </div>
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        )}
      </div>

      <div className="instructions">
        <h2>Instructions de l'exercice</h2>
        <ol>
          <li><strong>État Initial:</strong> Définissez un <code>initialState</code> pour le formulaire (username, password, isLoading, error, isLoggedIn).</li>
          <li><strong>Reducer:</strong> Créez la fonction <code>loginReducer</code> qui gère les actions : 'FIELD_CHANGE', 'LOGIN', 'SUCCESS', 'ERROR', 'LOGOUT'.</li>
          <li><strong>useReducer:</strong> Initialisez votre état et la fonction <code>dispatch</code> avec le hook <code>useReducer</code>.</li>
          <li><strong>Logique de Connexion:</strong> Implémentez la logique de connexion dans <code>handleSubmit</code> en utilisant <code>setTimeout</code> pour simuler un appel réseau.</li>
          <li><strong>Lier le JSX:</strong> Connectez les inputs et les boutons aux valeurs du state et à la fonction <code>dispatch</code>.</li>
        </ol>
        <p>Le nom d'utilisateur est <strong>admin</strong> et le mot de passe est <strong>password</strong>.</p>
        <p>Consultez les commentaires <code>// TODO</code> dans le fichier <code>src/App.jsx</code> pour commencer.</p>
      </div>
    </div>
  );
}

export default App;