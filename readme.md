<!DOCTYPE html>
<html>
<head>
  <title>Moon Orbiting Earth</title>
</head>
<body>
  <canvas id="canvas" width="800" height="800"></canvas>

  <script>
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    const earthRadius = 100;
    const moonRadius = 30;
    let angle = 0;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const earthX = canvas.width / 2;
      const earthY = canvas.height / 2;

      const moonX = earthX + 150 * Math.cos(angle);
      const moonY = earthY + 150 * Math.sin(angle);

      // Draw Earth
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthRadius, 0, 2 * Math.PI);
      ctx.fillStyle = 'blue';
      ctx.fill();

      // Draw Moon
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonRadius, 0, 2 * Math.PI);
      ctx.fillStyle = 'gray';
      ctx.fill();

      angle += 0.01; // Increase the angle to make the moon orbit
      requestAnimationFrame(draw);
    }

    draw();
  </script>
</body>
</html>
