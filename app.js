(() => {
  const $ = (id) => document.getElementById(id);
  const input = $('taskInput'), trace = $('trace');
  const safeText = (s) => String(s).replace(/[<>]/g, '');
  const localMock = (task) => ({ tool: 'local.mock.evidence_scan', result: { files_scanned: 0, network: false, credentials: false, note: '演示数据：没有读取任何文件。' }, task });
  function addTrace(title, detail) { const li = document.createElement('li'); li.innerHTML = `<strong>${safeText(title)}</strong><br><span>${safeText(detail)}</span>`; trace.appendChild(li); }
  function reset() { input.value=''; ['goal','allowed','evidence'].forEach(id => $(id).textContent='—'); $('contractState').textContent='未生成'; $('traceState').textContent='等待输入'; $('reviewState').textContent='必须复核'; $('reviewState').className='state warn'; $('reviewText').textContent='Agent 不能代表用户确认外部影响。检查计划、工具输出和证据后，再决定是否继续。'; trace.innerHTML='<li class="empty">输入任务后生成可复核轨迹</li>'; $('checkPlan').checked=false; $('checkEvidence').checked=false; $('approveBtn').disabled=true; }
  $('planBtn').addEventListener('click', () => { const task = input.value.trim(); if (!task) { input.focus(); return; } $('goal').textContent = task; $('allowed').textContent='生成计划、调用本地 mock tool、展示证据'; $('evidence').textContent='原始工具返回值 + 执行状态 + 人工复核'; $('contractState').textContent='已生成'; $('contractState').className='state ok'; $('traceState').textContent='本地演练'; trace.innerHTML=''; addTrace('1 · 解析任务','提取目标，不推断未提供的权限或数据。'); addTrace('2 · 契约检查','确认仅允许本地 mock tool；外部网络和凭据路径已禁用。'); const out=localMock(task); addTrace('3 · 运行 mock tool', `${out.tool} → ${out.result.note}`); addTrace('4 · 等待人工复核','计划没有自动提交、发布或写入动作。'); $('reviewText').textContent='计划和 mock 输出已生成。请检查是否符合预期，再手动标记复核。'; });
  $('resetBtn').addEventListener('click', reset);
  const sync=()=> $('approveBtn').disabled=!($('checkPlan').checked && $('checkEvidence').checked);
  $('checkPlan').addEventListener('change',sync); $('checkEvidence').addEventListener('change',sync);
  $('approveBtn').addEventListener('click',()=>{ $('reviewState').textContent='已人工复核'; $('reviewState').className='state ok'; $('traceState').textContent='复核完成'; $('reviewText').textContent='人工复核已记录（仅在本页面内存中，刷新后清除）。'; });
})();
