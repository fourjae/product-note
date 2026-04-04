import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Dot,
} from 'recharts'
import './App.css'

type ModelKey = 'pro' | 'air' | 'mini' | 'standard'

interface Release {
  date: string // YYYY-MM
  label: string
}

const ipadData: Record<ModelKey, Release[]> = {
  pro: [
    { date: '2015-11', label: 'Pro 1세대 12.9"' },
    { date: '2016-03', label: 'Pro 1세대 9.7"' },
    { date: '2017-06', label: 'Pro 2세대 10.5"/12.9"' },
    { date: '2018-11', label: 'Pro 3세대 11"/12.9"' },
    { date: '2020-03', label: 'Pro 4세대 (A12Z)' },
    { date: '2021-05', label: 'Pro 5세대 (M1)' },
    { date: '2022-10', label: 'Pro 6세대 (M2)' },
    { date: '2024-05', label: 'Pro 7세대 (M4)' },
    { date: '2025-10', label: 'Pro 8세대 (M5)' },
  ],
  air: [
    { date: '2013-11', label: 'Air 1세대' },
    { date: '2014-10', label: 'Air 2세대' },
    { date: '2019-03', label: 'Air 3세대' },
    { date: '2020-10', label: 'Air 4세대' },
    { date: '2022-03', label: 'Air 5세대 (M1)' },
    { date: '2024-05', label: 'Air 6세대 (M2)' },
    { date: '2025-03', label: 'Air 7세대 (M3)' },
    { date: '2026-03', label: 'Air 8세대 (M4)' },
  ],
  mini: [
    { date: '2012-11', label: 'mini 1세대' },
    { date: '2013-11', label: 'mini 2세대' },
    { date: '2014-10', label: 'mini 3세대' },
    { date: '2015-09', label: 'mini 4세대' },
    { date: '2019-03', label: 'mini 5세대' },
    { date: '2021-09', label: 'mini 6세대' },
    { date: '2024-10', label: 'mini 7세대 (A17 Pro)' },
  ],
  standard: [
    { date: '2017-03', label: 'iPad 5세대' },
    { date: '2018-03', label: 'iPad 6세대' },
    { date: '2019-09', label: 'iPad 7세대' },
    { date: '2020-09', label: 'iPad 8세대' },
    { date: '2021-09', label: 'iPad 9세대' },
    { date: '2022-10', label: 'iPad 10세대' },
    { date: '2025-03', label: 'iPad 11세대' },
  ],
}

const modelMeta: Record<
  ModelKey,
  { name: string; emoji: string; color: string; chip: string; image: string }
> = {
  pro: {
    name: 'iPad Pro',
    emoji: '💻',
    color: '#6366f1',
    chip: 'M5',
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-pro-model-select-gallery-1-202405?wid=5120&hei=2880&fmt=jpeg&qlt=90&.v=1713495958512',
  },
  air: {
    name: 'iPad Air',
    emoji: '💨',
    color: '#06b6d4',
    chip: 'M4',
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-air-model-unselect-gallery-1-202405?wid=5120&hei=2880&fmt=webp&qlt=90&.v=azZtTlRzREZ3NzhWaHRDQW5YeUV0UEs0TkxxOFYxN2dtSHJMdW5sNDFVK3MxV2hYTmJkSS9ZdDBsUEkxd0lnTE9UVDVQbVhkcDIxQlRzeDZXVVpQSzYyL0ZSTzZrMWlpUU5CQlpuNHNUZys4amtPUS9xbkZadzF0WklDMm5nNTU',
  },
  mini: {
    name: 'iPad mini',
    emoji: '📱',
    color: '#f59e0b',
    chip: 'A17 Pro',
    image:
      'https://www.apple.com/newsroom/images/2024/10/apple-introduces-powerful-new-ipad-mini-built-for-apple-intelligence/article/Apple-iPad-mini-hero-241015_big.jpg.large.jpg',
  },
  standard: {
    name: 'iPad',
    emoji: '🍎',
    color: '#10b981',
    chip: 'A16',
    image:
      'https://www.apple.com/newsroom/images/product/ipad/standard/Apple-iPad-10th-gen-hero-221018.jpg.landing-big_2x.jpg',
  },
}

const TODAY = '2026-04'

function monthDiff(a: string, b: string) {
  const [ay, am] = a.split('-').map(Number)
  const [by, bm] = b.split('-').map(Number)
  return (by - ay) * 12 + (bm - am)
}

function getGaps(releases: Release[]) {
  return releases.slice(1).map((r, i) => ({
    name: r.label,
    gap: monthDiff(releases[i].date, r.date),
    from: releases[i].date,
    to: r.date,
  }))
}

function getPossibility(remaining: number): { text: string; color: string } {
  if (remaining <= 0) return { text: '출시 임박', color: '#ef4444' }
  if (remaining <= 4) return { text: '높음', color: '#f97316' }
  if (remaining <= 8) return { text: '보통', color: '#f59e0b' }
  return { text: '아직 여유 있음', color: '#10b981' }
}

interface TooltipProps {
  active?: boolean
  payload?: { value: number; payload: { name: string } }[]
}

const CustomTooltip = ({ active, payload }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="tooltip-box">
        <p style={{ fontSize: 11, color: '#94a3b8', marginBottom: 2 }}>
          {payload[0].payload.name}
        </p>
        <p>
          <strong>{payload[0].value}개월</strong>
        </p>
      </div>
    )
  }
  return null
}

export default function App() {
  const [activeModel, setActiveModel] = useState<ModelKey>('pro')
  const [imgError, setImgError] = useState<Partial<Record<ModelKey, boolean>>>({})

  const releases = ipadData[activeModel]
  const meta = modelMeta[activeModel]
  const gaps = getGaps(releases)

  const recentGaps = gaps.slice(-3)
  const avg =
    Math.round(
      (recentGaps.reduce((s, g) => s + g.gap, 0) / recentGaps.length) * 10
    ) / 10
  const lastGap = gaps[gaps.length - 1].gap
  const last = releases[releases.length - 1]
  const monthsSinceLast = monthDiff(last.date, TODAY)
  const remaining = Math.round(avg) - monthsSinceLast
  const possibility = getPossibility(remaining)
  const shouldWait = remaining > 3

  const recentReleases = releases.slice(-5).slice().reverse()

  return (
    <div className="app">
      {/* 헤더 */}
      <div className="header" style={{ borderBottom: `3px solid ${meta.color}` }}>
        <h1>🍎 iPad 출시 주기 분석</h1>
        <p>Apple 공식 발표 기준 · 2026.04 현재</p>
      </div>

      {/* 모델 탭 */}
      <div className="tabs">
        {(Object.keys(modelMeta) as ModelKey[]).map((key) => (
          <button
            key={key}
            className={`tab ${activeModel === key ? 'active' : ''}`}
            style={
              activeModel === key
                ? { background: modelMeta[key].color, borderColor: modelMeta[key].color }
                : {}
            }
            onClick={() => setActiveModel(key)}
          >
            {modelMeta[key].emoji}
            <br />
            <span>{modelMeta[key].name.replace('iPad ', '') || 'iPad'}</span>
          </button>
        ))}
      </div>

      {/* 최신 모델 이미지 */}
      {!imgError[activeModel] && (
        <div className="model-hero" style={{ borderBottom: `1px solid #1e293b` }}>
          <img
            src={meta.image}
            alt={`${meta.name} ${meta.chip}`}
            className="model-img"
            onError={() => setImgError((prev) => ({ ...prev, [activeModel]: true }))}
          />
          <div className="model-hero-info">
            <span className="model-hero-name">{meta.name}</span>
            <span
              className="model-hero-chip"
              style={{ background: meta.color + '22', color: meta.color }}
            >
              {meta.chip}
            </span>
          </div>
        </div>
      )}

      <div className="content">
        {/* 한눈에 보기 타임라인 */}
        <section className="card">
          <h2>📍 한눈에 보기</h2>
          <div className="visual-timeline">
            {/* 예상 출시 */}
            {remaining > 0 && (
              <>
                <div className="vt-expected">
                  <div className="vt-exp-dot" />
                  <span className="vt-exp-label">다음 출시 예상</span>
                </div>
                <div className="vt-arrow">
                  <span className="vt-arrow-line vt-arrow-dashed" />
                  <span className="vt-arrow-label" style={{ color: '#64748b' }}>
                    ↑ 약 {remaining}개월 후 예상
                  </span>
                </div>
              </>
            )}

            {/* NOW */}
            <div className="vt-now">
              <div className="vt-now-dot" style={{ borderColor: '#ef4444' }} />
              <span className="vt-now-label">NOW</span>
              <span className="vt-now-sub">2026.04</span>
            </div>
            <div className="vt-arrow">
              <span className="vt-arrow-line" style={{ background: '#ef444444' }} />
              <span className="vt-arrow-label" style={{ color: '#ef4444' }}>
                ↑ {monthsSinceLast}개월 경과
              </span>
            </div>

            {recentReleases.map((r, i) => {
              // 역순이므로 gap은 다음 항목(i+1)과의 차이 = 원래 순서에서 이전 항목
              const next = recentReleases[i + 1]
              const gap = next ? monthDiff(next.date, r.date) : null
              const isFirst = i === 0 // 역순에서 첫 번째 = 가장 최신
              const isLast = i === recentReleases.length - 1 // 역순에서 마지막 = 가장 오래된
              const hasMore = isLast && releases.length > 5
              return (
                <div key={r.date} className="vt-block">
                  <div className={`vt-item ${isFirst ? 'vt-latest' : ''}`}>
                    <div
                      className="vt-dot"
                      style={{ background: isFirst ? meta.color : meta.color + '55' }}
                    />
                    <span className="vt-date">{r.date.replace('-', '.')}</span>
                    <span className="vt-label">{r.label}</span>
                    {isFirst && (
                      <span className="vt-badge" style={{ background: meta.color }}>
                        최신
                      </span>
                    )}
                    {hasMore && <span className="vt-more">···</span>}
                  </div>
                  {gap !== null && (
                    <div className="vt-arrow">
                      <span className="vt-arrow-line" style={{ background: meta.color + '44' }} />
                      <span className="vt-arrow-label" style={{ color: meta.color }}>
                        ↑ {gap}개월
                      </span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* 통계 카드 4개 */}
        <section className="stat-grid">
          <div className="stat-card">
            <span className="sc-title">
              평균 몇 개월마다
              <br />
              나왔나
            </span>
            <span className="sc-val" style={{ color: meta.color }}>
              {avg}
              <small>개월</small>
            </span>
          </div>
          <div className="stat-card">
            <span className="sc-title">
              가장 최근
              <br />
              출시 간격
            </span>
            <span className="sc-val" style={{ color: meta.color }}>
              {lastGap}
              <small>개월</small>
            </span>
          </div>
          <div className="stat-card">
            <span className="sc-title">
              현재 어느
              <br />
              구간인가
            </span>
            <span className="sc-val" style={{ color: '#ef4444' }}>
              {monthsSinceLast}
              <small>개월 경과</small>
            </span>
          </div>
          <div className="stat-card">
            <span className="sc-title">
              다음 업데이트
              <br />
              가능성
            </span>
            <span
              className="sc-val sc-val-sm"
              style={{ color: possibility.color }}
            >
              {possibility.text}
            </span>
          </div>
        </section>

        {/* 출시 간격 추이 */}
        <section className="card">
          <h2>📈 출시 간격 추이</h2>
          <p className="card-sub">간격이 길어질수록 신제품 가능성 ↑</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart
              data={gaps}
              margin={{ top: 12, right: 12, left: -28, bottom: 4 }}
            >
              <XAxis dataKey="name" hide />
              <YAxis
                tick={{ fontSize: 10, fill: '#64748b' }}
                tickFormatter={(v) => `${v}m`}
                domain={['dataMin - 2', 'dataMax + 2']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="gap"
                stroke={meta.color}
                strokeWidth={2}
                dot={(props) => {
                  const isLast = props.index === gaps.length - 1
                  return (
                    <Dot
                      {...props}
                      r={isLast ? 6 : 4}
                      fill={isLast ? meta.color : '#1e293b'}
                      stroke={meta.color}
                      strokeWidth={2}
                    />
                  )
                }}
                activeDot={{ r: 6, fill: meta.color }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="trend-labels">
            {gaps.map((g, i) => (
              <span key={i} className="trend-label">
                {g.gap}m
              </span>
            ))}
          </div>
        </section>

        {/* 현재 판단 */}
        <section
          className={`rec-card ${shouldWait ? 'wait' : 'buy'}`}
          style={{ borderColor: shouldWait ? '#f59e0b' : '#10b981' }}
        >
          <div className="rec-icon">{shouldWait ? '⏳' : '🛒'}</div>
          <div>
            <h3>
              {shouldWait ? '조금 더 기다려요' : '지금 사도 괜찮아요'}
            </h3>
            <p>
              {shouldWait
                ? `평균 주기(${avg}개월) 기준, 약 ${remaining}개월 뒤 신제품이 예상돼요. 가을 이벤트 전이라면 기다려보세요.`
                : `이미 평균 주기(${avg}개월)를 ${Math.abs(remaining)}개월 넘었어요. 신제품 발표가 임박했거나, 지금 구매해도 후회 없는 타이밍이에요.`}
            </p>
          </div>
        </section>

        <p className="disclaimer">
          * Apple 공식 발표일 기준 · 비공식 분석 · 실제 출시일과 다를 수 있음
        </p>
      </div>
    </div>
  )
}
