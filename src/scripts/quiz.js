import { $, $$ } from './dom.js';
import { QUIZ, GRADES } from '../data/quiz.js';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, ''); // link tạo bằng JS phải tự gắn tiền tố khi web nằm trong thư mục con

/** “Thử sức 30 giây”: chọn lớp 6–9, làm 4 câu, xem lời giải từng câu và kết quả cuối. */
export function initQuiz() {
  var quiz = $('#quiz');
  if (!quiz) return;
  var tpl = quiz.innerHTML, grade = GRADES[0], Q, i, score;

  var show = function () {
    var c = Q[i];
    $('#qSub').textContent = c.s;
    $('#qStep').textContent = 'Câu ' + (i + 1) + '/' + Q.length;
    $('#qBar').style.width = ((i + 1) / Q.length * 100) + '%';
    $('#qText').textContent = c.q;
    $('#qExp').hidden = true;
    $('#qNext').hidden = true;
    $('#qOpts').innerHTML = c.o.map(function (o, k) { return '<button type="button" data-k="' + k + '">' + 'ABCD'[k] + '. ' + o + '</button>'; }).join('');
  };
  var start = function (g) {
    grade = g; Q = QUIZ[g]; i = 0; score = 0;
    quiz.innerHTML = tpl;
    $$('[data-grade]', quiz).forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.grade === g); });
    show();
  };

  quiz.addEventListener('click', function (e) {
    var g = e.target.closest('[data-grade]');
    if (g) { start(+g.dataset.grade); $('#qOpts button').focus(); return; }
    var b = e.target.closest('#qOpts button');
    if (b && !b.disabled) {
      var c = Q[i], ok = +b.dataset.k === c.a;
      if (ok) score++;
      $$('#qOpts button').forEach(function (x, j) { x.disabled = true; if (j === c.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      var exp = $('#qExp');
      exp.innerHTML = '<b>' + (ok ? 'Chính xác!' : 'Chưa đúng, đáp án là ' + 'ABCD'[c.a] + '.') + '</b>' + c.e;
      exp.hidden = false;
      var nx = $('#qNext');
      nx.textContent = i < Q.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả';
      nx.hidden = false; nx.focus();
      return;
    }
    if (e.target.closest('#qNext')) {
      if (++i < Q.length) return show();
      var n = Q.length;
      var msg = score === n ? 'Xuất sắc! Nền tảng của em rất chắc. Lên lớp cô, mình chinh phục câu vận dụng cao nhé!'
        : score >= n / 2 ? 'Khá lắm! Vài chỗ còn lấn cấn, học hiểu bản chất thì sẽ bớt sai nhiều.'
        : 'Không sao cả! Đây đúng là lý do nên học lại từ gốc. Cô giúp em học lại từng phần.';
      var next = GRADES[(GRADES.indexOf(grade) + 1) % GRADES.length];
      quiz.innerHTML = '<div class="q-done"><p class="muted">Kết quả lớp ' + grade + ' của em</p><div class="score">' + score + '/' + n + '</div><p>' + msg + '</p>' +
        '<a class="btn btn-red btn-lg" href="' + BASE + '/lien-he/#dang-ky">Đăng ký kiểm tra miễn phí</a>' +
        '<div class="q-again"><button type="button" class="btn btn-ghost btn-sm" data-grade="' + grade + '">Làm lại</button><button type="button" class="btn btn-ghost btn-sm" data-grade="' + next + '">Thử đề lớp ' + next + '</button></div></div>';
      $('.q-again button').focus();
    }
  });
  start(grade);
}
