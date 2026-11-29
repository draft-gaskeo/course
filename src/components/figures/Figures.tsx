type FigureKind = 'variable' | 'io' | 'if' | 'loop' | 'for' | 'accumulator';

const text = {
  fontFamily: 'var(--font-sans)',
  fill: 'var(--ink)',
};

export function Figure({ kind, caption }: { kind: FigureKind; caption: string }) {
  return (
    <figure className={`figure figure--${kind}`}>
      <div className="figure__canvas">
        {kind === 'variable' ? <VariableFigure /> : null}
        {kind === 'io' ? <IOFigure /> : null}
        {kind === 'if' ? <IfFigure /> : null}
        {kind === 'loop' ? <LoopFigure /> : null}
        {kind === 'for' ? <ForFigure /> : null}
        {kind === 'accumulator' ? <AccumulatorFigure /> : null}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function VariableFigure() {
  return (
    <svg viewBox="0 0 640 230" role="img" aria-label="Коробка переменной speed: значение 60 заменяется на 42">
      <rect x="40" y="46" width="220" height="120" rx="16" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="150" y="76" textAnchor="middle" style={{ ...text, fontSize: 15, fill: 'var(--muted)' }}>
        переменная
      </text>
      <text x="150" y="112" textAnchor="middle" style={{ ...text, fontSize: 26, fontWeight: 700 }}>
        speed
      </text>
      <text x="150" y="142" textAnchor="middle" style={{ ...text, fontSize: 14, fill: 'var(--muted)' }}>
        name
      </text>

      <path d="M275 106h56" stroke="var(--primary)" strokeWidth="3" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--primary)" />
        </marker>
      </defs>

      <rect x="345" y="38" width="250" height="62" rx="14" fill="var(--primary-soft)" stroke="var(--primary)" />
      <text x="470" y="64" textAnchor="middle" style={{ ...text, fontSize: 13, fill: 'var(--muted)' }}>
        было
      </text>
      <text x="470" y="86" textAnchor="middle" style={{ ...text, fontSize: 24, fontWeight: 700 }}>
        60
      </text>

      <rect x="345" y="116" width="250" height="62" rx="14" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="470" y="142" textAnchor="middle" style={{ ...text, fontSize: 13, fill: 'var(--muted)' }}>
        стало после speed = 42
      </text>
      <text x="470" y="166" textAnchor="middle" style={{ ...text, fontSize: 24, fontWeight: 700 }}>
        42
      </text>

      <text x="345" y="208" style={{ ...text, fontSize: 13, fill: 'var(--muted)' }}>
        Старое значение 60 больше не хранится.
      </text>
    </svg>
  );
}

function IOFigure() {
  return (
    <svg viewBox="0 0 700 230" role="img" aria-label="Поток данных: клавиатура, input, программа, print, экран">
      {[
        { x: 20, label: 'Клавиатура', sub: '4\\n60\\n40…' },
        { x: 190, label: 'input()', sub: 'читает строку' },
        { x: 360, label: 'Программа', sub: 'sum, if, print' },
        { x: 530, label: 'print()', sub: 'пишет текст' },
        { x: 665, label: 'Экран', sub: '52.5\\nYES' },
      ].map((item, index) => (
        <g key={item.label}>
          <rect
            x={item.x}
            y="72"
            width={index === 4 ? 0 : 135}
            height="76"
            rx="14"
            fill={index === 2 ? 'var(--primary-soft)' : 'var(--surface)'}
            stroke={index === 2 ? 'var(--primary)' : 'var(--border-strong)'}
            opacity={index === 4 ? 0 : 1}
          />
          {index < 4 ? (
            <>
              <text x={item.x + 67} y="101" textAnchor="middle" style={{ ...text, fontSize: 14, fontWeight: 650 }}>
                {item.label}
              </text>
              <text x={item.x + 67} y="124" textAnchor="middle" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
                {item.sub}
              </text>
            </>
          ) : null}
          {index > 0 && index < 4 ? (
            <path
              d={`M${item.x - 28} 110h20`}
              stroke="var(--primary)"
              strokeWidth="2.5"
              markerEnd="url(#io-arrow)"
            />
          ) : null}
        </g>
      ))}
      <defs>
        <marker id="io-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--primary)" />
        </marker>
      </defs>
      <rect x="545" y="60" width="135" height="100" rx="16" fill="var(--code-bg)" stroke="var(--border)" />
      <text x="612" y="88" textAnchor="middle" style={{ ...text, fontSize: 13, fill: '#9ca3af' }}>
        Экран
      </text>
      <text x="612" y="114" textAnchor="middle" style={{ ...text, fontSize: 16, fill: '#e5e7eb', fontFamily: 'var(--font-mono)' }}>
        52.5
      </text>
      <text x="612" y="138" textAnchor="middle" style={{ ...text, fontSize: 16, fill: '#e5e7eb', fontFamily: 'var(--font-mono)' }}>
        YES
      </text>
      <path d="M492 110h42" stroke="var(--primary)" strokeWidth="2.5" markerEnd="url(#io-arrow)" />
    </svg>
  );
}

function IfFigure() {
  return (
    <svg viewBox="0 0 640 280" role="img" aria-label="Ветвление if для speed = 35: условие speed меньше или равно 40 истинно, поэтому выполняется print Медленно">
      <rect x="30" y="110" width="140" height="56" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="100" y="143" textAnchor="middle" style={{ ...text, fontSize: 15 }}>
        speed = 35
      </text>
      <path d="M170 138h60" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#if-arrow)" />
      <path
        d="M300 78 410 138 300 198 190 138Z"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <text x="300" y="134" textAnchor="middle" style={{ ...text, fontSize: 14, fontWeight: 650 }}>
        speed &lt;= 40?
      </text>
      <text x="300" y="154" textAnchor="middle" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
        True или False
      </text>
      <path d="M410 138h55" stroke="var(--success)" strokeWidth="2.5" markerEnd="url(#if-green)" />
      <text x="430" y="128" style={{ ...text, fontSize: 13, fill: 'var(--success)' }}>
        True
      </text>
      <path d="M300 198v34h105" stroke="var(--danger)" strokeWidth="2.5" fill="none" markerEnd="url(#if-red)" />
      <text x="312" y="220" style={{ ...text, fontSize: 13, fill: 'var(--danger)' }}>
        False
      </text>
      <rect x="470" y="102" width="145" height="70" rx="14" fill="var(--success-soft)" stroke="var(--success)" />
      <text x="542" y="130" textAnchor="middle" style={{ ...text, fontSize: 14, fontWeight: 650 }}>
        print("Медленно")
      </text>
      <text x="542" y="152" textAnchor="middle" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
        ветка if
      </text>
      <rect x="410" y="218" width="205" height="46" rx="14" fill="var(--danger-soft)" stroke="var(--danger)" />
      <text x="512" y="246" textAnchor="middle" style={{ ...text, fontSize: 13 }}>
        print("Быстро")
      </text>
      <defs>
        <marker id="if-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--muted)" />
        </marker>
        <marker id="if-green" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--success)" />
        </marker>
        <marker id="if-red" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--danger)" />
        </marker>
      </defs>
    </svg>
  );
}

function ForFigure() {
  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label="Цикл for i in range(3): проверка, остались ли числа, тело print(i), возврат к проверке"
    >
      <rect x="225" y="18" width="190" height="46" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="320" y="46" textAnchor="middle" style={{ ...text, fontSize: 14 }}>
        for i in range(3)
      </text>
      <path d="M320 64v42" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#for-arrow)" />
      <path d="M320 106l92 44-92 44-92-44Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="320" y="144" textAnchor="middle" style={{ ...text, fontSize: 13, fontWeight: 650 }}>
        остались числа?
      </text>
      <text x="320" y="162" textAnchor="middle" style={{ ...text, fontSize: 11, fill: 'var(--muted)' }}>
        i = 0, 1, 2
      </text>
      <path d="M320 194v38" stroke="var(--success)" strokeWidth="2.5" markerEnd="url(#for-green)" />
      <text x="332" y="216" style={{ ...text, fontSize: 12, fill: 'var(--success)' }}>
        да
      </text>
      <rect x="235" y="236" width="170" height="46" rx="12" fill="var(--success-soft)" stroke="var(--success)" />
      <text x="320" y="264" textAnchor="middle" style={{ ...text, fontSize: 14 }}>
        print(i)
      </text>
      <path
        d="M405 259h62V150h-50"
        stroke="var(--primary)"
        strokeWidth="2.5"
        fill="none"
        markerEnd="url(#for-blue)"
      />
      <text x="472" y="205" style={{ ...text, fontSize: 11, fill: 'var(--muted)' }}>
        следующее i
      </text>
      <path d="M412 150h62" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#for-red)" />
      <text x="425" y="140" style={{ ...text, fontSize: 12, fill: 'var(--danger)' }}>
        нет
      </text>
      <rect x="478" y="126" width="96" height="48" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="526" y="155" textAnchor="middle" style={{ ...text, fontSize: 13 }}>
        выход
      </text>
      <defs>
        <marker id="for-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--muted)" />
        </marker>
        <marker id="for-green" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--success)" />
        </marker>
        <marker id="for-blue" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--primary)" />
        </marker>
        <marker id="for-red" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--danger)" />
        </marker>
      </defs>
    </svg>
  );
}

function LoopFigure() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Цикл: инициализация, проверка условия, тело, изменение переменной, возврат к условию">
      <rect x="240" y="18" width="160" height="48" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="320" y="48" textAnchor="middle" style={{ ...text, fontSize: 14 }}>
        total = 0
      </text>
      <path d="M320 66v34" stroke="var(--muted)" strokeWidth="2" markerEnd="url(#loop-arrow)" />
      <path d="M320 118l70 38-70 38-70-38Z" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="320" y="152" textAnchor="middle" style={{ ...text, fontSize: 13, fontWeight: 650 }}>
        есть ещё
      </text>
      <text x="320" y="170" textAnchor="middle" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
        число?
      </text>
      <path d="M320 194v34" stroke="var(--success)" strokeWidth="2.5" markerEnd="url(#loop-green)" />
      <text x="332" y="214" style={{ ...text, fontSize: 12, fill: 'var(--success)' }}>
        да
      </text>
      <rect x="210" y="228" width="220" height="48" rx="12" fill="var(--success-soft)" stroke="var(--success)" />
      <text x="320" y="258" textAnchor="middle" style={{ ...text, fontSize: 14 }}>
        total += speed
      </text>
      <path d="M430 252h88V156h-78" stroke="var(--primary)" strokeWidth="2.5" fill="none" markerEnd="url(#loop-blue)" />
      <text x="536" y="206" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
        следующая скорость
      </text>
      <path d="M390 156h60" stroke="var(--danger)" strokeWidth="2.5" markerEnd="url(#loop-red)" />
      <text x="412" y="146" style={{ ...text, fontSize: 12, fill: 'var(--danger)' }}>
        нет
      </text>
      <rect x="460" y="132" width="110" height="48" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
      <text x="515" y="161" textAnchor="middle" style={{ ...text, fontSize: 13 }}>
        выход
      </text>
      <defs>
        <marker id="loop-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--muted)" />
        </marker>
        <marker id="loop-green" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--success)" />
        </marker>
        <marker id="loop-blue" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--primary)" />
        </marker>
        <marker id="loop-red" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--danger)" />
        </marker>
      </defs>
    </svg>
  );
}

function AccumulatorFigure() {
  return (
    <svg viewBox="0 0 760 260" role="img" aria-label="Накопление суммы: total растёт от 0 до 60 на числах 10, 20 и 30">
      <text x="30" y="42" style={{ ...text, fontSize: 15, fontWeight: 650 }}>
        total
      </text>
      {[
        { x: 30, value: '0', label: 'до цикла' },
        { x: 210, value: '10', label: '+ 10' },
        { x: 390, value: '30', label: '+ 20' },
        { x: 570, value: '60', label: '+ 30' },
      ].map((item) => (
        <g key={item.value}>
          <rect x={item.x} y="68" width="145" height="80" rx="14" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x={item.x + 72} y="112" textAnchor="middle" style={{ ...text, fontSize: 28, fontWeight: 700 }}>
            {item.value}
          </text>
          <text x={item.x + 72} y="136" textAnchor="middle" style={{ ...text, fontSize: 12, fill: 'var(--muted)' }}>
            {item.label}
          </text>
        </g>
      ))}
      {[175, 355, 535].map((x) => (
        <path key={x} d={`M${x} 108h28`} stroke="var(--primary)" strokeWidth="2.5" markerEnd="url(#acc-arrow)" />
      ))}
      <defs>
        <marker id="acc-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto">
          <path d="M0 0l6 3-6 3Z" fill="var(--primary)" />
        </marker>
      </defs>
      <text x="30" y="196" style={{ ...text, fontSize: 13, fill: 'var(--muted)' }}>
        total += number — это total = total + number.
      </text>
      <text x="30" y="220" style={{ ...text, fontSize: 13, fill: 'var(--muted)' }}>
        Переменная всё время хранит новое значение.
      </text>
    </svg>
  );
}





