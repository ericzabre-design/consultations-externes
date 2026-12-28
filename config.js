/*
  RÉGLAGES DE LA VERSION DE TEST
  ------------------------------
  Modifiez uniquement le texte entre les guillemets, puis enregistrez.
  Laissez les guillemets vides "" pour ne pas utiliser un réglage.
*/
window.CONFIG = {
  // Nom affiché en haut de l'application
  etablissement: "CHU de Yopougon",

  // Adresse e-mail qui reçoit les retours des testeurs (bouton « Envoyer par e-mail »)
  email: "ericzabre@gmail.com",

  // Numéro WhatsApp qui reçoit les retours, avec l'indicatif pays, sans espace ni +
  // Exemple pour la Côte d'Ivoire : "2250707774092"
  whatsapp: "",

  // Lien d'un formulaire en ligne (Google Forms, Microsoft Forms...), facultatif
  // Il doit commencer par https://
  formulaire: "",

  // BASE PARTAGÉE FIREBASE (voir le guide, partie « Base partagée »)
  // Recopiez ici les 6 valeurs données par la console Firebase.
  // Tant que ces lignes restent vides, chaque navigateur garde ses propres données.
  firebase: {
    apiKey: "AIzaSyD3sXYxUdaDLxMavkyaaqHWG-ImrEhLk0I",
    authDomain: "appli-consultations-externes.firebaseapp.com",
    projectId: "appli-consultations-externes",
    storageBucket: "appli-consultations-externes.firebasestorage.app",
    messagingSenderId: "75281475284",
    appId: "1:75281475284:web:db16b8c5046c239e8bbd41"
  }
};
