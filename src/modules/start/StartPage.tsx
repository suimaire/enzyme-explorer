import {hashFor, moduleEntry, MODULES, type ModuleId} from '../../app/modules';

const CARDS: {id: ModuleId; number: string; eyebrow: string; question: string}[] = [
  {id: 'reaction-energy', number: '01', eyebrow: '에너지', question: '왜 열역학적으로 유리한 반응도 느릴 수 있을까?'},
  {id: 'carbonic-anhydrase', number: '02', eyebrow: '활성 부위 화학', question: '분자의 3차원 환경은 어떻게 반응성을 바꿀까?'},
  {id: 'kinetics', number: '03', eyebrow: '반응속도론', question: '효소의 효과를 실험적으로 어떻게 측정할 수 있을까?'},
];

/** The home screen opens with the question of the whole session rather than with an explanation. */
export function StartPage({onNavigate}: {onNavigate: (id: ModuleId) => void}) {
  const regulation = moduleEntry('regulation');
  const planned = MODULES.filter((m) => m.status === 'planned');
  return (
    <div className="module start-page" data-testid="module-start">
      <section className="start-question">
        <p className="eyebrow">기초 생화학 7차시 · 효소 I</p>
        <h2>단백질은 어떻게 화학 반응을 더 빠르게 만들 수 있을까?</h2>
        <p>
          처음이라면 01 에너지 → 02 활성 부위 화학 → 03 반응속도론 순서로 살펴보세요.
          결과를 먼저 예상해 보세요. 조건을 바꿔 결과를 관찰한 뒤 해설과 비교해 보세요.
        </p>
      </section>

      <h3 id="start-core-heading">기본 학습 흐름</h3>
      <ul className="card-grid" aria-labelledby="start-core-heading">
        {CARDS.map((c) => (
          <li key={c.id}>
            <button type="button" className="module-card" onClick={() => onNavigate(c.id)} data-testid={`card-${c.id}`}>
              <span className="card-number">{c.number}</span>
              <span className="card-eyebrow">
                {c.eyebrow}
              </span>
              <span className="card-question">{c.question}</span>
              <span className="card-cta">시작하기</span>
            </button>
          </li>
        ))}
      </ul>

      <section className="start-flow" aria-label="세 모듈의 연결">
        <h3>세 모듈을 잇는 흐름</h3>
        <ol>
          <li>
            <strong>에너지.</strong> 열역학적으로 유리한 반응도 매우 오래 걸릴 수 있어요. 반응 속도를 결정하는 것은
            반응물과 생성물 사이의 활성화 장벽이기 때문이에요. 효소는 이 장벽을 낮출 뿐, 반응물과 생성물의 에너지 차이는
            바꾸지 않아요.
          </li>
          <li>
            <strong>활성 부위 화학.</strong> 인간 탄산무수화효소 II(human carbonic anhydrase II)에서는 Zn²⁺ 이온과 그 주변
            잔기들이 결합한 용매(solvent) 분자의 화학적 성질을 바꿔요. 단백질이 어떻게 활성화 장벽이 더 낮은 반응 경로를 만드는지
            이 구조에서 살펴보세요.
          </li>
          <li>
            <strong>반응속도론.</strong> 이런 과정은 직접 볼 수 없어요. 실험에서 측정할 수 있는 것은 반응 속도이므로,
            03에서는 반응 진행 곡선에서 초기 속도(v₀)를 읽어요. 기질 농도([S])를 바꿔 가며 v₀와 [S]의 관계를 그려 보세요.
          </li>
        </ol>
      </section>

      {regulation.status === 'ready' ? (
        <section className="start-explore" aria-labelledby="start-explore-heading">
          <h3 id="start-explore-heading">더 탐구해 보기</h3>
          <p>기본 학습을 마치기 전에도 심화 탐구를 시작할 수 있어요.</p>
          <a
            className="module-card"
            href={hashFor(regulation.id)}
            onClick={(event) => {event.preventDefault(); onNavigate(regulation.id);}}
            aria-labelledby="start-regulation-number start-regulation-title start-regulation-cta"
            aria-describedby="start-regulation-description"
            data-testid={`card-${regulation.id}`}
          >
            <span className="card-number" id="start-regulation-number">{regulation.number}</span>
            <span className="card-eyebrow">
              {regulation.eyebrow} <span className="badge start-ready">바로 시작할 수 있어요</span>
            </span>
            <span className="card-title" id="start-regulation-title">
              {regulation.heading ?? regulation.title}
            </span>
            <span className="card-question" id="start-regulation-description">
              간 PFKFB1 L형을 중심으로 인슐린·글루카곤 신호가 효소 활성과 대사 조절 방향을 어떻게 바꾸는지 탐구해요.
            </span>
            <span className="card-cta" id="start-regulation-cta">학습 시작</span>
          </a>
        </section>
      ) : null}

      <section className="start-planned" aria-label="준비 중인 모듈">
        <h3>준비 중</h3>
        <ul>
          {planned.map((m) => (
            <li key={m.id}>
              <strong>
                모듈 {m.number} — {m.title}
              </strong>{' '}
              <span className="badge">{m.eyebrow}에서 다룰 예정</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
