const assert = require('node:assert/strict');
const { NativeImeAdapter } = require('./build/typing-evaluatior.js');

class FakeControl extends EventTarget {
  value = '';
  fire(type, props = {}) {
    const event = new Event(type);
    Object.assign(event, props);
    this.dispatchEvent(event);
  }
}

class FakeEvaluation {
  calls = [];
  updateText(value, isComposing = false) {
    const result = { value, isComposing };
    this.calls.push(result);
    return result;
  }
}

const evaluation = new FakeEvaluation();
const control = new FakeControl();
const adapter = new NativeImeAdapter(evaluation);
adapter.attach(control);

assert.deepEqual(evaluation.calls.at(-1), { value: '', isComposing: false });

// Typical Korean IME composition sequence.
control.fire('compositionstart');
assert.equal(adapter.isComposing, true);
assert.equal(evaluation.calls.at(-1).isComposing, true);

control.value = 'ㅎ';
control.fire('input', { isComposing: true, data: 'ㅎ' });
assert.deepEqual(evaluation.calls.at(-1), { value: 'ㅎ', isComposing: true });

control.value = '하';
control.fire('input', { isComposing: true, data: 'ㅏ' });
assert.deepEqual(evaluation.calls.at(-1), { value: '하', isComposing: true });

control.value = '한';
control.fire('compositionend', { data: '한' });
assert.equal(adapter.isComposing, false);
assert.deepEqual(evaluation.calls.at(-1), { value: '한', isComposing: false });

// Final input after compositionend is allowed and harmless.
control.fire('input', { isComposing: false, data: '한' });
assert.deepEqual(evaluation.calls.at(-1), { value: '한', isComposing: false });

// Whole-value sync covers deletion, paste and cursor edits.
control.value = '한글';
control.fire('input', { inputType: 'insertFromPaste', isComposing: false });
assert.deepEqual(evaluation.calls.at(-1), { value: '한글', isComposing: false });

control.value = '한';
control.fire('input', { inputType: 'deleteContentBackward', isComposing: false });
assert.deepEqual(evaluation.calls.at(-1), { value: '한', isComposing: false });

// Blur must not leave the evaluator in a composing state.
control.fire('compositionstart');
control.value = '한글';
control.fire('blur');
assert.equal(adapter.isComposing, false);
assert.deepEqual(evaluation.calls.at(-1), { value: '한글', isComposing: false });

// Detach removes listeners.
const countBeforeDetach = evaluation.calls.length;
adapter.detach();
control.value = 'ignored';
control.fire('input', { isComposing: false });
assert.equal(evaluation.calls.length, countBeforeDetach);

console.log('Passed 12 native IME adapter checks.');
