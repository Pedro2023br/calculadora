let cur = '0', expr = '', op = null, prev = null, fresh = false;

const disp = document.getElementById('display');
const exprEl = document.getElementById('expr');

function update() {
  disp.textContent = cur;
  exprEl.textContent = expr;
}

function press(v) {
  if (v === 'AC') {
    cur = '0'; expr = ''; op = null; prev = null; fresh = false;

  } else if (v === '+/-') {
    cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur;

  } else if (v === '.') {
    if (!cur.includes('.') && !fresh) cur += '.';
    else if (fresh) { cur = '0.'; fresh = false; }

  } else if ('0123456789'.includes(v)) {
    if (fresh || cur === '0') { cur = v; fresh = false; }
    else cur += v;

  } else if (['+', '-', '*', '/'].includes(v)) {
    prev = parseFloat(cur);
    op = v;
    const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' };
    expr = cur + ' ' + sym[v];
    fresh = true;

  } else if (v === '=') {
    if (op && prev !== null) {
      const b = parseFloat(cur);
      const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' };
      expr = prev + ' ' + sym[op] + ' ' + cur + ' =';
      let r;
      if (op === '+') r = prev + b;
      else if (op === '-') r = prev - b;
      else if (op === '*') r = prev * b;
      else if (op === '/') r = b !== 0 ? prev / b : 'Erro';
      cur = typeof r === 'number' ? parseFloat(r.toFixed(10)).toString() : r;
      op = null; prev = null; fresh = true;
    }
  }

  update();
}

update();