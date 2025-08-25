// Cole aqui o objeto firebaseConfig que você copiou do console
const firebaseConfig = {
  apiKey: "AIzaSyC8DE4F6mU9oyRw8cLU5vcfxOp5RxLcgHA",
  authDomain: "ghostbusters-ar-game.firebaseapp.com",
  projectId: "ghostbusters-ar-game",
  storageBucket: "ghostbusters-ar-game.firebasestorage.app",
  messagingSenderId: "4705887791",
  appId: "1:4705887791:web:a1a4e360fb9f8415be08da"
};

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);

// Exporta referências para os serviços que vamos usar
const auth = firebase.auth();
const db = firebase.firestore();