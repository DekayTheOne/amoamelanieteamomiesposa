
const dailyContent = [
  { frase: "Cuanto mas días pasan, más te amo, significas todo para mi mi amada Melanie. Gracias por estar en mi vida un dia mas",  imagen: "imagenes/dia1.jpg",  colorFondo: "#F3E7DA", colorParticulas: "#C98C8C" },
  { frase: "Siempre digo que eres el amor de mi vida pero siento que con lo breve que es una vida lo mejor que puedo decir es que eres el amorcito de mi alma, algo que jamás dejará de existir",  imagen: "imagenes/dia2.jpg",  colorFondo: "#F5E1E6", colorParticulas: "#D69AAE" },
  { frase: "Quiero escribir muchos versos sobre ti pero siempre que al final sea un poema que acabe diciendo 'y este es el ejemplo perfecto de lo que es el amor'",  imagen: "imagenes/dia3.jpg",  colorFondo: "#EFE3EF", colorParticulas: "#B79ACB" },
  { frase: "Me encanta recordar las veces que fuimos a los zoológicos, sentía que eramos una pareja de recién casados disfrutando su vida, algún dia lo seremos y es algo que me motiva mucho a seguir esforzandome<3",  imagen: "imagenes/dia4.jpg",  colorFondo: "#F6E9DE", colorParticulas: "#D8A97C" },
  { frase: "28 DE JULIO, los días pasan rápido y sigo deseando tanto poder estar a tu lado y verte sonreir mientras te beso o te abrazo, me pongo a llorar pensando en lo hermoso que será volver a hacerlo, te amo tanto mi preciosita angelita<3 Eres lo mejor que la vida me pudo dar",  imagen: "imagenes/dia5.jpg",  colorFondo: "#F0E6DC", colorParticulas: "#C79E86" },
  { frase: "Al volver nos esperan tantas aventuras y planes, pero sobretodo mas nochecitas juntos, nochecitas en las que vamos a dormir juntitos abrazaditos hasta despertar y seguir con nuestro hermoso dia y vida juntos; deseo tanto poder volver a tocar tus manos o tu cintura, te amo con una locura muy inmensa mi melicita hermosa. Soñemos con la gran vida que tenemos juntos por delante!",  imagen: "imagenes/dia6.jpg",  colorFondo: "#F7E3E3", colorParticulas: "#DB8F8F" },
  { frase: "La distancia me esta haciendo darme cuenta que escucharte decirme amor directamente de tus labios a mis oídos con esa cercanía me hace mucha falta, me dan ganas de escucharte y darte tantos besos que nuestros cuerpos parezcan que son uno solo, te amo mucho Melanie, enserio te necesito. Te amo te amo te amo te amo te amo",  imagen: "imagenes/dia7.jpg",  colorFondo: "#EDE6F1", colorParticulas: "#A997C4" },
  { frase: "Mirando la luna me doy cuenta que es la misma que ves tu, es lo mas bonito del mundo saber que podemos compartir algo asi también, pronto ambos la veremos juntitos pensando en lo felices que somos juntos, te amo mi preciosita bebé angelita bella<3",  imagen: "imagenes/dia8.jpg",  colorFondo: "#F4E9DF", colorParticulas: "#CBA26E" },
  { frase: "No es necesario esperar a otra vida como se dice para que todo llegue a funcionar, yo me haré cargo de que todo funcione en esta vida, junto a ti, contigo y en todas las demás. No habrá vida que no pasemos juntos. Feliz dia de la novia<3",  imagen: "imagenes/dia9.jpg",  colorFondo: "#F6E0E5", colorParticulas: "#D48CA4" },
  { frase: "Verte y escucharte reir hace que se me olviden todos los problemas que puedo llegar a tener, todas mis preocupaciones o miedos. Meli, en tu carita veo mi vida entera, realmente te ves como mi futuro, como un paraíso. Es increíble lo mucho que brillas, quiero acercarme a tu luz, alcanzarte aunque seas una estrella, no me importa si me caigo, voy a luchar con todas mis fuerzas por estar siempre con mi angelita<3", imagen: "imagenes/dia10.jpg", colorFondo: "#EFE9DD", colorParticulas: "#BFA76F" },
  { frase: "Me encuentro pensando en nuestro futuro viajecito a Ayachucho, espero que haga friecito porque voy a querer que durmamos juntos arropados todas esas noches de nuestro viaje. Me da una emoción tremenda que mi primera vez conociendo algo fuera de Lima sea contigo mi bella angelita:3", imagen: "imagenes/dia11.jpg", colorFondo: "#F1E2EC", colorParticulas: "#C293B4" },
  { frase: "Voy a darte el amor verdadero que mereces. Gracias por enseñarme que la vida tiene colores muy bonitos Melanie, gracias por lo que tenemos y lo que tendremos mi amor!", imagen: "imagenes/dia12.jpg", colorFondo: "#F5E6DA", colorParticulas: "#D2A374" },
  { frase: "Quiero ser tu primera sonrisa de la mañana y tu ultima risa de la noche, te amo Melanie, gracias por estar leyendo esto un dia mas!<3", imagen: "imagenes/dia13.jpg", colorFondo: "#F7E1DC", colorParticulas: "#DD9679" },
  { frase: "Un verano caluroso en España, los días siguen pasando y cada dia te extraño más, quiero que sepas que el dia de hoy me desperté con ganas de besarte toda la cara y todo tu cuerpo (no importa cuando leas esto)", imagen: "imagenes/dia14.jpg", colorFondo: "#EEE4EF", colorParticulas: "#B191C4" },
  { frase: "Las comiditas que nos esperan cuando llegue también son algo que me emociona porque siempre que comemos juntos grabamos videítos de reacción y viéndolos ahora me hacen llorar un poco de lo valiosos que son momentos asi, en el futuro ¿nuestro hijo vería esos videos? Seria tan bonito saludarlo, lo haremos mucho mas seguido cuando esté ahi<3 Desde aquí le digo, tus padres te saludan y te aman mucho", imagen: "imagenes/dia15.jpg", colorFondo: "#F3E8DC", colorParticulas: "#C8A276" },
  { frase: "Eres mi algodoncito de azúcar porque te gusta el rosita<3. Eres tan dulce como uno y tan suave que hasta eres irreal, necesito sentir otra vez lo bello que es tomar tu mano y darte la calidez de un abrazo. Mi melicita es mi razón de vivir a diario, te amo mi bella reina<3", imagen: "imagenes/dia16.jpg", colorFondo: "#F6E2E8", colorParticulas: "#D890A8" },
  { frase: "Cuando llegue Halloween será increíble amor! Vamos a disfrazarnos y salir a lugares juntitos ese dia, me dan tantas ganas de que llegue el dia para pasarlo tan bonito como sé que lo haremos<3. Haremos que este Halloween sea un dia que recordemos toda nuestra vida porque fue nuestro primero juntos y haciendo match de disfraces<3", imagen: "imagenes/dia17.jpg", colorFondo: "#EBE6F0", colorParticulas: "#A798C6" },
  { frase: "Pienso en la primera nochecita que pasaremos cuando llegue que emoción no puede sserhjskdfhksdjkfs ya quiero estar en camita durmiendo contigo dándote muchos besitos y el amor que tanto mereces y te quiero dar. Quiero que ambos nos veamos por la mañana y sonriamos, quiero despertar con mi futura esposa diciendo que me ama mientras la hago sentir como el diamante que es<3", imagen: "imagenes/dia18.jpg", colorFondo: "#F4EADF", colorParticulas: "#CCA372" },
  { frase: "Cuando vuelva voy a buscar trabajito para tener el dinero mas que suficiente par nuestras salidas, voy a esforzarme para que viajemos incluso a algún otro lugarcito juntos, quiero dar todo de mi siendo el hombre que tanto deseas que sea. Gracias por estar aquí Melanie, gracias por el amor por los planes y la vida, eres mi vida<3", imagen: "imagenes/dia19.jpg", colorFondo: "#F7E2E4", colorParticulas: "#DB8F97" },
  { frase: "Amorcito, seremos unos padres excelentes, quiero que ambos criemos a un bebe y lo hagamos crecer para que sea una gran persona. Quiero ir a sus reuniones del colegio y también jugar con él, quiero hacer que nuestro futuro hijito crezca viendo lo que es el amor. Sé que lo lograremos, vamos a ser unos padres excelentes mi bella damiselita:3 (hazme papá)", imagen: "imagenes/dia20.jpg", colorFondo: "#EFE7DC", colorParticulas: "#C1A470" },
  { frase: "TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMOOOOOOO. Cuando vuelva seremos novios y tendremos una relacion tan hermosa que me harán dar ganas de acabar pronto la universidad para poder casarme contigo, nuestra boda será tan linda, con musica que nosotros escojamos y luego nos esperan viajes, fotos, besos y muhco mucho amor por ese dia y TODA LA VIDAA TE AMO MELANIE TE AMO MUCHO MI HERMOSA BELLA PRECIOSA REINA MI ANGELITA:333 MI AMOOOR TE AMO DEMASIADO TE AMO TE AMO TE AMO TE AMO ENSERIO TE AMO TE AMOOOOOO", imagen: "imagenes/dia21.jpg", colorFondo: "#F2E1EA", colorParticulas: "#C48FB0" },
  { frase: "Ya queda poquiisisisisisisisisimo amoooor, gracias por haber estado leyendo mis mensajitos desde el inicio, te amo demasiado, tanto que enserio quiero darte una vida entera y las que siguen. Ojalá después de la muerte existe alguna otra cosa porque estaré ahi para buscarte y contar lo perfecta que era la persona con la que me casé y pasé el resto de mis días. Te amo muchísimo mi dulcesita, eres la mejor de todos los tiempos:33333333", imagen: "imagenes/dia22.jpg", colorFondo: "#F5E7DB", colorParticulas: "#D1A575" },
  { frase: "Tengo demasiadas ganas de verte, quedan pocas horas!!! Quedan muy pocas horas y por fin estaremos juntos otra vez. Seguro que te lo he estado diciendo a lo largo del dia pero estoy tan emocionadoo de poder volver a tocarte, besarte y abrazarte. Gracias por estar ahi, por haber estado conmigo todos estos días, espero que lo que llegué a mostrarte de cuenquita te haya gyustado mucho mi amorcito, nos esperan días hermosos allá en Perú", imagen: "imagenes/dia23.jpg", colorFondo: "#F8E1DE", colorParticulas: "#E0917E" },
  { frase: "¿Sabes la emoción que me genera saber que en pocos días podré declarar mi amor y eternizar mi amor siendo tu novio? Si algún dia dejo de serlo será porque nos vamos a casar! Gracias por haberme acompañado en todo este viaje mi cielito, te amo con la locura de mil universos. Estoy llornado mientras escribo esto porque sé que quedan pocas horas para volver a sentir el calor de tu piel, tus manos y lo suave de tus labios. Gracias mi Melanie, eres mi preciosa mujer, futura esposa y madre de mis hijos.Volveré de mi viaje dándote la relación oficial más hermosa de todos los tiempos, TE AMOOOOO OJALÁ PODER VIVIR ETERNAMENTE PARA CONTARLE A TODA LA HISTORIA LA PERFECCIÓN DE MI MUJER, TE AMO TE AMO TE AMO TE AMO TE AMO TE AMO TE AMOOOOOOO. Nos vemos mi angelita bella bonita preciosita, mi diamantita y bella linda bebé! (te amo muchísimo Melanie)", imagen: "imagenes/dia24.jpg", colorFondo: "#b1908c", colorParticulas: "#af334c" },
];

function getTargetDate() {
  const now = new Date();
  let year = now.getFullYear();
  const candidate = new Date(`${year}-08-17T04:00:00-05:00`);
  if (candidate.getTime() <= now.getTime()) year += 1;
  return new Date(`${year}-08-17T04:00:00-05:00`);
}

const targetDate = getTargetDate();
const startDate = new Date(targetDate);
startDate.setDate(startDate.getDate() - 24); 


const dayNumberEl   = document.getElementById('dayNumber');
const dailyImageEl  = document.getElementById('dailyImage');
const dailyPhraseEl = document.getElementById('dailyPhrase');
const rootStyle     = document.documentElement.style;

let currentDayIndex = -1; 

function getDayIndex() {
  const now = new Date();
  const diffMs = now.getTime() - startDate.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  return Math.min(Math.max(diffDays, 0), dailyContent.length - 1);
}

function applyDailyContent() {
  const idx = getDayIndex();
  if (idx === currentDayIndex) return; 
  currentDayIndex = idx;

  const day = dailyContent[idx];

  dayNumberEl.textContent = idx + 1;
  dailyPhraseEl.textContent = day.frase;
  dailyImageEl.src = day.imagen;
  dailyImageEl.alt = `Recuerdo del día ${idx + 1}`;

  rootStyle.setProperty('--bg-color', day.colorFondo);
  rootStyle.setProperty('--particle-color', day.colorParticulas);


  if (window.updateParticleColor) window.updateParticleColor(day.colorParticulas);
}

const elDays    = document.getElementById('cd-days');
const elHours   = document.getElementById('cd-hours');
const elMinutes = document.getElementById('cd-minutes');
const elSeconds = document.getElementById('cd-seconds');

function pad(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  const now = new Date();
  let diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    elDays.textContent = '00';
    elHours.textContent = '00';
    elMinutes.textContent = '00';
    elSeconds.textContent = '00';
    return;
  }

  const days    = Math.floor(diff / 86400000);
  diff -= days * 86400000;
  const hours   = Math.floor(diff / 3600000);
  diff -= hours * 3600000;
  const minutes = Math.floor(diff / 60000);
  diff -= minutes * 60000;
  const seconds = Math.floor(diff / 1000);

  elDays.textContent    = pad(days);
  elHours.textContent   = pad(hours);
  elMinutes.textContent = pad(minutes);
  elSeconds.textContent = pad(seconds);
}

function tick() {
  updateCountdown();
  applyDailyContent();
}

tick();
setInterval(tick, 1000);

(function particleEngine() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let width, height, particles = [];
  let particleColor = dailyContent[Math.max(getDayIndex(), 0)].colorParticulas;

  const mouse = { x: -9999, y: -9999 };
  const PARTICLE_COUNT = 34;
  const SHAPES = ['heart', 'petal'];

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = rect.width;
    height = canvas.height = rect.height;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function makeParticle() {
    return {
      x: rand(0, width),
      y: rand(-height, 0),
      size: rand(8, 18),
      speedY: rand(0.35, 0.9),
      driftAmp: rand(10, 40),
      driftSpeed: rand(0.4, 1.1),
      driftPhase: rand(0, Math.PI * 2),
      rotation: rand(0, Math.PI * 2),
      rotationSpeed: rand(-0.01, 0.01),
      opacity: rand(0.45, 0.9),
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    };
  }

  function initParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, makeParticle);
  }

  function drawHeart(p) {
    const s = p.size / 16;
    ctx.beginPath();
    ctx.moveTo(0, 4 * s);
    ctx.bezierCurveTo(-8 * s, -6 * s, -16 * s, 3 * s, 0, 14 * s);
    ctx.bezierCurveTo(16 * s, 3 * s, 8 * s, -6 * s, 0, 4 * s);
    ctx.fill();
  }

  function drawPetal(p) {
    const s = p.size / 16;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function step(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = hexToRgba(particleColor, 1);

    for (const p of particles) {

      p.y += p.speedY;
      const drift = Math.sin(time * 0.001 * p.driftSpeed + p.driftPhase) * p.driftAmp * 0.02;
      p.x += drift;
      p.rotation += p.rotationSpeed;

      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      const influence = 90;
      if (dist < influence) {
        const force = (1 - dist / influence) * 1.6;
        p.x += (dx / (dist || 1)) * force;
        p.y += (dy / (dist || 1)) * force * 0.4;
      }
      if (p.y > height + 20) {
        Object.assign(p, makeParticle(), { y: -20 });
      }
      if (p.x < -30) p.x = width + 30;
      if (p.x > width + 30) p.x = -30;

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      if (p.shape === 'heart') drawHeart(p); else drawPetal(p);
      ctx.restore();
    }

    requestAnimationFrame(step);
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }


  window.updateParticleColor = function (color) {
    particleColor = color;
  };

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener('resize', resize);

  resize();
  initParticles();
  requestAnimationFrame(step);
})();
