# Open Web Agent Workbench

一个可本地运行的静态网页 Agent 演示：把自然语言任务转换为**可审计的任务契约、执行轨迹、mock 工具证据和人工复核步骤**。它是从内部工作台中抽取出的安全展示骨架，不连接真实内网、云端服务、浏览器会话或凭据。

## 运行

```bash
python3 -m http.server 4173
# open http://localhost:4173
```

也可以直接双击 `index.html`。项目不需要 npm、构建器、CDN 或 API key。

## 设计重点

- **Fail-closed**：默认不联网、不执行命令、不读取文件、不接受凭据。
- **Contract first**：先展示目标、允许动作、禁止动作和证据要求，再运行演示工具。
- **Inspectable trace**：每一步显示在页面中，工具返回值不是隐藏的黑盒分数。
- **Human review**：外部影响前必须人工勾选复核；复核状态仅保存在页面内存。
- **Mock only**：`local.mock.evidence_scan` 返回固定的演示结果，不代表真实扫描。

## 从内部工程抽取的边界

内部 Babylon / Unified-MultiPhys Studio 具备更复杂的仿真数据压缩、门禁审计和控制面能力。本仓库只保留可公开表达的交互模式，不包含内部数据、轨迹、服务地址、token、账号、cookie、私有仓库代码或合作方资料。不要把任何真实凭据或内网 URL 放进 issue、截图或提交记录。

## 开源前检查

1. 运行 `python3 self_check.py`。
2. 逐文件检查是否误放个人数据、内部域名、密钥或大型实验产物。
3. 选择公开许可证并确认源工程及素材的再发布权。
4. 先在个人账号下建立公开仓库，再发布；不要直接公开内部仓库的分支或历史。

## Roadmap

- 可插拔的本地 tool adapter（默认仍为 mock）。
- JSONL 轨迹导出与可复核 evidence manifest。
- 只读的本地文件索引（显式目录授权后才启用）。
- 轻量 benchmark：契约违反、重复工具调用、证据缺失的回归样例。

## License

当前示例代码采用 MIT，详见 `LICENSE`。公开发布前仍需确认抽取代码、字体、图片和数据的许可边界。
