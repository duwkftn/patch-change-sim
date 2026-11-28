// scenarios/*.json → scenarios.js (file:// 로 열어도 시나리오를 읽을 수 있게 묶음)
// 사용: node build-scenarios.js   ('_'로 시작하는 파일은 제외)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'scenarios');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && !f.startsWith('_')).sort();
const list = files.map(f => {
  const s = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  s._file = 'scenarios/' + f;
  return s;
});
const out = '// 자동 생성 파일: node build-scenarios.js 로 다시 만드세요. 원본은 scenarios/*.json\n'
  + 'window.PATCH_SCENARIOS = ' + JSON.stringify(list, null, 1) + ';\n';
fs.writeFileSync(path.join(__dirname, 'scenarios.js'), out);
console.log('scenarios.js:', files.join(', '));
