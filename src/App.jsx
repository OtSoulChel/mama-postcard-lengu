
import { useState } from 'react';
import './App.css';

const backgrounds = [
  { id: 1, name: 'Нежность', color: '#eecbd2' },
  { id: 2, name: 'Сливочный', color: '#ead9bd' },
  { id: 3, name: 'Лаванда', color: '#dcd2e9' },
  { id: 4, name: 'Весна', color: '#d6e1d0' },
  { id: 5, name: 'Розовый сад', color: '#e5b8c5' },
  { id: 6, name: 'Голубая мечта', color: '#cbdde7' },
];
const greetings = [
  {
    id: 1,
    title: 'Нежное',
    text: 'Мамочка, спасибо за твою любовь, заботу и тепло. Я тебя очень люблю!',
  },
  {
    id: 2,
    title: 'Душевное',
    text: 'Ты — мой самый родной человек. Спасибо, что всегда рядом!',
  },
  {
    id: 3,
    title: 'Короткое',
    text: 'Мамочка, ты моё счастье. Будь всегда здорова и улыбайся!',
  },
  {
    id: 4,
    title: 'Трогательное',
    text: 'Сколько бы мне ни было лет, я всегда буду нуждаться в твоих объятиях.',
  },
];

function App() {
  const [started, setStarted] = useState(false);
  const [selectedBackground, setSelectedBackground] = useState(1);
const [photo, setPhoto] = useState(null);
const [zoom, setZoom] = useState(1);
const [selectedGreeting, setSelectedGreeting] = useState(1);
const [customGreeting, setCustomGreeting] = useState('');
const [position, setPosition] = useState({ x: 0, y: 0 });
const [dragging, setDragging] = useState(false);
const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

 const handlePointerDown = (event) => {
  if (!photo) return;

  event.currentTarget.setPointerCapture(event.pointerId);

  setDragging(true);
  setDragStart({
    x: event.clientX - position.x,
    y: event.clientY - position.y,
  });
};

const handlePointerMove = (event) => {
  if (!dragging) return;

  setPosition({
    x: event.clientX - dragStart.x,
    y: event.clientY - dragStart.y,
  });
};

const handlePointerUp = () => {
  setDragging(false);
};

  const resetPhoto = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const removePhoto = () => {
    setPhoto(null);
    resetPhoto();
  };

  const currentBackground = backgrounds.find(
    (background) => background.id === selectedBackground
  );

  const downloadCard = async () => {
    if (!photo) {
      alert('Сначала загрузи фотографию!');
      return;
    }

    await document.fonts.ready;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = 1080;
    canvas.height = 1350;

    ctx.fillStyle = currentBackground.color;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(90, 65, 900, 1220);

    const image = new Image();

    image.onload = () => {
      const photoX = 135;
      const photoY = 110;
      const photoSize = 810;

      ctx.save();
      ctx.beginPath();
      ctx.rect(photoX, photoY, photoSize, photoSize);
      ctx.clip();

      const baseScale = Math.max(
        photoSize / image.width,
        photoSize / image.height
      );

      const drawWidth = image.width * baseScale;
      const drawHeight = image.height * baseScale;

      ctx.translate(
        photoX + photoSize / 2 + position.x * 3.2,
        photoY + photoSize / 2 + position.y * 3.2
      );

      ctx.scale(zoom, zoom);

      ctx.drawImage(
        image,
        -drawWidth / 2,
        -drawHeight / 2,
        drawWidth,
        drawHeight
      );

      ctx.restore();

      const greetingText =
        customGreeting.trim() ||
        greetings.find(
          (greeting) => greeting.id === selectedGreeting
        )?.text || '';

      ctx.fillStyle = '#79545b';
      ctx.font = '48px "Cormorant Garamond", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const words = greetingText.split(' ');
      const lines = [];
      let line = '';

      words.forEach((word) => {
        const testLine = line ? `${line} ${word}` : word;

        if (ctx.measureText(testLine).width > 780 && line) {
          lines.push(line);
          line = word;
        } else {
          line = testLine;
        }
      });

      if (line) lines.push(line);

      const lineHeight = 65;
      const greetingCenterY = (photoY + photoSize + 1285) / 2;
const startY = greetingCenterY - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((text, index) => {
        ctx.fillText(text, 540, startY + index * lineHeight);
      });

      ctx.font = '38px serif';
      ctx.fillStyle = '#d9a5ad';
      ctx.fillText('♡', 900, 985);
      ctx.fillText('✿', 180, 1240);

      canvas.toBlob((blob) => {
        if (!blob) {
          alert('Не удалось создать изображение.');
          return;
        }

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'otkrytka-dlya-mamy.png';
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, 'image/png');
    };

    image.onerror = () => {
      alert('Не удалось обработать фотографию.');
    };

    image.src = photo;
  };

  return (
    <main className="page">
      <header className="header">
        <a className="logo" href="#home" onClick={() => setStarted(false)}>
          <span className="logo-heart">♥</span>
          Маме с любовью
        </a>
        <span className="header-note">
          Особенный подарок своими руками
        </span>
      </header>

      {!started ? (
        <section className="hero" id="home">
          <div className="hero-decoration decoration-one">✿</div>
          <div className="hero-decoration decoration-two">✽</div>

          <div className="hero-content">
            <span className="eyebrow">
              МАЛЕНЬКОЕ ЧУДО ДЛЯ САМОГО БЛИЗКОГО ЧЕЛОВЕКА
            </span>

            <h1>
              Самые тёплые слова
              <br />
              <span>для самой родной</span>
            </h1>

            <p className="hero-description">
              Создай особенную открытку для мамы —
              добавь любимую фотографию, выбери красивый фон
              и напиши то, что хочется сказать от всего сердца.
            </p>

            <button
              className="primary-button"
              onClick={() => setStarted(true)}
            >
              Создать открытку <span>→</span>
            </button>

            <div className="hero-caption">
              <span>♡</span> Сделано с любовью, специально для мамы
            </div>
          </div>

          <div className="preview-area">
            <div className="flower flower-one">✿</div>
            <div className="flower flower-two">❀</div>

            <div className="postcard-preview">
              <div className="postcard-inner">
                <span className="postcard-small">
                  САМЫЙ БЛИЗКИЙ ЧЕЛОВЕК
                </span>
                <div className="postcard-heart">♡</div>
                <h2>Мамочка,<br />ты моё тепло</h2>
                <p>Спасибо за твою любовь</p>
                <span className="postcard-flower">✿</span>
              </div>
            </div>

            <span className="preview-label">
              Открытка, созданная с любовью
            </span>
          </div>
        </section>
      ) : (
        <section className="editor-start">
          <span className="eyebrow">ШАГ 1 ИЗ 4</span>

          <h1>
            Выбери настроение
            <br />
            <span>своей открытки</span>
          </h1>

          <p className="editor-description">
            Выбери цвет подложки для своей фотографии.
            Ты всегда сможешь изменить его позже.
          </p>

          <div className="editor-layout">
            <div className="background-panel">
              <h3>Цвет оформления</h3>

              <div className="background-grid">
                {backgrounds.map((background) => (
                  <button
                    key={background.id}
                    className={`background-option ${
                      selectedBackground === background.id ? 'selected' : ''
                    }`}
                    onClick={() => setSelectedBackground(background.id)}
                  >
                    <span
                      className="background-swatch"
                      style={{ backgroundColor: background.color }}
                    >
                      {selectedBackground === background.id ? '✓' : ''}
                    </span>
                    <span>{background.name}</span>
                  </button>
                ))}
              </div>

              <p className="selection-note">
                ♥ Выбранный цвет можно будет поменять в любой момент.
              </p>
              
            </div>
<label className="upload-button">
  <span>＋ Выбрать фотографию</span>
  <input
    type="file"
    accept="image/*"
    onChange={(event) => {
      const file = event.target.files[0];

      if (file) {
        setPhoto(URL.createObjectURL(file));
      }
    }}
  />
</label>

<p className="upload-hint">
  Подойдут фотографии в форматах JPG, PNG и других популярных форматах.
</p>
{photo && (
  <div className="photo-controls">
    <div className="zoom-control">
      <label htmlFor="photo-zoom">
        Масштаб фотографии
      </label>

      <input
        id="photo-zoom"
        type="range"
        min="1"
        max="2.5"
        step="0.05"
        value={zoom}
        onChange={(event) => setZoom(Number(event.target.value))}
      />

      <div className="zoom-labels">
        <span>Уменьшить</span>
        <span>Увеличить</span>
      </div>
    </div>

    <div className="photo-action-buttons">
      <button
        type="button"
        className="reset-photo-button"
        onClick={resetPhoto}
      >
        ↺ Сбросить положение
      </button>

      <button
        type="button"
        className="remove-photo-button"
        onClick={removePhoto}
      >
        × Удалить фотографию
      </button>
    </div>
  </div>
)}

            <div className="polaroid-preview-area">
              <span className="preview-heading">ТВОЯ БУДУЩАЯ ОТКРЫТКА</span>

              <div
                className="polaroid-background"
                style={{ backgroundColor: currentBackground.color }}
              >
                <div className="polaroid-card">
                  <div
  className={`polaroid-photo ${photo ? 'photo-loaded' : ''}`}
  onPointerDown={handlePointerDown}
  onPointerMove={handlePointerMove}
  onPointerUp={handlePointerUp}
  onPointerCancel={handlePointerUp}
>
  {photo ? (
    <img
      src={photo}
      alt="Фотография для открытки"
      draggable="false"
      style={{
        transform: `translate(calc(-50% + ${position.x}px), calc(-50% + ${position.y}px)) scale(${zoom})`,
      }}
    />
  ) : (
    <>
      <span className="photo-placeholder-icon">♡</span>
      <span className="photo-placeholder-text">
        Здесь будет<br />ваша фотография
      </span>
    </>
  )}
</div>

                  <div className="polaroid-greeting">
  {(
    customGreeting.trim() ||
    greetings.find(
      (greeting) => greeting.id === selectedGreeting
    )?.text
  )}
</div>
                </div>
              </div>

              <span className="preview-caption">
                Пример оформления Polaroid
              </span>
              <div className="greeting-panel">
  <h3>Поздравление для мамы</h3>

  <p className="greeting-description">
    Выбери готовое пожелание или напиши своё.
  </p>

  <div className="greeting-options">
    {greetings.map((greeting) => (
      <button
        key={greeting.id}
        type="button"
        className={`greeting-option ${
          selectedGreeting === greeting.id && !customGreeting
            ? 'selected'
            : ''
        }`}
        onClick={() => {
          setSelectedGreeting(greeting.id);
          setCustomGreeting('');
        }}
      >
        {greeting.title}
      </button>
    ))}
  </div>

  <label className="custom-greeting-label" htmlFor="custom-greeting">
    Или напиши собственное пожелание
  </label>

  <textarea
    id="custom-greeting"
    className="custom-greeting-input"
    placeholder="Мамочка, я хочу сказать тебе..."
    value={customGreeting}
    maxLength={180}
    onChange={(event) => setCustomGreeting(event.target.value)}
  />

  <span className="character-counter">
    {customGreeting.length}/180 символов
  </span>
</div>
            </div>
          </div>

          <div className="editor-actions">
            <button
              className="back-button"
              onClick={() => setStarted(false)}
            >
              ← Вернуться на главную
            </button>

            <button
  type="button"
  className="primary-button"
  onClick={downloadCard}
>
  Скачать открытку <span>↓</span>
</button>
          </div>
        </section>
      )}

      <footer className="footer">
  <span>Сделано с ♥ для самых дорогих людей</span>

  <div className="organization-credit">
    <img
  src={`${import.meta.env.BASE_URL}kist.png`}
  alt="Эмблема университета"
  className="organization-logo"
/>

    <span>
      Профбюро филологического факультета
      <br />
      ЛГУ им. А. С. Пушкина
    </span>
  </div>

  <span className="author-credit">
    Студенческий проект · Софья Ворожбитова
  </span>
</footer>
    </main>
  );
}
export default App;
 