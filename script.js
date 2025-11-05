
      let musicPlaying = false;
      let currentTheme = 0;
      const themes = [
        {
          bg: `radial-gradient(circle at 20% 80%, rgba(255, 182, 193, 0.3) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(173, 216, 230, 0.3) 0%, transparent 50%),
                     radial-gradient(circle at 40% 40%, rgba(255, 218, 185, 0.2) 0%, transparent 50%),
                     linear-gradient(135deg, #FFB6C1 0%, #FFE4E1 25%, #E0BBE4 50%, #B4E7FF 75%, #FFDAB9 100%)`,
          border: "#FFB6C1",
        },
        {
          bg: `radial-gradient(circle at 20% 80%, rgba(255, 223, 186, 0.4) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(255, 182, 193, 0.4) 0%, transparent 50%),
                     linear-gradient(135deg, #FFA07A 0%, #FFB6C1 25%, #DDA0DD 50%, #F0E68C 75%, #FFE4B5 100%)`,
          border: "#FFA07A",
        },
        {
          bg: `radial-gradient(circle at 20% 80%, rgba(152, 216, 200, 0.3) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(180, 231, 255, 0.3) 0%, transparent 50%),
                     linear-gradient(135deg, #98D8C8 0%, #B4E7FF 25%, #DCD6F7 50%, #F6C6EA 75%, #FFF5BA 100%)`,
          border: "#98D8C8",
        },
      ];

      function startCelebration() {
        document.getElementById("welcomeSection").style.display = "none";
        document.getElementById("cakeSection").style.display = "block";
        playMusic();
        createConfetti();
        addSprinkles();
      }

      function addSprinkles() {
        const layers = document.querySelectorAll(".cake-layer");
        layers.forEach((layer) => {
          for (let i = 0; i < 10; i++) {
            const sprinkle = document.createElement("div");
            sprinkle.className = "sprinkles";
            sprinkle.style.left = Math.random() * 100 + "%";
            sprinkle.style.top = Math.random() * 100 + "%";
            sprinkle.style.background = [
              "#FF1493",
              "#FFD700",
              "#00CED1",
              "#FF6347",
            ][Math.floor(Math.random() * 4)];
            layer.appendChild(sprinkle);
          }
        });
      }

      function blowCandle() {
        const flame = document.getElementById("flame");
        const cakeSection = document.getElementById("cakeSection");
        const mainSection = document.getElementById("mainSection");

        flame.style.animation = "fadeOut 0.5s forwards";
        setTimeout(() => {
          flame.style.display = "none";
        }, 500);

        setTimeout(() => {
          cakeSection.style.display = "none";
          mainSection.style.display = "block";
          createMassiveConfetti();
          createFireworks();
        }, 1000);
      }

      function createConfetti() {
        for (let i = 0; i < 60; i++) {
          setTimeout(() => {
            const confetti = document.createElement("div");
            confetti.className = "confetti";
            confetti.style.left = Math.random() * 100 + "%";
            confetti.style.animationDelay = Math.random() * 4 + "s";
            confetti.style.animationDuration = Math.random() * 3 + 3 + "s";
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 8000);
          }, i * 100);
        }
      }

      function moreConfetti() {
        createMassiveConfetti();
      }

      function createMassiveConfetti() {
        for (let i = 0; i < 120; i++) {
          const confetti = document.createElement("div");
          confetti.className = "confetti";
          confetti.style.left = Math.random() * 100 + "%";
          confetti.style.animationDelay = Math.random() * 2 + "s";
          confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
          confetti.style.width = Math.random() * 10 + 8 + "px";
          confetti.style.height = confetti.style.width;
          document.body.appendChild(confetti);

          setTimeout(() => confetti.remove(), 6000);
        }
      }

      function createFireworks() {
        const colors = [
          "#FF69B4",
          "#FFD700",
          "#00CED1",
          "#FF6347",
          "#98D8C8",
          "#FFA07A",
        ];

        for (let i = 0; i < 8; i++) {
          setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.5;

            for (let j = 0; j < 25; j++) {
              const firework = document.createElement("div");
              firework.className = "firework";
              firework.style.left = x + "px";
              firework.style.top = y + "px";
              firework.style.background =
                colors[Math.floor(Math.random() * colors.length)];

              const angle = (Math.PI * 2 * j) / 25;
              const velocity = 50 + Math.random() * 60;
              firework.style.setProperty(
                "--tx",
                Math.cos(angle) * velocity + "px"
              );
              firework.style.setProperty(
                "--ty",
                Math.sin(angle) * velocity + "px"
              );

              document.body.appendChild(firework);

              setTimeout(() => firework.remove(), 1000);
            }
          }, i * 400);
        }
      }

      function popBalloon(balloon) {
        balloon.style.animation = "explode 0.5s forwards";
        setTimeout(() => {
          balloon.style.display = "none";
          createConfetti();
        }, 500);
      }

      function spinPhoto() {
        const frame = document.querySelector(".photo-frame");
        frame.style.transition = "transform 1s";
        frame.style.transform = "scale(1.2) rotate(720deg)";
        createConfetti();
        setTimeout(() => {
          frame.style.transform = "scale(1) rotate(0deg)";
        }, 1000);
      }

      function changeTheme() {
        currentTheme = (currentTheme + 1) % themes.length;
        const theme = themes[currentTheme];
        document.body.style.background = theme.bg;
        document.querySelector(".container").style.borderColor = theme.border;
        createConfetti();
      }

      function toggleMusic() {
        const music = document.getElementById("birthdaySong");
        const control = document.getElementById("musicControl");

        if (musicPlaying) {
          music.pause();
          control.innerHTML = "🔇";
        } else {
          music.play();
          control.innerHTML = "🎵";
        }
        musicPlaying = !musicPlaying;
      }

      function playMusic() {
        const music = document.getElementById("birthdaySong");
        const control = document.getElementById("musicControl");

        if (!musicPlaying) {
          music.play();
          control.innerHTML = "🎵";
          musicPlaying = true;
        }
      }
