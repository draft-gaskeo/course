import { PageShell } from '@/components/layout/PageShell';
import { CodeBlock } from '@/components/code/CodeBlock';
import { Icon } from '@/components/ui/Icon';

export function CheatsheetPage() {
  return (
    <PageShell>
      <div className="container cheatsheet-page">
        <header className="cheatsheet-head">
          <p className="eyebrow">Памятка</p>
          <h1>Шпаргалка по Python</h1>
          <p>
            Всё, что нужно для экзаменационной задачи, на одной странице. Можно распечатать или
            держать открытой рядом с заданиями.
          </p>
        </header>

        <div className="cheatsheet-grid">
          <section className="cheat-card">
            <h2>
              <Icon name="terminal" size={18} /> Ввод и вывод
            </h2>
            <CodeBlock
              title="Чтение и печать"
              code={`name = input()          # строка
age = int(input())      # целое
price = float(input())  # дробное

print("Привет")
print(name)
print(f"{name}: {age}")`}
            />
            <p>В проверяемых задачах не пиши текст внутри <code>input()</code>.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="code" size={18} /> Числа
            </h2>
            <CodeBlock
              title="Операции"
              code={`a + b   # сумма
a - b   # разность
a * b   # умножение
a / b   # всегда float
a // b  # целая часть
a % b   # остаток
a ** b  # степень`}
            />
            <p><code>int</code> — целое, <code>float</code> — дробное, <code>str</code> — строка.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="target" size={18} /> Формат ответа
            </h2>
            <CodeBlock
              title="round и формат"
              code={`average = total / n
print(round(average, 1))
print(f"{price:.2f}")`}
            />
            <p>Формат сохраняет знаки даже у целого числа: 100.0.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="compass" size={18} /> Условия
            </h2>
            <CodeBlock
              title="if / elif / else"
              code={`if x >= 80:
    print(5)
elif x >= 60:
    print(4)
else:
    print(2)

if 10 <= x <= 20:
    print("YES")`}
            />
            <p>Пороги ставь от строгого к мягкому. Отступ — 4 пробела.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="refresh" size={18} /> Циклы
            </h2>
            <CodeBlock
              title="for и while"
              code={`# range(n) даёт ровно n чисел: 0, 1, ..., n - 1
for i in range(n):
    print(i)

while n > 0:
    n = n // 10  # отбрасываем последнюю цифру`}
            />
            <p>В while меняй переменную условия, иначе цикл не закончится.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="award" size={18} /> Шаблон задачи
            </h2>
            <CodeBlock
              title="Сумма, счётчик, среднее"
              code={`n = int(input())
total = 0
count = 0

for i in range(n):
    x = int(input())
    total += x
    if x <= 40:
        count += 1

print(round(total / n, 1))
if count >= 2:
    print("YES")
else:
    print("NO")`}
            />
            <p>Один проход по данным собирает всё, что нужно для ответа.</p>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="alert" size={18} /> Частые ошибки
            </h2>
            <ul>
              <li><code>input()</code> без <code>int()</code> — получаем строку.</li>
              <li><code>input()</code> стоит вне цикла — читается одно число.</li>
              <li>Забыли двоеточие после <code>if</code> или <code>for</code>.</li>
              <li>Сломали отступ внутри блока.</li>
              <li><code>=</code> вместо <code>==</code> в условии.</li>
              <li><code>slow &gt; 2</code> вместо <code>slow &gt;= 2</code>.</li>
              <li>Лишний текст в выводе: проверка сравнивает всё.</li>
            </ul>
          </section>

          <section className="cheat-card">
            <h2>
              <Icon name="lightbulb" size={18} /> Мелочи, которые спасают
            </h2>
            <ul>
              <li>Правая граница <code>range</code> не включается.</li>
              <li><code>/</code> всегда даёт <code>float</code>, <code>//</code> — целую часть.</li>
              <li><code>%</code> — остаток; чётность: <code>x % 2 == 0</code>.</li>
              <li>Накопитель создаётся до цикла.</li>
              <li><code>YES</code> и <code>NO</code> — ровно заглавными буквами.</li>
              <li>Среднее считай после цикла и округляй: <code>round(total / n, 1)</code>.</li>
            </ul>
          </section>
        </div>
      </div>
    </PageShell>
  );
}







