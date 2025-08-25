/*
 * GPS Manager component for A-Frame.
 *
 * Manages the user's GPS location, checks if they are within a defined
 * game area, and emits events based on their position.
 */
AFRAME.registerComponent('gps-manager', {
  schema: {
    center: { type: 'vec2' }, // Center of the game area {lat, lon}
    radius: { type: 'number' }  // Radius of the game area in meters
  },

  init: function () {
    this.inBounds = null; // Use null to indicate initial unknown state
    this.watchId = null;

    // Haversine distance calculation
    this.haversineDistance = function (coords1, coords2) {
      const R = 6371e3; // Earth's radius in meters
      const lat1 = coords1.x * Math.PI / 180;
      const lat2 = coords2.x * Math.PI / 180;
      const deltaLat = (coords2.x - coords1.x) * Math.PI / 180;
      const deltaLon = (coords2.y - coords1.y) * Math.PI / 180;

      const a = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
                Math.cos(lat1) * Math.cos(lat2) *
                Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

      return R * c; // in meters
    };

    const onPositionUpdate = (position) => {
      const currentPos = { x: position.coords.latitude, y: position.coords.longitude };
      const distance = this.haversineDistance(this.data.center, currentPos);

      const wasInBounds = this.inBounds;
      this.inBounds = distance <= this.data.radius;

      // Emit event only when the state changes
      if (this.inBounds && wasInBounds === false) {
        this.el.emit('user-in-bounds');
        console.log("User entered the game area.");
      } else if (!this.inBounds && (wasInBounds === true || wasInBounds === null)) {
        this.el.emit('user-out-of-bounds');
        console.log("User left the game area.");
      }
    };

    const onPositionError = (err) => {
      console.error(`GPS Error (${err.code}): ${err.message}`);
    };

    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by this browser.");
      return;
    }

    this.watchId = navigator.geolocation.watchPosition(
      onPositionUpdate,
      onPositionError,
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  },

  remove: function () {
    if (this.watchId) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }
});
