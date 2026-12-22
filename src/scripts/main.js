/* Điểm vào JS của toàn site. Mỗi module tự kiểm tra trang có phần tử của nó hay không. */
import { initNav } from './nav.js';
import { initMedia } from './media.js';
import { initReveal } from './reveal.js';
import { initQuiz } from './quiz.js';
import { initBatLoi } from './bat-loi.js';
import { initForm } from './form.js';
import { initTabs } from './tabs.js';
import { initEffects } from './effects.js';

initNav();
initMedia(); // chèn ảnh/video trước để hiệu ứng reveal áp dụng luôn cho nội dung mới
initReveal();
initQuiz();
initBatLoi();
initForm();
initTabs();
initEffects();
