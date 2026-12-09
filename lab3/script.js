// simboličke konstante (parametri igre)

// dimenzije područja igre (Canvas) u pikselima, fiksne su i ne mijenjaju se s prozorom preglednika
const GAME_AREA_WIDTH = 900;
const GAME_AREA_HEIGHT = 600;

// palica -> brzina (px po frameu), dimenzije i početni položaj
const PADDLE_SPEED = 3;
const PADDLE_WIDTH = 150;
const PADDLE_HEIGHT = 20;
// y koordinata gornjeg ruba palice -> 10 px iznad dna Canvasa
const PADDLE_Y_OFFSET = GAME_AREA_HEIGHT - PADDLE_HEIGHT - 10;
// x koordinata lijevog ruba palice tako da je palica horizontalno centrirana
const PADDLE_X_OFFSET = GAME_AREA_WIDTH / 2 - PADDLE_WIDTH / 2;

// loptica -> radijus je pola stranice kvadrata (loptica je kvadrat 2*radijus x 2*radijus)
// prvo sam napravil da je okrugla pa mi se nije dalo mijenjati za kvadrat kad sam vidil da treba biti tako
const BALL_RADIUS = 10;
// početna brzina po osi (px po frameu)
const BALL_SPEED = 2;
// najveća dopuštena ukupna brzina loptice (duljina vektora brzine)
const BALL_MAX_SPEED = 4;
// koliko se razlike prodora po osima x i y smatra "pogotkom u kut" cigle (px)
const CORNER_TOLERANCE = 2;
// faktor ubrzanja loptice kad pogodi kut cigle (1.1 = +10%)
const BALL_CORNER_SPEEDUP = 1.1;
// najveći kut odbijanja od palice (60 stupnjeva u radijanima)
const MAX_BOUNCE_ANGLE = Math.PI / 3;
// početni položaj loptice -> središte palice, točno iznad njezina gornjeg ruba
const BALL_START_X = PADDLE_X_OFFSET + PADDLE_WIDTH / 2;
const BALL_START_Y = PADDLE_Y_OFFSET - BALL_RADIUS;

// cigle -> broj redaka i stupaca, dimenzije i razmaci
const BRICK_ROWS = 5;
const BRICK_COLUMNS = 10;
const BRICK_WIDTH = 60;
const BRICK_HEIGHT = 20;
// razmak između cigli
const BRICK_PADDING_HORIZONTAL = 30;
const BRICK_PADDING_VERTICAL = 15;
// udaljenost prvog retka cigli od gornjeg ruba Canvasa
const BRICK_OFFSET_TOP = 50;
// lijevi odmak tako da je cijeli blok cigli horizontalno centriran
const BRICK_OFFSET_LEFT =
  (GAME_AREA_WIDTH -
    BRICK_COLUMNS * BRICK_WIDTH -
    (BRICK_COLUMNS - 1) * BRICK_PADDING_HORIZONTAL) /
  2;
// boje redaka cigli (RGB vrijednosti iz zadatka) -> smeđa, crvena, ružičasta, zelena, žuta
const BRICK_COLORS = [
  "rgb(153, 51, 0)",
  "rgb(255, 0, 0)",
  "rgb(255, 153, 204)",
  "rgb(0, 255, 0)",
  "rgb(255, 255, 153)",
];

// klasa Paddle -> palica kojom ugrač upravlja

class Paddle {
  // konstruktor -> sprema položaj, dimenzije i brzinu palice
  constructor(pos_x, pos_y, width, height, speed) {
    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.width = width;
    this.height = height;
    this.speed = speed;
  }

  // crta palicu na Canvas
  draw(ctx) {
    // sprema trenutno stanje konteksta
    ctx.save();
    // boja ispune
    ctx.fillStyle = "white";
    // boja ruba
    ctx.strokeStyle = "black";
    // boja sjene (sjaja)
    ctx.shadowColor = "white";
    // jačina zamućenja sjene
    ctx.shadowBlur = 4;
    // ispuna pravokutnika
    ctx.fillRect(this.pos_x, this.pos_y, this.width, this.height);
    // rub pravokutnika
    ctx.strokeRect(this.pos_x, this.pos_y, this.width, this.height);
    // svijetli gornji rub
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.pos_x, this.pos_y);
    ctx.lineTo(this.pos_x + this.width, this.pos_y);
    ctx.stroke();
    // tamni donji rub
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.moveTo(this.pos_x, this.pos_y + this.height);
    ctx.lineTo(this.pos_x + this.width, this.pos_y + this.height);
    ctx.stroke();
    // vraća spremljeno stanje konteksta
    ctx.restore();
  }

  // pomiče palicu ulijevo ili udesno do granica Canvasa
  move(direction, game_area_width) {
    if (direction === "left" && this.pos_x > 0) {
      this.pos_x -= this.speed;
    } else if (
      direction === "right" &&
      this.pos_x < game_area_width - this.width
    ) {
      this.pos_x += this.speed;
    }
  }
}

// klasa Ball -> loptica prikazana kao mali kvadrat, zašto ne loptica :(

class Ball {
  // konstruktor -> sprema položaj središta, komponente brzine po osima i radijus (pola stranice kvadrata)
  constructor(pos_x, pos_y, speed_x, speed_y, radius) {
    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.speed_x = speed_x;
    this.speed_y = speed_y;
    this.radius = radius;
  }

  // crta lopticu kao bijeli kvadrat sa sjajem
  draw(ctx) {
    // sprema stanje konteksta
    ctx.save();
    // pomiče ishodište koordinata u središte loptice
    ctx.translate(this.pos_x, this.pos_y);
    ctx.fillStyle = "white";
    ctx.shadowColor = "white";
    ctx.shadowBlur = 4;
    // kvadrat se crta oko ishodišta (od -radius do +radius po obje osi)
    ctx.fillRect(
      this.radius * -1,
      this.radius * -1,
      this.radius * 2,
      this.radius * 2,
    );
    // svijetli gornji rub
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-this.radius, -this.radius);
    ctx.lineTo(this.radius, -this.radius);
    ctx.stroke();
    // tamni donji rub
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.moveTo(-this.radius, this.radius);
    ctx.lineTo(this.radius, this.radius);
    ctx.stroke();
    // vraća stanje konteksta
    ctx.restore();
  }

  // odbija lopticu od palice pod zadanim kutem (u radijanima), uz očuvanje ukupne brzine
  bounce(angle) {
    // ukupna brzina -> duljina vektora brzine
    const speed = Math.sqrt(this.speed_x ** 2 + this.speed_y ** 2);
    // vodoravna komponenta brzine
    this.speed_x = speed * Math.sin(angle);
    // okomita komponenta brzine (negativna jer loptica ide prema gore)
    this.speed_y = -speed * Math.cos(angle);
  }

  // pomiče lopticu za jedan korak animacije
  new_position() {
    this.pos_x += this.speed_x;
    this.pos_y += this.speed_y;
  }
}

// klasa Brick -> jedna cigla

class Brick {
  // konstruktor -> sprema položaj, dimenzije i boju cigle, is_destroyed označava je li cigla razbijena
  constructor(pos_x, pos_y, width, height, color) {
    this.pos_x = pos_x;
    this.pos_y = pos_y;
    this.width = width;
    this.height = height;
    this.color = color;
    this.is_destroyed = false;
  }

  // crta ciglu samo ako nije razbijena
  draw(ctx) {
    if (!this.is_destroyed) {
      ctx.save();
      ctx.fillStyle = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur = 4;
      ctx.fillRect(this.pos_x, this.pos_y, this.width, this.height);
      // svijetli gornji rub
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(this.pos_x, this.pos_y);
      ctx.lineTo(this.pos_x + this.width, this.pos_y);
      ctx.stroke();
      // tamni donji rub
      ctx.strokeStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.moveTo(this.pos_x, this.pos_y + this.height);
      ctx.lineTo(this.pos_x + this.width, this.pos_y + this.height);
      ctx.stroke();

      ctx.restore();
    }
  }
}

// klasa GameArea -> područje igre = Canvas

class GameArea {
  // konstruktor -> stvara Canvas element i umeće ga na početak <body>
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.canvas = document.createElement("canvas");
    document.body.insertBefore(this.canvas, document.body.childNodes[0]);
  }

  // postavlja dimenzije Canvasa, dohvaća 2D kontekst i boji pozadinu u crno
  draw() {
    this.canvas.id = "gameCanvas";
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    // kontekst za crtanje
    this.ctx = this.canvas.getContext("2d");
    this.ctx.fillStyle = "black";
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  // briše cijeli Canvas
  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
}

// klasa Game -> glavna klasa koja povezuje sve dijelove igre

class Game {
  // konstruktor -> stvara sve objekte igre i registrira listenere tipkovnice
  constructor() {
    // područje igre
    this.game_area = new GameArea(GAME_AREA_WIDTH, GAME_AREA_HEIGHT);
    // palica dolje u sredini
    this.paddle = new Paddle(
      PADDLE_X_OFFSET,
      PADDLE_Y_OFFSET,
      PADDLE_WIDTH,
      PADDLE_HEIGHT,
      PADDLE_SPEED,
    );
    // stanje igre -> "ready" (čeka SPACE), "running" (igra traje), "paused" (pauza), "over" (kraj)
    this.state = "ready";
    // trenutni bodovi
    this.score = 0;
    // najbolji rezultat pohranjen u localStorage (Web Storage API)
    this.high_score = Number(localStorage.getItem("high_score")) || 0;
    // stanje tipki za upravljanje palicom
    this.keys = {
      left: false,
      right: false,
    };
    // pritisak tipke -> aktivira pomicanje palice
    // strelica lijevo / 'a ili A' pomiče ulijevo, strelica desno / 'd ili D' udesno
    document.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        this.keys.left = true;
      }

      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        this.keys.right = true;
      }
    });
    // otpuštanje tipke -> zaustavlja pomicanje palice
    document.addEventListener("keyup", (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        this.keys.left = false;
      }

      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        this.keys.right = false;
      }
    });
    // Enter -> pauza
    document.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        this.pause();
      }
    });
    // loptica na središtu palice, nasumično lijevo-gore ili desno-gore pod kutem od 45 stupnjeva
    this.ball = new Ball(
      BALL_START_X,
      BALL_START_Y,
      Math.random() < 0.5 ? BALL_SPEED : -BALL_SPEED,
      -BALL_SPEED,
      BALL_RADIUS,
    );
    // polje cigli, popunjava se sa create_bricks()
    this.bricks = [];
    this.create_bricks();
    // početak igre -> tipka SPACE pokreće igru
    this.start_handler = (event) => {
      if (event.key === " ") {
        this.run();
      }
    };
    // ponovno pokretanje -> tipka R resetira igru
    this.restart_handler = (event) => {
      if (event.key === "r" || event.key === "R") {
        this.reset();
      }
    };
  }

  // stvara 50 cigli (BRICK_ROWS * BRICK_COLUMNS), svaki redak ima svoju boju
  create_bricks() {
    for (let r = 0; r < BRICK_ROWS; r++) {
      for (let c = 0; c < BRICK_COLUMNS; c++) {
        // x i y položaj cigle ovisi o stupcu/retku, veličini cigle i razmacima
        const brick_x =
          c * (BRICK_WIDTH + BRICK_PADDING_HORIZONTAL) + BRICK_OFFSET_LEFT;
        const brick_y =
          r * (BRICK_HEIGHT + BRICK_PADDING_VERTICAL) + BRICK_OFFSET_TOP;
        this.bricks.push(
          new Brick(
            brick_x,
            brick_y,
            BRICK_WIDTH,
            BRICK_HEIGHT,
            BRICK_COLORS[r],
          ),
        );
      }
    }
  }

  // provjerava sudar loptice i pravokutnika (palice ili cigle)
  // traži točku pravokutnika najbližu središtu loptice i provjerava je li udaljenost manja ili jeednaka radijusu
  check_collision(ball, rectangle) {
    const closest_x = Math.max(
      rectangle.pos_x,
      Math.min(ball.pos_x, rectangle.pos_x + rectangle.width),
    );
    const closest_y = Math.max(
      rectangle.pos_y,
      Math.min(ball.pos_y, rectangle.pos_y + rectangle.height),
    );
    const vx = ball.pos_x - closest_x;
    const vy = ball.pos_y - closest_y;
    const distance_squared = vx ** 2 + vy ** 2;
    if (distance_squared <= ball.radius ** 2) {
      return true;
    } else {
      return false;
    }
  }

  // računa kut odbijanja od palice -> što je loptica udaljenija od središta palice,
  // to je kut veći (do MAX_BOUNCE_ANGLE)
  calculate_bounce_paddle() {
    const paddle_center = this.paddle.pos_x + this.paddle.width / 2;
    const relative_intersect_x = this.ball.pos_x - paddle_center;
    // normalizacija na raspon [-1, 1]
    const normalized_intersect_x = Math.max(
      -1,
      Math.min(1, relative_intersect_x / (this.paddle.width / 2)),
    );
    return normalized_intersect_x * MAX_BOUNCE_ANGLE;
  }

  // sudar loptice i palice (samo kad loptica ide prema dolje)
  check_paddle_collision() {
    if (this.ball.speed_y > 0 && this.check_collision(this.ball, this.paddle)) {
      // postavlja lopticu točno na palicu da se ne "zaglavi" u njoj
      this.ball.pos_y = this.paddle.pos_y - this.ball.radius;
      const angle = this.calculate_bounce_paddle();
      this.ball.bounce(angle);
    }
  }

  // sudar loptice i cigli -> razbija ciglu, mijenja smjer/brzinu loptice i dodaje bod
  check_brick_collision() {
    for (const brick of this.bricks) {
      if (!brick.is_destroyed && this.check_collision(this.ball, brick)) {
        // dubina prodora loptice u ciglu po osi x i y (određuje s koje je strane loptica udarila)
        const overlap_x =
          this.ball.radius +
          brick.width / 2 -
          Math.abs(this.ball.pos_x - (brick.pos_x + brick.width / 2));
        const overlap_y =
          this.ball.radius +
          brick.height / 2 -
          Math.abs(this.ball.pos_y - (brick.pos_y + brick.height / 2));
        if (Math.abs(overlap_x - overlap_y) < CORNER_TOLERANCE) {
          // pogodak u kut -> okreću se obje komponente brzine i loptica se ubrzava
          this.ball.speed_x *= -1;
          this.ball.speed_y *= -1;
          const speed = Math.hypot(this.ball.speed_x, this.ball.speed_y);
          // ubrzanje samo ako ne prelazi najveću dopuštenu brzinu
          if (speed * BALL_CORNER_SPEEDUP <= BALL_MAX_SPEED) {
            this.ball.speed_x *= BALL_CORNER_SPEEDUP;
            this.ball.speed_y *= BALL_CORNER_SPEEDUP;
          }
        } else if (overlap_x < overlap_y) {
          // udarac sa strane -> mijenja se vodoravni smjer
          this.ball.speed_x *= -1;
        } else {
          // udarac odozgo ili odozdo -> mijenja se okomiti smjer
          this.ball.speed_y *= -1;
        }
        // cigla nestaje
        brick.is_destroyed = true;
        // 1 cigla = 1 bod
        this.score += 1;
        // ažuriranje najboljeg rezultata i spremanje u localStorage
        if (this.score > this.high_score) {
          this.high_score = this.score;
          localStorage.setItem("high_score", this.high_score);
        }
        // obrađuje se samo jedna cigla po koraku
        break;
      }
    }
  }

  // sudar loptice s rubovima Canvasa
  check_wall_collision() {
    // lijevi rub
    if (this.ball.pos_x + this.ball.speed_x < this.ball.radius) {
      this.ball.pos_x = this.ball.radius;
      this.ball.speed_x *= -1;
    }
    // desni rub
    if (
      this.ball.pos_x + this.ball.speed_x >
      this.game_area.width - this.ball.radius
    ) {
      this.ball.pos_x = this.game_area.width - this.ball.radius;
      this.ball.speed_x *= -1;
    }
    // gornji rub
    if (this.ball.pos_y + this.ball.speed_y < this.ball.radius) {
      this.ball.pos_y = this.ball.radius;
      this.ball.speed_y *= -1;
    }
    // loptica je dotaknula dno -> kraj igre
    if (this.ball.pos_y + this.ball.radius >= this.game_area.height) {
      this.stop("GAME OVER");
    }
  }

  // poziva sve provjere sudara u jednom koraku animacije
  check_collisions() {
    this.check_paddle_collision();
    this.check_brick_collision();
    this.check_wall_collision();
  }

  // jedan korak animacije -> briše, crta, pomiče objekte i provjerava sudare
  update() {
    // briše prethodni frame
    this.game_area.clear();
    // ispis trenutnih bodova (gore lijevo)
    this.game_area.ctx.font = "bold 18px Verdana";
    this.game_area.ctx.fillStyle = "white";
    this.game_area.ctx.textAlign = "left";
    this.game_area.ctx.textBaseline = "middle";
    this.game_area.ctx.fillText("Current score: " + this.score, 20, 20);
    // ispis najboljeg rezultata (gore desno)
    this.game_area.ctx.textAlign = "right";
    this.game_area.ctx.fillText(
      "High score: " + this.high_score,
      GAME_AREA_WIDTH - 100,
      20,
    );
    // pomiče lopticu
    this.ball.new_position(this.game_area);
    // crta lopticu
    this.ball.draw(this.game_area.ctx);
    // crta palicu
    this.paddle.draw(this.game_area.ctx);
    // crta sve cigle
    this.bricks.forEach((brick) => brick.draw(this.game_area.ctx));
    // pomicanje palice prema pritisnutim tipkama
    if (this.keys.left) {
      this.paddle.move("left", this.game_area.width);
    }
    if (this.keys.right) {
      this.paddle.move("right", this.game_area.width);
    }
    // provjerava sudare
    this.check_collisions();
    // sve cigle su razbijene -> pobjeda
    if (this.score === BRICK_ROWS * BRICK_COLUMNS) {
      this.stop("CONGRATULATIONS, YOU WIN!");
    }
    // zakazuje sljedeći frame samo ako igra još traje
    if (this.state === "running") {
      this.animation_id = requestAnimationFrame(() => this.update());
    }
  }

  // početni zaslon -> naslov "BREAKOUT" i uputa, čeka pritisak tipke SPACE
  start() {
    // priprema Canvas
    this.game_area.draw();
    this.game_area.ctx.font = "bold 36px Verdana";
    this.game_area.ctx.fillStyle = "white";
    this.game_area.ctx.textAlign = "center";
    this.game_area.ctx.textBaseline = "middle";
    // crta podnaslov 10px ispod naslova
    const descent =
      this.game_area.ctx.measureText("BREAKOUT").actualBoundingBoxDescent;
    this.game_area.ctx.fillText(
      "BREAKOUT",
      this.game_area.width / 2,
      this.game_area.height / 2,
    );
    this.game_area.ctx.font = "bold italic 18px Verdana";
    this.game_area.ctx.textBaseline = "top";
    this.game_area.ctx.fillText(
      "Press SPACE to begin",
      this.game_area.width / 2,
      this.game_area.height / 2 + descent + 10,
    );
    // čeka pritisak tipke SPACE da pokrene igru
    document.addEventListener("keydown", this.start_handler);
  }

  // pokreće igru (poziva se nakon početka ili nakon restarta)
  run() {
    // SPACE nakon početka više nije potreban
    document.removeEventListener("keydown", this.start_handler);
    this.game_area.clear();
    this.state = "running";
    // pokreće animacijsku petlju
    this.update();
  }

  // zaustavlja igru i prikazuje prikladnu poruku (pobjeda ili poraz), čeka na pritisak tipke R za restart
  stop(message) {
    if (this.state === "running") {
      this.state = "over";
      // prekida animacijsku petlju
      cancelAnimationFrame(this.animation_id);
      this.game_area.clear();
      this.game_area.ctx.font = "bold 40px Verdana";
      this.game_area.ctx.fillStyle = "yellow";
      this.game_area.ctx.textAlign = "center";
      this.game_area.ctx.textBaseline = "middle";
      // crta podnaslov 10px ispod naslova
      const descent =
        this.game_area.ctx.measureText(message).actualBoundingBoxDescent;
      this.game_area.ctx.fillText(
        message,
        this.game_area.width / 2,
        this.game_area.height / 2,
      );
      this.game_area.ctx.font = "bold italic 18px Verdana";
      this.game_area.ctx.textBaseline = "top";
      this.game_area.ctx.fillText(
        "Press R to restart",
        this.game_area.width / 2,
        this.game_area.height / 2 + descent + 10,
      );
      // čeka pritisak tipke R za restart
      document.addEventListener("keydown", this.restart_handler);
    }
  }

  // pauzira igru ako traje, a nastavlja je ako je pauzirana
  pause() {
    if (this.state === "running") {
      this.state = "paused";
      cancelAnimationFrame(this.animation_id);
      this.game_area.ctx.font = "bold 36px Verdana";
      this.game_area.ctx.fillStyle = "white";
      this.game_area.ctx.textAlign = "center";
      this.game_area.ctx.textBaseline = "middle";
      this.game_area.ctx.fillText(
        "GAME PAUSED",
        this.game_area.width / 2,
        this.game_area.height / 2,
      );
    } else if (this.state === "paused") {
      this.state = "running";
      // nastavlja animaciju
      this.update();
    }
  }

  // vraća igru u početno stanje i odmah je pokreće
  reset() {
    document.removeEventListener("keydown", this.restart_handler);
    // loptica natrag na palicu, s novim nasumičnim smjerom
    this.ball.pos_x = BALL_START_X;
    this.ball.pos_y = BALL_START_Y;
    this.ball.speed_x = Math.random() < 0.5 ? BALL_SPEED : -BALL_SPEED;
    this.ball.speed_y = -BALL_SPEED;
    // palica natrag na sredinu
    this.paddle.pos_x = PADDLE_X_OFFSET;
    this.paddle.pos_y = PADDLE_Y_OFFSET;
    // nove cigle i nulti rezultat
    this.bricks = [];
    this.create_bricks();
    this.score = 0;
    // poništava pritisnute tipke
    this.keys.left = false;
    this.keys.right = false;
    this.run();
  }
}

// ulazna funkcija -> poziva se iz HTML-a kad se stranica učita
// stvara objekt igre i prikazuje početni zaslon
function start_game() {
  // poziv konstruktora klase Game
  const game = new Game();
  // prikazuje naslov i čeka početak igre
  game.start();
}
