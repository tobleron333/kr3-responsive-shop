import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import ResponsiveImage from '../components/ResponsiveImage';
import { useShop } from '../context/ShopContext';
import { quizQuestions } from '../data/quiz';
import { perfumes, perfumeOrder } from '../data/perfumes';
import { formatCurrency, plural } from '../lib/format';

export default function QuizPage() {
  const { getRating } = useShop();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const question = quizQuestions[step];
  const answer = answers[question?.id];
  const progress = result ? 100 : ((step + 1) / quizQuestions.length) * 100;

  const calculate = () => {
    const scores = perfumeOrder.map((id) => {
      const perfume = perfumes[id];
      let score = 0;
      if (perfume.quiz.occasion.includes(answers.occasion)) score += 2;
      if (perfume.quiz.mood.includes(answers.mood)) score += 2;
      if (perfume.quiz.family === answers.family) score += 3;
      if (perfume.quiz.intensity === answers.intensity) score += 2;
      const rating = getRating(id);
      return { id, score, rating: rating.average };
    });
    scores.sort((a, b) => b.score - a.score || b.rating - a.rating);
    return scores;
  };

  const optionTitle = (questionId, value) => {
    const current = quizQuestions.find((item) => item.id === questionId);
    return current?.options.find((item) => item.value === value);
  };

  const finish = () => {
    const scores = calculate();
    const bestId = scores[0].id;
    const best = perfumes[bestId];
    const rating = getRating(bestId);
    const occasion = optionTitle('occasion', answers.occasion);
    const mood = optionTitle('mood', answers.mood);
    const family = optionTitle('family', answers.family);
    const intensity = optionTitle('intensity', answers.intensity);
    const why = `Вам подходят ${family.explain}, ${mood.explain} и ${intensity.explain} — ${occasion.explain}. «${best.title}» звучит как ${best.subtitle.charAt(0).toLowerCase()}${best.subtitle.slice(1)}`;
    setResult({
      bestId,
      rating,
      why,
      alternatives: scores.slice(1, 3).map((item) => item.id),
    });
  };

  const next = () => {
    if (!answer) return;
    if (step === quizQuestions.length - 1) finish();
    else setStep((value) => value + 1);
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setResult(null);
  };

  useEffect(() => {
    if (result) {
      document.getElementById('quiz-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  const best = result ? perfumes[result.bestId] : null;

  return (
    <>
      <PageMeta
        title="Подбор аромата — Тихая нота"
        description="Подберите аромат за минуту: четыре вопроса о моменте, настроении, любимых нотах и интенсивности. «Тихая нота» предложит основную рекомендацию и два варианта."
      />

      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Подбор аромата' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Подбор за минуту</span>
              <h1 className="section-title">Какой аромат<br />ваш?</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">Четыре вопроса без регистрации. В конце — основная рекомендация, два альтернативных варианта и объяснение выбора.</p>
            </div>
          </div>

          <div className="quiz-shell">
            <div className="quiz-progress" role="progressbar" aria-label="Прогресс подбора" aria-valuemin="0" aria-valuemax={quizQuestions.length} aria-valuenow={result ? quizQuestions.length : step + 1}>
              <span className="quiz-progress__fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="quiz-counter">
              <span>{result ? 'Готово' : `Шаг ${step + 1} из ${quizQuestions.length}`}</span>
              <span>1 минута</span>
            </div>

            {result && best ? (
              <div className="quiz-result is-active" id="quiz-result" aria-live="polite">
                <div className="quiz-result__card">
                  <div className="quiz-result__media">
                    <ResponsiveImage
                      name={best.image}
                      widths={[360, 720]}
                      sizes="(max-width: 767px) 80vw, 250px"
                      alt={`Аромат «${best.title}»`}
                      width="400"
                      height="500"
                    />
                  </div>
                  <div className="quiz-result__body">
                    <p className="product-card__family">{best.familyLabel} · {best.intensityLabel} · {best.seasonLabel}</p>
                    <h2>{best.title}</h2>
                    <div className="rating">
                      <span className="stars" aria-hidden="true"><span className="stars__fill" style={{ width: `${(result.rating.average / 5) * 100}%` }} /></span>
                      <span className="rating__count">
                        {result.rating.count ? `${String(result.rating.average).replace('.', ',')} · ${result.rating.count} ${plural(result.rating.count, 'отзыв', 'отзыва', 'отзывов')}` : 'Пока нет отзывов'}
                      </span>
                    </div>
                    <p className="quiz-result__why">{result.why}</p>
                    <p className="product-price">{formatCurrency(best.price)} <small>/ 50 мл</small></p>
                    <div className="quiz-result__actions">
                      <Link className="btn btn-primary" to={`/product/${result.bestId}`}>Купить аромат</Link>
                      <Link className="btn btn-outline-primary" to="/order?program=signature">Записаться на мастер-класс</Link>
                    </div>
                  </div>
                </div>

                <div className="quiz-alternatives">
                  <h3>Ещё два варианта</h3>
                  <div className="quiz-alt-grid">
                    {result.alternatives.map((id) => (
                      <Link className="quiz-alt" to={`/product/${id}`} key={id}>
                        <ResponsiveImage
                          name={perfumes[id].image}
                          widths={[360, 720]}
                          sizes="74px"
                          alt={perfumes[id].title}
                          width="74"
                          height="92"
                        />
                        <div>
                          <h4>{perfumes[id].title}</h4>
                          <p>{perfumes[id].familyLabel} · {perfumes[id].intensityLabel}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-3 mt-4">
                  <button className="btn btn-outline-primary" type="button" onClick={restart}>Пройти заново</button>
                  <Link className="btn btn-secondary" to="/catalog">Весь каталог</Link>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <fieldset className="quiz-step is-active">
                    <legend className="visually-hidden">{question.title}</legend>
                    <h2 className="quiz-question">{question.title}</h2>
                    <div className="quiz-options">
                      {question.options.map((option) => (
                        <label className="quiz-option" key={option.value}>
                          <input
                            type="radio"
                            name={`q-${question.id}`}
                            value={option.value}
                            checked={answer === option.value}
                            onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.value }))}
                          />
                          <span className="quiz-option__dot" aria-hidden="true" />
                          <span className="quiz-option__text">
                            <strong>{option.title}</strong>
                            <small>{option.desc}</small>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <div className="quiz-actions">
                  <button className="btn btn-secondary" type="button" disabled={step === 0} onClick={() => setStep((value) => value - 1)}>
                    Назад
                  </button>
                  <button className="btn btn-primary" type="button" disabled={!answer} onClick={next}>
                    {step === quizQuestions.length - 1 ? 'Показать результат' : 'Далее'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="quizHowTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Как это работает</span>
              <h2 className="section-title" id="quizHowTitle">Без магии и продаж</h2>
            </div>
          </div>
          <div className="steps-grid">
            {[
              ['01', 'Вы отвечаете', 'Момент, настроение, любимые ноты и желаемая интенсивность. Можно передумать и вернуться назад.'],
              ['02', 'Мы сопоставляем', 'Каждый аромат описан по тем же параметрам. Совпадения складываются в баллы, рейтинг гостей — дополнительный вес.'],
              ['03', 'Вы слушаете', 'Рекомендация — это приглашение к знакомству, а не приговор. Приходите в бутик и пробуйте на коже.'],
            ].map(([num, title, text]) => (
              <article className="step-card" key={num}>
                <span className="step-card__num">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
