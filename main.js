// Main application logic will go here

// Function to request necessary permissions
async function requestPermissions() {
  // Request Camera Permission
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    // Stop the tracks immediately after getting permission to free up the camera
    stream.getTracks().forEach(track => track.stop());
    console.log('Permissão de câmera concedida.');
  } catch (err) {
    console.error("Erro ao solicitar permissão de câmera: ", err);
    alert('A permissão da câmera é necessária para a experiência de AR. Por favor, habilite nas configurações do seu navegador.');
  }

  // Request Geolocation Permission
  try {
    await new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocalização não é suportada por este navegador.'));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Permissão de geolocalização concedida.', position);
          resolve(position);
        },
        (error) => {
          reject(error);
        }
      );
    });
  } catch (err) {
    console.error("Erro ao solicitar permissão de geolocalização: ", err);
    alert('A permissão de geolocalização é necessária. Por favor, habilite nas configurações do seu navegador.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  requestPermissions();

  const shootButton = document.getElementById('shoot-button');
  if (shootButton) {
    shootButton.addEventListener('click', () => {
      console.log('Disparo efetuado!');
      // Logic to handle the shot will be added here
    });
  }
});
