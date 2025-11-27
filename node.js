function registrar() {
      const usuario = document.getElementById("regUser").value;
      const pass = document.getElementById("regPass").value;

      // Guardar en localStorage
      localStorage.setItem(usuario, pass);

      document.getElementById("mensaje").innerText = "Usuario registrado de forma correcta";
    }

    function login() {
      const usuario = document.getElementById("logUser").value;
      const pass = document.getElementById("logPass").value;

      const passGuardada = localStorage.getItem(usuario);

      if (passGuardada === pass) {
        alert('¡Inicio de sesión exitoso!');
        window.location.href = 'home.html';
      } else {
        document.getElementById("mensaje").innerText = "Usuario o contraseña incorrectos";
      }
    }


    const lat = -34.6;   // Buenos Aires
    const lon = -58.4;
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            const temp = data.current_weather.temperature;
            const viento = data.current_weather.windspeed;
            document.getElementById("clima-text").innerHTML =
                ` Temp: ${temp}°C <br>  Viento: ${viento} km/h`;
        })
        .catch(err => {
            document.getElementById("clima-text").innerHTML =
                "Error al cargar";
        });