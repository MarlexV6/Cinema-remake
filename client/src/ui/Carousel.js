import React, { useState } from 'react';
import styles from '../styles/Carousel.module.scss';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&q=80',
    title: 'Новинки недели',
    desc: 'Самые ожидаемые премьеры уже в прокате — бронируйте лучшие места',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1400&q=80',
    title: 'Комфортный просмотр',
    desc: 'Просторные залы, качественный звук и уютная атмосфера',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1400&q=80',
    title: 'Билеты онлайн',
    desc: 'Выбирайте фильм, сеанс и покупайте билет за пару кликов',
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className={styles.carouselWrapper}>
      <div className={styles.carousel}>
        <div
          className={styles.slideContainer}
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className={styles.slide}>
              <img src={slide.image} alt={slide.title} className={styles.slideImage} />
              <div className={styles.slideOverlay} />
              <div className={styles.info}>
                <h3>{slide.title}</h3>
                <p>{slide.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        id="prev-slide-button"
        className={styles.prev}
        onClick={prev}
        aria-label="Предыдущий слайд"
      >
        ‹
      </button>
      <button
        type="button"
        id="next-slide-button"
        className={styles.next}
        onClick={next}
        aria-label="Следующий слайд"
      >
        ›
      </button>

      <div className={styles.dots}>
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className={`${styles.dot} ${idx === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(idx)}
            aria-label={`Слайд ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;