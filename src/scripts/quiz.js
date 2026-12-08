import { $, $$ } from './dom.js';
import { QUIZ } from '../data/quiz.js';
export function initQuiz() {
  /* quiz */
  var Q = QUIZ;
  var quiz = $('#quiz');
  if (quiz) {
    var i = 0, score = 0, tpl = quiz.innerHTML;
    var show = function () {
      var c = Q[i];
      $('#qSub').textContent = c.s; $('#qStep').textContent = 'Câu ' + (i + 1) + '/' + Q.length;
      $('#qBar').style.width = ((i + 1) / Q.length * 100) + '%';
      $('#qText').textContent = c.q; $('#qExp').hidden = true; $('#qNext').hidden = true;
      $('#qOpts').innerHTML = c.o.map(function (o, k) { return '<button type="button" data-k="' + k + '">' + 'ABCD'[k] + '. ' + o + '</button>'; }).join('');
    };
    quiz.addEventListener('click', function (e) {
      var b = e.target.closest('#qOpts button');
      if (b && !b.disabled) {
        var c = Q[i], k = +b.dataset.k, ok = k === c.a; if (ok) score++;
        $$('#qOpts button').forEach(function (x, j) { x.disabled = true; if (j === c.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        var exp = $('#qExp'); exp.innerHTML = '<b>' + (ok ? '🎉 Chính xác!' : '😅 Chưa đúng rồi, đáp án là ' + 'ABCD'[c.a] + '.') + '</b>' + c.e; exp.hidden = false;
        var nx = $('#qNext'); nx.textContent = i < Q.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả →'; nx.hidden = false; nx.focus();
      } else if (e.target.closest('#qNext')) {
        if (++i < Q.length) return show();
        var msg = score === 4 ? 'Xuất sắc! Nền tảng của em rất chắc. Lên lớp cô, mình chinh phục câu vận dụng cao nhé!' : score >= 2 ? 'Khá lắm! Vài chỗ còn lấn cấn, học hiểu bản chất là sẽ hết sai ngay.' : 'Không sao cả! Đây đúng là lý do nên học lại từ gốc. Cô giúp em lấp từng lỗ hổng.';
        quiz.innerHTML = '<div class="q-done"><p class="muted">Kết quả của em</p><div class="score">' + score + '/4</div><p>' + msg + '</p><a class="btn btn-red btn-lg" href="#dang-ky">Đăng ký kiểm tra đầu vào miễn phí →</a><br><button type="button" class="btn btn-ghost btn-sm" id="qAgain">Làm lại từ đầu</button></div>';
        $('#qAgain').focus();
      } else if (e.target.closest('#qAgain')) {
        quiz.innerHTML = tpl; i = 0; score = 0; show(); $('#qOpts button').focus();
      }
    });
    show();
  }
}
