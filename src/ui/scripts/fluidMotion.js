/**
 * Apple Fluid Interfaces 轻量零依赖物理动效模块
 * 基于 WWDC "Designing Fluid Interfaces"：
 * - appleProjectVelocity: 指数衰减动量预测
 * - appleRubberband: 边界渐进橡皮筋阻尼
 * - createAppleSpring: 可打断、速度连续的阻尼弹簧求解器
 * - initSheetGestures: 移动端底部 Sheet 跟手下拉与惯性关闭
 */
export function getFluidMotionCode() {
	return `    // ========== Apple Fluid Motion 模块 ==========
    function applePrefersReducedMotion() {
      return Boolean(
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    }

    function appleNowMs() {
      return (typeof window !== 'undefined' && window.performance && typeof window.performance.now === 'function')
        ? window.performance.now()
        : Date.now();
    }

    /** Apple 指数衰减动量预测函数（velocity: px/s） */
    function appleProjectVelocity(velocityPxPerSec, decelerationRate = 0.998) {
      if (!Number.isFinite(velocityPxPerSec) || decelerationRate <= 0 || decelerationRate >= 1) return 0;
      return (velocityPxPerSec / 1000) * decelerationRate / (1 - decelerationRate);
    }

    /** Apple 渐进式边界橡皮筋阻尼 */
    function appleRubberband(overshoot, dimension, constant = 0.55) {
      const safeDim = Math.max(1, Number(dimension) || 1);
      if (!Number.isFinite(overshoot) || overshoot === 0) return 0;
      return (overshoot * safeDim * constant) / (safeDim + constant * Math.abs(overshoot));
    }

    /**
     * 可打断、速度连续的弹簧控制器
     * 参数使用 Apple 的 (dampingRatio, response)：
     * - dampingRatio = 1.0 临界阻尼（无回弹）
     * - dampingRatio ~ 0.8 轻微弹性（仅用于手势/动量释放）
     */
    function createAppleSpring(options = {}) {
      const onUpdate = typeof options.onUpdate === 'function' ? options.onUpdate : () => {};
      const onRest = typeof options.onRest === 'function' ? options.onRest : () => {};
      let value = Number.isFinite(options.initial) ? options.initial : 0;
      let target = value;
      let velocity = 0;
      let dampingRatio = Number.isFinite(options.dampingRatio) ? options.dampingRatio : 1.0;
      let response = Number.isFinite(options.response) && options.response > 0.01 ? options.response : 0.34;
      let rafId = null;
      let lastTime = 0;

      function stop() {
        if (rafId !== null && typeof cancelAnimationFrame === 'function') {
          cancelAnimationFrame(rafId);
        }
        rafId = null;
        lastTime = 0;
      }

      function step(now) {
        const frameDt = Math.min(0.064, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        const omega = (2 * Math.PI) / response;
        const stiffness = omega * omega;
        const damping = 2 * dampingRatio * omega;
        const maxSubStep = 0.008;
        let remaining = frameDt;
        let displacement = value - target;
        while (remaining > 0) {
          const dt = Math.min(maxSubStep, remaining);
          displacement = value - target;
          const accel = -stiffness * displacement - damping * velocity;
          velocity += accel * dt;
          value += velocity * dt;
          remaining -= dt;
        }
        displacement = value - target;

        if (Math.abs(displacement) < 0.35 && Math.abs(velocity) < 1.5) {
          value = target;
          velocity = 0;
          rafId = null;
          lastTime = 0;
          onUpdate(value);
          onRest(value);
          return;
        }
        onUpdate(value);
        rafId = requestAnimationFrame(step);
      }

      return {
        get value() { return value; },
        get velocity() { return velocity; },
        get isRunning() { return rafId !== null; },
        setImmediate(nextValue) {
          stop();
          value = nextValue;
          target = nextValue;
          velocity = 0;
          onUpdate(value);
        },
        to(nextTarget, config = {}) {
          target = nextTarget;
          if (Number.isFinite(config.velocity)) velocity = config.velocity;
          if (Number.isFinite(config.dampingRatio)) dampingRatio = config.dampingRatio;
          if (Number.isFinite(config.response) && config.response > 0.01) response = config.response;
          if (applePrefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
            stop();
            value = target;
            velocity = 0;
            onUpdate(value);
            onRest(value);
            return;
          }
          if (rafId === null) {
            lastTime = appleNowMs();
            rafId = requestAnimationFrame(step);
          }
        },
        stop
      };
    }

    let sheetGesturesInitialized = false;

    /** 为移动端底部 Sheet 添加跟手下拉与惯性关闭（严格复用 modalDismissal 契约） */
    function initSheetGestures() {
      if (sheetGesturesInitialized) return;
      if (typeof document === 'undefined' || typeof window === 'undefined') return;
      if (!('PointerEvent' in window)) return;
      sheetGesturesInitialized = true;

      let activeSheet = null;
      const springs = new WeakMap();

      function isMobileViewport() {
        return typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 768px)').matches;
      }

      function getSheetSpring(content, modal) {
        let spring = springs.get(content);
        if (!spring) {
          spring = createAppleSpring({
            initial: 0,
            dampingRatio: 1.0,
            response: 0.32,
            onUpdate(y) {
              content.style.transform = 'translateY(' + y.toFixed(2) + 'px)';
              const progress = Math.max(0, Math.min(1, y / 280));
              modal.style.backgroundColor = progress > 0
                ? 'rgba(0, 0, 0, ' + (0.36 * (1 - progress * 0.65)).toFixed(3) + ')'
                : '';
            },
            onRest(y) {
              if (y === 0) {
                content.style.removeProperty('transform');
                modal.style.removeProperty('background-color');
              }
            }
          });
          springs.set(content, spring);
        }
        return spring;
      }

      function sampleVelocity(history, now) {
        const recent = history.filter(item => (now - item.t) <= 120);
        if (recent.length < 2) return 0;
        const newest = recent[recent.length - 1];
        const oldest = recent[0];
        const dt = newest.t - oldest.t;
        if (dt <= 0) return 0;
        return ((newest.y - oldest.y) / dt) * 1000;
      }

      function onPointerDown(e) {
        if (!isMobileViewport() || applePrefersReducedMotion()) return;
        if (e.button !== undefined && e.button !== 0) return;
        const header = e.target && e.target.closest ? e.target.closest('.modal-header') : null;
        if (!header) return;
        if (e.target.closest('button, a, input, select, textarea')) return;
        const modal = header.closest('.modal');
        if (!modal || !modal.classList.contains('show') || modal.classList.contains('confirm-dialog-modal')) return;
        if (typeof getTopModal === 'function' && getTopModal() !== modal) return;
        const content = modal.querySelector('.modal-content');
        if (!content) return;

        const spring = getSheetSpring(content, modal);
        const startOffset = spring.isRunning ? spring.value : 0;
        spring.stop();

        activeSheet = {
          pointerId: e.pointerId,
          modal,
          content,
          header,
          spring,
          startY: e.clientY,
          startOffset,
          moved: false,
          currentY: startOffset,
          height: content.getBoundingClientRect().height || 400,
          history: [{ y: e.clientY, t: appleNowMs() }]
        };
        if (typeof header.setPointerCapture === 'function') {
          try { header.setPointerCapture(e.pointerId); } catch (_) { /* 合成事件可能不支持 capture */ }
        }
      }

      function onPointerMove(e) {
        if (!activeSheet || e.pointerId !== activeSheet.pointerId) return;
        const rawDelta = e.clientY - activeSheet.startY;
        const nextRawY = activeSheet.startOffset + rawDelta;
        if (!activeSheet.moved) {
          if (Math.abs(rawDelta) < 10) return;
          activeSheet.moved = true;
          activeSheet.modal.classList.add('is-sheet-dragging');
        }
        if (e.cancelable) e.preventDefault();
        const displayY = nextRawY < 0 ? appleRubberband(nextRawY, activeSheet.height, 0.4) : nextRawY;
        activeSheet.currentY = displayY;
        activeSheet.spring.setImmediate(displayY);
        const now = appleNowMs();
        activeSheet.history.push({ y: e.clientY, t: now });
        if (activeSheet.history.length > 5) activeSheet.history.shift();
      }

      function finishDrag(e) {
        if (!activeSheet || (e && e.pointerId !== undefined && e.pointerId !== activeSheet.pointerId)) return;
        const state = activeSheet;
        activeSheet = null;
        state.modal.classList.remove('is-sheet-dragging');
        if (!state.moved) return;

        const velocityY = sampleVelocity(state.history, appleNowMs());
        const projectedY = state.currentY + appleProjectVelocity(velocityY, 0.99);
        const threshold = Math.min(140, state.height * 0.32);

        if (state.currentY > 24 && projectedY > threshold) {
          const btn = typeof modalDismissButton === 'function' ? modalDismissButton(state.modal) : null;
          // 交由统一关闭流程，确保未保存表单仍会弹出确认
          state.spring.to(0, { velocity: velocityY, dampingRatio: 1.0, response: 0.32 });
          if (btn && typeof requestModalDismiss === 'function') {
            void requestModalDismiss(state.modal, btn);
          }
        } else {
          const bounceDamping = velocityY < -120 ? 0.84 : 1.0;
          state.spring.to(0, { velocity: velocityY, dampingRatio: bounceDamping, response: 0.34 });
        }
      }

      function cancelActiveSheet() {
        if (!activeSheet) return;
        const state = activeSheet;
        activeSheet = null;
        state.modal.classList.remove('is-sheet-dragging');
        state.spring.to(0, { velocity: 0, dampingRatio: 1.0, response: 0.28 });
      }

      document.addEventListener('pointerdown', onPointerDown, true);
      document.addEventListener('pointermove', onPointerMove, { passive: false, capture: true });
      document.addEventListener('pointerup', finishDrag, true);
      document.addEventListener('pointercancel', finishDrag, true);
      window.addEventListener('blur', cancelActiveSheet);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) cancelActiveSheet();
      });
    }
`;
}
