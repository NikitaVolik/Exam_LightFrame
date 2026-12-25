import { useEffect, useState } from "react";

export default function Slider({slides, interval=3000}) {
  const [index, setIndex] = useState(0)
  const count = slides?.length ?? 0

  useEffect(() => {
    if (count < 2) return

    const timer = setInterval(() => setIndex(current => (current + 1) % count), interval)

    return () => clearInterval(timer)
  }, [count, interval])

  if (!count) return null

  const currentIndex = index % count
  const current = slides[currentIndex]

  return (
    <section className="slider" aria-label="Галерея">
      <img className="slider-image" src={current.src} alt={current.alt} width='1200' height='675' />
      <div className="row">
        <button className="slider-arrow slider-arrow-prev" type="button" aria-label="Предыдущий слайд" onClick={() => setIndex(current => (current - 1 + count) % count)}>{'<'}</button>
        <span className="slider-counter">{currentIndex + 1} / {count}</span>
        <button className="slider-arrow slider-arrow-next" type="button" aria-label="Следующий слайд" onClick={() => setIndex(current => (current + 1) % count)}>{'>'}</button>
      </div>
    </section>
  )
}
