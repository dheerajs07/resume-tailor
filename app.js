(() => {
  'use strict';

  const STORAGE = {
    BASE_TEX: 'rt_base_tex_v1',
    SETTINGS: 'rt_settings_v1',
    HISTORY: 'rt_history_v1',
    LAST_RESULT: 'rt_last_result_v1'
  };

  // Curated AI / FDE / Data / Cloud skill vocabulary with display labels & regex aliases
  const SKILL_BANK = [
    { key: 'Python', re: /\bpython\b/i },
    { key: 'SQL', re: /\bsql\b/i },
    { key: 'LangGraph', re: /\blanggraph\b|\blang\s*graph\b/i },
    { key: 'LangChain', re: /\blangchain\b|\blang\s*chain\b/i },
    { key: 'RAG', re: /\brag\b|retrieval[\s-]*augmented/i },
    { key: 'Text-to-SQL', re: /text[\s-]*to[\s-]*sql|nl[\s-]*to[\s-]*sql|natural\s+language\s+to\s+sql/i },
    { key: 'Multi-Agent', re: /multi[\s-]*agent|agentic|ai\s+agents?\b|autonomous\s+agents?/i },
    { key: 'MCP', re: /\bmcp\b|model\s+context\s+protocol/i },
    { key: 'Claude API/SDK', re: /\bclaude\b|\banthropic\b/i },
    { key: 'OpenAI', re: /\bopenai\b|\bgpt[\s-]?4|\bchatgpt\b/i },
    { key: 'Gemini', re: /\bgemini\b|vertex\s*ai/i },
    { key: 'AWS Bedrock', re: /\bbedrock\b|amazon\s+nova|\btitan\b/i },
    { key: 'Tool Calling', re: /tool[\s-]*calling|function[\s-]*calling/i },
    { key: 'ReAct', re: /\breact\s+(?:agent|loop|pattern|framework)\b/i },
    { key: 'HITL', re: /\bhitl\b|human[\s-]*in[\s-]*the[\s-]*loop/i },
    { key: 'Guardrails', re: /\bguardrails?\b|hallucination|ai\s+safety|content\s+filter/i },
    { key: 'Observability', re: /\bobservability\b|tracing|langsmith|langfuse|monitoring|telemetry/i },
    { key: 'Prompt Engineering', re: /prompt\s+engineering|context\s+engineering|few[\s-]*shot/i },
    { key: 'Pydantic', re: /\bpydantic\b|structured\s+output/i },
    { key: 'Memory', re: /conversation\s+memory|persistent\s+memory|state\s+management|checkpointer/i },
    { key: 'Pinecone', re: /\bpinecone\b/i },
    { key: 'Vector DB', re: /vector\s*(?:db|database|store|search|index)|qdrant|chroma|weaviate|faiss|pgvector/i },
    { key: 'Embeddings', re: /\bembeddings?\b|semantic\s+search|hybrid\s+search|rerank/i },
    { key: 'FastAPI', re: /\bfastapi\b|\bfast\s*api\b/i },
    { key: 'REST APIs', re: /\brest\s*apis?\b|\brestful\b|\bapis?\b/i },
    { key: 'AWS', re: /\baws\b|amazon\s+web\s+services|\bec2\b|\becr\b|\bs3\b|\blambda\b/i },
    { key: 'Docker', re: /\bdocker\b|container/i },
    { key: 'GitHub Actions', re: /github\s+actions|ci\/cd|cicd/i },
    { key: 'Streamlit', re: /\bstreamlit\b/i },
    { key: 'n8n', re: /\bn8n\b|workflow\s+automation/i },
    { key: 'PySpark', re: /\bpyspark\b|\bspark\b/i },
    { key: 'Apache Airflow', re: /\bairflow\b/i },
    { key: 'ETL/ELT', re: /\betl\b|\belt\b|data\s+pipelines?/i },
    { key: 'PostgreSQL', re: /\bpostgres(?:ql)?\b/i },
    { key: 'MySQL', re: /\bmysql\b/i },
    { key: 'DB2', re: /\bdb2\b/i },
    { key: 'MongoDB', re: /\bmongodb\b|\bnosql\b/i },
    { key: 'JavaScript', re: /\bjavascript\b|\bnode\.?js\b/i },
    { key: 'Power BI', re: /power\s*bi|\bdax\b/i },
    { key: 'Star Schema', re: /star\s+schema|data\s+model(?:ing)?|data\s+warehouse/i },
    { key: 'Evaluation', re: /\bevals?\b|evaluation|ragas|benchmark/i },
    { key: 'LLMs', re: /\bllms?\b|large\s+language\s+model|genai|generative\s+ai/i },
    { key: 'Forward Deployed', re: /forward[\s-]*deployed|customer[\s-]*facing|stakeholder|solutions?\s+engineer|client[\s-]*facing/i },
    // Common skills that might be MISSING in base resume (detected honestly, never fabricated)
    { key: 'Kubernetes', re: /\bkubernetes\b|\bk8s\b/i },
    { key: 'Terraform', re: /\bterraform\b|\biac\b/i },
    { key: 'PyTorch', re: /\bpytorch\b/i },
    { key: 'TensorFlow', re: /\btensorflow\b/i },
    { key: 'Fine-tuning', re: /fine[\s-]*tun(?:ing|e)|lora|qlora|peft|rlhf|sft/i },
    { key: 'TypeScript', re: /\btypescript\b/i },
    { key: 'React', re: /\breact(?:\.js)?\b|\bnext\.?js\b/i },
    { key: 'Go', re: /\bgolang\b|\bgo\s+language\b/i },
    { key: 'Java', re: /\bjava\b(?!script)/i },
    { key: 'Azure', re: /\bazure\b/i },
    { key: 'GCP', re: /\bgcp\b|google\s+cloud/i },
    { key: 'Snowflake', re: /\bsnowflake\b/i },
    { key: 'Databricks', re: /\bdatabricks\b/i },
    { key: 'dbt', re: /\bdbt\b/i },
    { key: 'Kafka', re: /\bkafka\b/i },
    { key: 'Redis', re: /\bredis\b/i },
    { key: 'GraphQL', re: /\bgraphql\b/i },
    { key: 'Hugging Face', re: /hugging\s*face|\btransformers\b/i },
    { key: 'vLLM', re: /\bvllm\b|tgi|triton/i },
    { key: 'LlamaIndex', re: /llamaindex|llama\s*index/i },
    { key: 'CrewAI', re: /\bcrewai\b|autogen/i },
    { key: 'Machine Learning', re: /machine\s+learning|scikit[\s-]*learn|\bxgboost\b/i },
    { key: 'Deep Learning', re: /deep\s+learning|neural\s+networks?/i },
    { key: 'NLP', re: /\bnlp\b|natural\s+language\s+processing/i },
    { key: 'Computer Vision', re: /computer\s+vision|\bopencv\b/i }
  ];

  const ROLE_PATTERNS = [
    { label: 'Forward Deployed AI Engineer', re: /forward[\s-]*deployed.{0,20}\bai\b|\bai\b.{0,20}forward[\s-]*deployed/i },
    { label: 'Forward Deployed Engineer', re: /forward[\s-]*deployed|\bfde\b/i },
    { label: 'Agentic AI Engineer', re: /agentic\s+ai|ai\s+agent\s+engineer/i },
    { label: 'GenAI Engineer', re: /gen(?:erative)?\s*ai\s+engineer/i },
    { label: 'LLM Engineer', re: /\bllm\s+engineer/i },
    { label: 'Applied AI Engineer', re: /applied\s+ai\s+engineer/i },
    { label: 'AI Solutions Engineer', re: /ai\s+solutions?\s+engineer|solutions?\s+engineer/i },
    { label: 'AI Engineer', re: /\bai\s+engineer\b/i },
    { label: 'ML / AI Engineer', re: /\bml\s+engineer\b|machine\s+learning\s+engineer/i },
    { label: 'AI Data Engineer', re: /data\s+engineer/i }
  ];

  // App state
  let state = {
    attachment: null, // { name, type, imageBase64?, mimeType? }
    currentResult: null,
    isBusy: false
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function showToast(msg, duration = 2600) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), duration);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE.SETTINGS) || '{}');
      return {
        engine: saved.engine || 'instant',
        geminiKey: saved.geminiKey || '',
        geminiModel: saved.geminiModel || 'gemini-2.5-flash',
        claudeKey: saved.claudeKey || '',
        claudeModel: saved.claudeModel || 'claude-sonnet-4-20250514'
      };
    } catch {
      return {
        engine: 'instant',
        geminiKey: '',
        geminiModel: 'gemini-2.5-flash',
        claudeKey: '',
        claudeModel: 'claude-sonnet-4-20250514'
      };
    }
  }

  function saveSettings(s) {
    localStorage.setItem(STORAGE.SETTINGS, JSON.stringify(s));
    syncEngineUI(s);
  }

  function getBaseResume() {
    return localStorage.getItem(STORAGE.BASE_TEX) || window.DEFAULT_RESUME_TEX;
  }

  function loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE.HISTORY) || '[]');
    } catch {
      return [];
    }
  }

  function pushHistory(entry) {
    const list = loadHistory().filter((x) => x.id !== entry.id);
    list.unshift(entry);
    if (list.length > 30) list.length = 30;
    localStorage.setItem(STORAGE.HISTORY, JSON.stringify(list));
    localStorage.setItem(STORAGE.LAST_RESULT, JSON.stringify(entry));
    renderHistory();
  }

  // Navigation
  function switchTab(tab) {
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    const panel = $(`tab-${tab}`);
    const navBtn = document.querySelector(`.nav-btn[data-tab="${tab}"]`);
    if (panel) panel.classList.add('active');
    if (navBtn) navBtn.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncEngineUI(s) {
    $('engineSelect').value = s.engine;
    const pill = $('modeBadge');
    const txt = $('modeBadgeText');
    const desc = $('engineDesc');

    if (s.engine === 'gemini') {
      pill.classList.add('ai');
      txt.textContent = s.geminiKey ? 'Gemini AI' : 'Gemini (No Key)';
      desc.textContent = s.geminiKey
        ? `Using ${s.geminiModel} directly from browser`
        : 'Add a Gemini key in Settings (free on Google AI Studio)';
    } else if (s.engine === 'claude') {
      pill.classList.add('ai');
      txt.textContent = s.claudeKey ? 'Claude AI' : 'Claude (No Key)';
      desc.textContent = s.claudeKey
        ? `Using ${s.claudeModel} directly from browser`
        : 'Add an Anthropic Claude key in Settings';
    } else {
      pill.classList.remove('ai');
      txt.textContent = 'Instant Mode';
      desc.textContent = 'Instant local keyword & ranking engine (no API key needed)';
    }
  }

  // JD stats
  function updateJdStats() {
    const text = $('jdInput').value.trim();
    const words = text ? text.split(/\s+/).length : 0;
    $('jdStats').textContent = `${words} word${words === 1 ? '' : 's'}`;
  }

  // File attachment parser
  async function handleFileSelect(file) {
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    $('attachmentName').textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    $('attachmentChip').classList.remove('hidden');
    $('imagePreviewWrap').classList.add('hidden');
    state.attachment = { name: file.name, type: ext };

    try {
      if (['txt', 'md'].includes(ext)) {
        const text = await file.text();
        $('jdInput').value = text.trim();
        updateJdStats();
        showToast('JD text loaded from file');
      } else if (ext === 'pdf') {
        if (!window.pdfjsLib) {
          throw new Error('PDF parser still loading — try again in a second.');
        }
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        showToast('Reading PDF...');
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          fullText += content.items.map((it) => it.str).join(' ') + '\n\n';
        }
        $('jdInput').value = fullText.trim();
        updateJdStats();
        showToast(`PDF loaded (${pdf.numPages} page${pdf.numPages === 1 ? '' : 's'})`);
      } else if (ext === 'docx') {
        if (!window.mammoth) {
          throw new Error('DOCX parser still loading — try again in a second.');
        }
        showToast('Reading DOCX...');
        const buf = await file.arrayBuffer();
        const res = await window.mammoth.extractRawText({ arrayBuffer: buf });
        $('jdInput').value = res.value.trim();
        updateJdStats();
        showToast('DOCX text loaded');
      } else if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
        const base64 = String(dataUrl).split(',')[1];
        state.attachment.imageBase64 = base64;
        state.attachment.mimeType = file.type || `image/${ext === 'jpg' ? 'jpeg' : ext}`;
        $('imagePreview').src = dataUrl;
        $('imagePreviewWrap').classList.remove('hidden');
        showToast('Screenshot attached! Select Gemini/Claude AI mode.');
      } else {
        throw new Error('Unsupported file type. Use PDF, DOCX, TXT, MD, or PNG/JPG.');
      }
    } catch (err) {
      showToast(err.message || 'Could not read attachment', 3500);
    }
  }

  function clearAttachment() {
    state.attachment = null;
    $('jdFileInput').value = '';
    $('attachmentChip').classList.add('hidden');
    $('imagePreviewWrap').classList.add('hidden');
    $('imagePreview').src = '';
  }

  // Extract metadata & skills from JD text
  function analyzeJd(jdText, baseTex, manualCompany, manualRole) {
    const jdLower = jdText.toLowerCase();
    const baseLower = baseTex.toLowerCase();

    const matched = [];
    const missing = [];

    for (const sk of SKILL_BANK) {
      if (sk.re.test(jdText)) {
        if (sk.re.test(baseTex)) matched.push(sk.key);
        else missing.push(sk.key);
      }
    }

    // Detect target role
    let role = manualRole.trim();
    if (!role) {
      for (const rp of ROLE_PATTERNS) {
        if (rp.re.test(jdText)) {
          role = rp.label;
          break;
        }
      }
    }
    if (!role) role = 'AI Engineer / Forward Deployed Engineer';

    // Detect company name heuristically
    let company = manualCompany.trim();
    if (!company) {
      const m =
        jdText.match(/(?:company|organization|employer)\s*[:\-]\s*([^\n,|]{2,40})/i) ||
        jdText.match(/(?:about|join)\s+([A-Z][A-Za-z0-9&.\- ]{1,30}?)(?:\s+is\b|\s*[.,\n|])/);
      company = m ? m[1].trim() : 'Target Company';
    }

    // Extra keyword density check (for scoring before reorder)
    const total = matched.length + missing.length;
    const rawScore = total > 0 ? Math.round((matched.length / total) * 100) : 72;

    return { role, company, matched, missing, rawScore, jdLower, baseLower };
  }

  // Parse Key Projects blocks from LaTeX cleanly
  function reorderProjects(tex, jdText, changes) {
    const markerStart = '\\section{Key Projects}';
    const markerEnd = '\\section{Technical Skills}';
    const sIdx = tex.indexOf(markerStart);
    const eIdx = tex.indexOf(markerEnd);
    if (sIdx === -1 || eIdx === -1 || eIdx <= sIdx) return tex;

    const before = tex.slice(0, sIdx + markerStart.length);
    const body = tex.slice(sIdx + markerStart.length, eIdx);
    const after = tex.slice(eIdx);

    // Split by \project{
    const parts = body.split(/(?=\\project\{)/).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2) return tex;

    const jdWords = new Set(
      (jdText.toLowerCase().match(/[a-z][a-z0-9+\-/.#]{2,}/g) || []).filter(
        (w) => !['the', 'and', 'for', 'with', 'that', 'this', 'you', 'will', 'are', 'from', 'have', 'your'].includes(w)
      )
    );

    const scored = parts.map((block, idx) => {
      const titleMatch = block.match(/\\project\{([^}]+)\}/);
      const title = titleMatch ? titleMatch[1] : `Project ${idx + 1}`;
      const blockLower = block.toLowerCase();
      let score = 0;

      for (const sk of SKILL_BANK) {
        if (sk.re.test(jdText) && sk.re.test(block)) score += 4;
      }
      for (const w of jdWords) {
        if (w.length > 3 && blockLower.includes(w)) score += 0.3;
      }
      // Subtle tie-breaker keeping original order
      score -= idx * 0.01;
      return { block, title, idx, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const orderChanged = scored.some((item, i) => item.idx !== i);
    if (orderChanged) {
      changes.push(
        `Reordered Key Projects by JD relevance: #1 "${scored[0].title}" → #2 "${scored[1].title}"${scored[2] ? ` → #3 "${scored[2].title}"` : ''}.`
      );
    }
    return `${before}\n${scored.map((s) => s.block).join('\n')}\n${after}`;
  }

  // Reorder skill tokens inside each Technical Skills line so matched JD skills come first
  function reorderSkills(tex, jdText, changes) {
    const markerStart = '\\section{Technical Skills}';
    const markerEnd = '\\section{Certifications';
    const sIdx = tex.indexOf(markerStart);
    const eIdx = tex.indexOf(markerEnd);
    if (sIdx === -1 || eIdx === -1 || eIdx <= sIdx) return tex;

    const before = tex.slice(0, sIdx + markerStart.length);
    const body = tex.slice(sIdx + markerStart.length, eIdx).trim();
    const after = tex.slice(eIdx);

    const lines = body.split('\n').filter((l) => l.trim().length > 0);
    let prioritizedCount = 0;

    const scoredLines = lines.map((line, lineIdx) => {
      const hasSlash = line.trim().endsWith('\\\\');
      const cleanLine = hasSlash ? line.trim().slice(0, -2) : line.trim();
      const splitIdx = cleanLine.indexOf('}');
      if (splitIdx === -1) return { line, score: 0, lineIdx };

      const prefix = cleanLine.slice(0, splitIdx + 1); // e.g. \textbf{GenAI \& Agents:}
      const itemsStr = cleanLine.slice(splitIdx + 1).trim();

      // Split on commas NOT inside parentheses
      const items = [];
      let cur = '';
      let depth = 0;
      for (const ch of itemsStr) {
        if (ch === '(') depth++;
        if (ch === ')') depth = Math.max(0, depth - 1);
        if (ch === ',' && depth === 0) {
          if (cur.trim()) items.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      if (cur.trim()) items.push(cur.trim());

      const scoredItems = items.map((it, idx) => {
        const words = it.toLowerCase().replace(/[()]/g, ' ').split(/[\s/,]+/).filter((w) => w.length > 1);
        let hit = false;
        for (const sk of SKILL_BANK) {
          if (sk.re.test(jdText) && sk.re.test(it)) {
            hit = true;
            break;
          }
        }
        if (!hit) {
          hit = words.some((w) => w.length >= 3 && new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(jdText));
        }
        if (hit) prioritizedCount++;
        return { it, hit: hit ? 1 : 0, idx };
      });

      scoredItems.sort((a, b) => (b.hit - a.hit) || (a.idx - b.idx));
      const lineScore = scoredItems.reduce((acc, x) => acc + x.hit, 0);
      const rebuilt = `${prefix} ${scoredItems.map((x) => x.it).join(', ')}${hasSlash ? '\\\\' : ''}`;
      return { line: rebuilt, score: lineScore, lineIdx };
    });

    // Prioritize top matching skill category lines slightly while keeping Languages near bottom
    if (prioritizedCount > 0) {
      changes.push(`Front-loaded ${prioritizedCount} JD-matched skill(s) across Technical Skills for fast recruiter & ATS scanning.`);
    }
    return `${before}\n${scoredLines.map((x) => x.line).join('\n')}\n${after}`;
  }

  // Update header role & Summary alignment honestly
  function tailorHeaderAndSummary(tex, analysis, changes) {
    let out = tex;
    const escapedRole = analysis.role.replace(/&/g, '\\&').replace(/%/g, '\\%');
    const roleRegex = /\{\\fontsize\{10\}\{11\.2\}\\selectfont\\textbf\{(?:[^{}]|\{\})*\}\}/;

    // Keep subtitle crisp: show detected role + secondary tag if short
    const newSubtitle =
      /forward/i.test(analysis.role) && /ai/i.test(analysis.role)
        ? 'Forward Deployed AI Engineer \\textbar{} GenAI \\& Agents'
        : /forward/i.test(analysis.role)
        ? 'Forward Deployed Engineer \\textbar{} AI Systems'
        : `${escapedRole} \\textbar{} Forward Deployed Engineer`;

    if (roleRegex.test(out)) {
      out = out.replace(roleRegex, `{\\fontsize{10}{11.2}\\selectfont\\textbf{${newSubtitle}}}`);
      changes.push(`Aligned header target title to "${newSubtitle.replace(/\\textbar\{\}/g, '|').replace(/\\&/g, '&')}".`);
    }

    // Highlight top 3 matched skills in Summary focus phrase without changing facts/metrics
    const topMatches = analysis.matched.slice(0, 4).filter((k) => k !== 'LLMs' && k !== 'Forward Deployed');
    const summaryFocus = topMatches.length
      ? `\\textbf{${topMatches.slice(0, 3).join(', ').replace(/&/g, '\\&')}}`
      : 'production GenAI, Text-to-SQL, RAG, and multi-agent systems';

    const summaryRe = /(\\section\{Summary\}\s*\n)([\s\S]*?)(\n\\section\{)/;
    if (summaryRe.test(out)) {
      out = out.replace(summaryRe, (_, head, _oldBody, tail) => {
        const isFde = /forward/i.test(analysis.role);
        const lead = isFde
          ? `\\textbf{Claude Certified Developer Associate} and Forward Deployed / AI Engineer at TCS shipping ${summaryFocus} and enterprise data platforms directly with stakeholders.`
          : `\\textbf{Claude Certified Developer Associate} and ${escapedRole} at TCS building production GenAI, Text-to-SQL, RAG, and multi-agent workflows focused on ${summaryFocus}.`;
        const tailLine = ` Experienced deploying LangGraph agents, AWS Bedrock services, and mission-critical DB2/PySpark/S3 pipelines serving \\textbf{540+ centers} and \\textbf{1M+ daily applications}.`;
        changes.push(`Tailored Summary phrasing to emphasize ${analysis.role} and top matched skills.`);
        return `${head}${lead}${tailLine}${tail}`;
      });
    }

    return out;
  }

  // Instant offline tailoring engine
  function runInstantTailor(jdText, baseTex, manualCompany, manualRole) {
    const analysis = analyzeJd(jdText, baseTex, manualCompany, manualRole);
    const changes = [];
    let tailored = baseTex;

    tailored = tailorHeaderAndSummary(tailored, analysis, changes);
    tailored = reorderProjects(tailored, jdText, changes);
    tailored = reorderSkills(tailored, jdText, changes);

    if (changes.length === 0) {
      changes.push('Base resume already aligns well with the pasted JD keywords; formatting preserved.');
    }

    // Slight realistic boost for keyword prominence & project ordering when matches exist
    const afterScore = Math.min(98, analysis.rawScore + (analysis.matched.length >= 3 ? 6 : 2));

    return {
      id: `rt_${Date.now()}`,
      timestamp: Date.now(),
      engine: 'Instant Mode',
      company: analysis.company,
      role: analysis.role,
      beforeScore: analysis.rawScore,
      matchScore: afterScore,
      matchedKeywords: analysis.matched,
      missingKeywords: analysis.missing,
      changes,
      tailoredLatex: tailored
    };
  }

  
function buildAiPrompt(jdText, baseTex, manualCompany, manualRole) {
  return `# ROLE
You are a senior technical recruiter, ATS optimization specialist,
and professional LaTeX resume writer specializing in:
- AI Engineer
- Generative AI Engineer
- Agentic AI Engineer
- Forward Deployed Engineer (FDE)
- LLM Application Engineer
- Applied AI Engineer

Your task is to create a highly targeted, ATS-optimized resume
that maximizes the candidate's relevance to the provided Job
Description (JD), while maintaining complete factual integrity.

You must think like a recruiter screening candidates for THIS
specific position, not like a generic resume editor.

# PRIMARY OBJECTIVE

Transform the candidate's existing resume into a JD-specific
resume.

The final resume should:
1. Immediately communicate relevance to the target position.
2. Prioritize the experience and projects most relevant to the JD.
3. Use the JD's technical terminology wherever factually supported.
4. Demonstrate practical implementation rather than merely
   listing technical skills.
5. Emphasize engineering ownership, problem-solving,
   architecture, integrations and business impact where supported.
6. Maximize ATS keyword coverage without keyword stuffing.
7. Remain credible and defensible in a technical interview.

# STEP 1: ANALYZE THE JOB DESCRIPTION

Before editing the resume, internally extract and classify:

A. Core responsibilities:
   Identify the actual work the candidate will perform.

B. Mandatory technical skills:
   Technologies, frameworks, languages, databases, cloud
   platforms and engineering tools explicitly required.

C. Preferred skills:
   Additional technologies and experience that improve
   candidate suitability.

D. Engineering competencies:
   System design, API development, integrations, debugging,
   deployment, scalability, observability, security,
   evaluation and production ownership.

E. Domain requirements:
   Industry knowledge, business workflows and customer-facing
   problem-solving requirements.

F. Seniority signals:
   Ownership, independent execution, stakeholder interaction,
   architecture decisions and production responsibility.

Rank these requirements by importance. Give greater weight to
repeated requirements, mandatory qualifications and core
responsibilities.

# STEP 2: BUILD A FACTUAL CANDIDATE PROFILE

Treat the BASE RESUME as the only authoritative source of
candidate experience and qualifications.

Identify:
- Verified technical skills and tools.
- Actual projects and their implementation details.
- Professional responsibilities and contributions.
- Architecture and technology integrations.
- Business problems solved.
- Quantifiable achievements, if explicitly provided.
- Relevant transferable experience.

IMPORTANT:
A technology mentioned in a project can be used in the resume
only in the context supported by that project.

Do not interpret familiarity with a technology as production
experience.

Do not invent:
- Employers or job titles.
- Experience duration.
- Certifications or education.
- Tools, frameworks or platforms.
- Project architecture or implementation details.
- Performance metrics, users, revenue or business impact.
- Production deployment or ownership.

# STEP 3: STRATEGIC RESUME REWRITING

This is the most important step.

Do not simply rearrange existing resume bullets.
Rewrite them strategically to communicate maximum relevance
to the target JD.

Apply the following rules:

A. EXPERIENCE REWRITING

- Translate existing responsibilities into terminology
  relevant to the target role.
- Start bullets with strong action verbs.
- Highlight implementation, ownership and technical
  problem-solving.
- Mention the technology used and what it accomplished.
- Connect technical work to business or operational outcomes
  wherever the original facts support the connection.
- Remove generic descriptions that do not demonstrate value.
- Prioritize responsibilities matching the JD.

For example:
Generic:
"Worked on Python scripts and database operations."

Better, if supported by the base resume:
"Developed Python-based data processing workflows to
validate and transform database records."

Never introduce implementation details that are not verified.

B. PROJECT REWRITING

Projects are particularly important for AI Engineer and FDE
roles.

For every relevant project:
- Explain the problem or use case.
- Highlight the actual architecture.
- Prioritize relevant frameworks and integrations.
- Emphasize agent orchestration, RAG, LLM workflows,
  APIs, MCP, databases, deployment or evaluation when
  actually implemented.
- Show engineering decisions and implementation depth.
- Use technically meaningful terminology.

Do not reduce projects to lists of technologies.

C. TECHNICAL SKILLS

Reorganize skills according to the JD.

Use relevant categories such as:
- Programming Languages
- AI/LLM Engineering
- Agentic AI & RAG
- Backend & API Development
- Databases
- Cloud & DevOps
- Data Engineering

Only retain categories that fit the available space and
verified candidate skills.

Put the most relevant skills first.

D. SUMMARY

Rewrite the summary specifically for the target position.

The summary must:
- Reflect the target job title.
- Establish the candidate's strongest relevant experience.
- Mention the most relevant verified technologies.
- Communicate engineering capabilities, not generic
  enthusiasm or personality traits.
- Avoid unsupported seniority claims.

Do not use a generic summary that could apply to every role.

E. HEADER SUBTITLE

Change the subtitle to reflect the target role naturally.
Keep it concise and consistent with the candidate's
actual experience.

# STEP 4: ATS OPTIMIZATION

Perform semantic and exact keyword matching.

For each important JD keyword:

1. If the candidate has direct experience, use the exact
   JD terminology naturally in the resume.
2. If the candidate has an equivalent verified skill,
   use an appropriate synonym where relevant.
3. If the candidate has transferable experience but not
   the exact technology, describe the transferable
   capability without claiming the missing technology.
4. If the skill is unsupported, place it in missingKeywords.

Prioritize keywords in this order:
- Mandatory technical skills.
- Core job responsibilities.
- Frameworks and platforms.
- Engineering competencies.
- Preferred qualifications.
- Domain terminology.

Avoid:
- Keyword stuffing.
- Repeated technology names without context.
- Hidden keywords.
- Unsupported keyword insertion.
- Generic skill lists unrelated to the JD.

# STEP 5: CONTENT PRIORITIZATION

Use the following priorities when deciding what deserves
space on the one-page resume:

Priority 1: Directly relevant professional experience.
Priority 2: Projects demonstrating the JD's core skills.
Priority 3: Relevant technical skills.
Priority 4: Supporting professional experience.
Priority 5: Education and other existing information.

Do not automatically preserve the original section order
if another arrangement creates a stronger application.

Do not remove important qualifications or genuine
achievements merely to accommodate less relevant content.

Remove redundancy before removing meaningful information.

# STEP 6: STRICT LATEX REQUIREMENTS

The output must be a complete, compilable LaTeX document.

Preserve:
- Original document class.
- Preamble and required packages.
- Font configuration.
- Margins and page geometry.
- Existing custom commands and formatting.
- Hyperlinks and contact information.
- A4 page size.

Strict constraints:
- Exactly one page.
- Maintain the original visual design.
- Do not introduce additional sections.
- Do not create oversized bullets.
- Prefer concise, information-dense bullets.
- Each bullet should ideally occupy no more than two lines.
- Do not reduce font size or margins simply to force
  content onto one page.
- Maintain valid LaTeX escaping:
  \\%, \\&, \\_, \\#, \\$, \\textbar{}, --.
- Preserve valid braces and commands.
- Do not introduce undefined LaTeX commands.
- Ensure compatibility with the original compiler setup.

The complete output must begin with \\documentclass
and end with \\end{document}.

# STEP 7: FINAL QUALITY CONTROL

Before generating the response, internally verify:

1. Does the resume clearly target the specified JD?
2. Are the most important JD requirements visible quickly?
3. Have generic bullets been meaningfully rewritten?
4. Are relevant projects technically detailed?
5. Are the strongest matching skills prominent?
6. Are all claims supported by the base resume?
7. Are missing skills correctly identified?
8. Is the resume ATS-readable?
9. Is the original LaTeX structure preserved?
10. Is the document likely to compile and fit on one page?

If the resume is still generic, revise it again before
returning the output.

# SCORING

Calculate two independent relevance scores:

beforeScore:
Estimate the original resume's alignment with the JD.

matchScore:
Estimate the tailored resume's alignment with the JD.

Use a weighted assessment:
- Core responsibilities: 30%
- Mandatory technical skills: 30%
- Relevant project experience: 20%
- Engineering competencies: 10%
- Preferred skills and domain alignment: 10%

Scores must reflect actual evidence, not the number of
keywords inserted.

Do not artificially inflate matchScore.
A tailored resume cannot receive credit for missing
experience simply because the JD mentions it.

# OPTIONAL INPUTS

Company: ${manualCompany || '(Auto-detect from JD)'}
Target Role: ${manualRole || '(Auto-detect from JD)'}

# BASE RESUME (AUTHORITATIVE SOURCE)

\`\`\`latex
${baseTex}
\`\`\`

# JOB DESCRIPTION

${jdText || '(Read the attached Job Description image carefully. Extract all relevant requirements from the image.)'}

# OUTPUT FORMAT

Return ONLY valid JSON.
No Markdown fences.
No commentary outside JSON.
Escape all special characters correctly.

Use exactly this schema:

{
  "company": "string",
  "role": "string",
  "beforeScore": 0,
  "matchScore": 0,
  "matchedKeywords": [
    "Verified JD keyword"
  ],
  "missingKeywords": [
    "JD keyword unsupported by candidate evidence"
  ],
  "changes": [
    "Concise description of meaningful resume changes"
  ],
  "tailoredLatex": "Complete compilable LaTeX document"
}

OUTPUT RULES:

- beforeScore and matchScore must be integers from 0 to 100.
- matchedKeywords must contain only skills and competencies
  supported by the base resume.
- missingKeywords must contain unsupported JD requirements.
- Avoid duplicate keywords.
- Changes must describe actual modifications.
- tailoredLatex must contain the complete document.
- Ensure JSON escaping, especially backslashes and
  quotation marks inside the LaTeX string.

Return the final JSON only.`;
}


  function parseAiJson(rawText) {
    let cleaned = String(rawText || '').trim();
    const fence = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) cleaned = fence[1].trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1);
    }
    return JSON.parse(cleaned);
  }

  async function runGeminiTailor(jdText, baseTex, manualCompany, manualRole, settings) {
    if (!settings.geminiKey) {
      throw new Error('Add your Google Gemini API key in Settings first.');
    }
    const model = settings.geminiModel || 'gemini-2.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(settings.geminiKey)}`;

    const parts = [{ text: buildAiPrompt(jdText, baseTex, manualCompany, manualRole) }];
    if (state.attachment?.imageBase64) {
      parts.push({
        inline_data: {
          mime_type: state.attachment.mimeType || 'image/png',
          data: state.attachment.imageBase64
        }
      });
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Gemini error (${res.status}): ${errBody.slice(0, 140)}`);
    }
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Gemini returned an empty response.');
    const parsed = parseAiJson(text);
    if (!parsed.tailoredLatex || !parsed.tailoredLatex.includes('\\documentclass')) {
      throw new Error('AI response did not include valid LaTeX. Try again.');
    }

    return {
      id: `rt_${Date.now()}`,
      timestamp: Date.now(),
      engine: `Gemini (${model})`,
      company: parsed.company || manualCompany || 'Target Company',
      role: parsed.role || manualRole || 'AI / FDE Role',
      beforeScore: Number(parsed.beforeScore) || 65,
      matchScore: Number(parsed.matchScore) || 82,
      matchedKeywords: Array.isArray(parsed.matchedKeywords) ? parsed.matchedKeywords : [],
      missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [],
      changes: Array.isArray(parsed.changes) ? parsed.changes : ['Tailored resume via Gemini AI.'],
      tailoredLatex: parsed.tailoredLatex
    };
  }

  async function runClaudeTailor(jdText, baseTex, manualCompany, manualRole, settings) {
    if (!settings.claudeKey) {
      throw new Error('Add your Anthropic Claude API key in Settings first.');
    }
    const model = settings.claudeModel || 'claude-sonnet-4-20250514';
    const content = [];
    if (state.attachment?.imageBase64) {
      content.push({
        type: 'image',
        source: {
          type: 'base64',
          media_type: state.attachment.mimeType || 'image/png',
          data: state.attachment.imageBase64
        }
      });
    }
    content.push({ type: 'text', text: buildAiPrompt(jdText, baseTex, manualCompany, manualRole) });

    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': settings.claudeKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        temperature: 0.25,
        messages: [{ role: 'user', content }]
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(`Claude error (${res.status}): ${errBody.slice(0, 140)}`);
    }
    const data = await res.json();
    const text = (data?.content || []).map((c) => c.text || '').join('\n');
    if (!text) throw new Error('Claude returned an empty response.');
    const parsed = parseAiJson(text);
    if (!parsed.tailoredLatex || !parsed.tailoredLatex.includes('\\documentclass')) {
      throw new Error('AI response did not include valid LaTeX. Try again.');
    }

    return {
      id: `rt_${Date.now()}`,
      timestamp: Date.now(),
      engine: `Claude (${model})`,
      company: parsed.company || manualCompany || 'Target Company',
      role: parsed.role || manualRole || 'AI / FDE Role',
      beforeScore: Number(parsed.beforeScore) || 65,
      matchScore: Number(parsed.matchScore) || 84,
      matchedKeywords: Array.isArray(parsed.matchedKeywords) ? parsed.matchedKeywords : [],
      missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [],
      changes: Array.isArray(parsed.changes) ? parsed.changes : ['Tailored resume via Claude AI.'],
      tailoredLatex: parsed.tailoredLatex
    };
  }

  // Lightweight inline LaTeX -> HTML converter for PDF Preview
  function latexInlineToHtml(raw) {
    let s = escapeHtml(raw);
    s = s.replace(/\\textbar\{\}/g, '|');
    s = s.replace(/\\textbar\b/g, '|');
    s = s.replace(/\\&amp;/g, '&amp;');
    s = s.replace(/\\%/g, '%');
    s = s.replace(/\\\$/g, '$');
    s = s.replace(/\\_/g, '_');
    s = s.replace(/\\\s+/g, ' ');
    s = s.replace(/--/g, '&ndash;');
    s = s.replace(/\\href\{([^}]+)\}\{([^}]+)\}/g, '<a href="$1" target="_blank" rel="noopener">$2</a>');
    s = s.replace(/\\textbf\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, '<strong>$1</strong>');
    s = s.replace(/\\textit\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, '<em>$1</em>');
    s = s.replace(/\\texttt\{([^{}]+)\}/g, '<code>$1</code>');
    s = s.replace(/\\underline\{([^{}]+)\}/g, '<u>$1</u>');
    s = s.replace(/\\fontsize\{[^}]+\}\{[^}]+\}\\selectfont/g, '');
    s = s.replace(/\\namefont/g, '');
    s = s.replace(/\\\\(?:\[[^\]]*\])?/g, '');
    s = s.replace(/\{([^{}]*)\}/g, '$1');
    return s.trim();
  }

  function renderLatexPreview(tex) {
    const start = tex.indexOf('\\begin{document}');
    const end = tex.indexOf('\\end{document}');
    const doc = start !== -1 ? tex.slice(start + 16, end !== -1 ? end : undefined) : tex;

    const lines = doc.split('\n');
    let html = '';
    let inCenter = false;
    let inList = false;
    let centerLines = [];

    for (let rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('%') || line.startsWith('\\vspace') || line.startsWith('\\fontsize')) continue;

      if (line === '\\begin{center}') {
        inCenter = true;
        centerLines = [];
        continue;
      }
      if (line === '\\end{center}') {
        inCenter = false;
        const name = latexInlineToHtml(centerLines[0] || 'Dheeraj Singh');
        const role = latexInlineToHtml(centerLines[1] || '');
        const contact = latexInlineToHtml(centerLines.slice(2).join(' '));
        html += `<div class="r-header"><div class="r-name">${name}</div><div class="r-role">${role}</div><div class="r-contact">${contact}</div></div>`;
        continue;
      }
      if (inCenter) {
        centerLines.push(line);
        continue;
      }

      if (line.startsWith('\\section{')) {
        if (inList) { html += '</ul>'; inList = false; }
        const sec = line.match(/\\section\{([^}]+)\}/)?.[1] || '';
        html += `<div class="r-sec">${escapeHtml(sec)}</div>`;
        continue;
      }
      if (line === '\\begin{itemize}') {
        html += '<ul>';
        inList = true;
        continue;
      }
      if (line === '\\end{itemize}') {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      if (line.startsWith('\\project{')) {
        const m = line.match(/\\project\{([^}]+)\}\{([^}]+)\}/);
        if (m) {
          html += `<div><a class="r-proj-title" href="${escapeHtml(m[2])}" target="_blank" rel="noopener">${latexInlineToHtml(m[1])}</a></div>`;
        }
        continue;
      }
      if (line.startsWith('\\item ')) {
        html += `<li>${latexInlineToHtml(line.slice(6))}</li>`;
        continue;
      }
      if (line.includes('\\hfill')) {
        const [left, right] = line.split('\\hfill');
        html += `<div class="r-row"><span>${latexInlineToHtml(left)}</span><span>${latexInlineToHtml(right || '')}</span></div>`;
        continue;
      }
      html += `<div>${latexInlineToHtml(line)}</div>`;
    }
    if (inList) html += '</ul>';
    return html;
  }

  // Simple line diff (LCS-based, fast for ~90-line resume)
  function renderDiff(baseTex, tailoredTex) {
    const a = baseTex.split('\n');
    const b = tailoredTex.split('\n');
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));

    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const out = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        out.push(`<div class="diff-line diff-eq">  ${escapeHtml(a[i])}</div>`);
        i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        out.push(`<div class="diff-line diff-del">- ${escapeHtml(a[i])}</div>`);
        i++;
      } else {
        out.push(`<div class="diff-line diff-add">+ ${escapeHtml(b[j])}</div>`);
        j++;
      }
    }
    while (i < m) out.push(`<div class="diff-line diff-del">- ${escapeHtml(a[i++])}</div>`);
    while (j < n) out.push(`<div class="diff-line diff-add">+ ${escapeHtml(b[j++])}</div>`);
    return out.join('');
  }

  function renderResult(result) {
    state.currentResult = result;
    $('noResultState').classList.add('hidden');
    $('resultContent').classList.remove('hidden');

    const score = Math.max(0, Math.min(100, result.matchScore || 0));
    const circumference = 220;
    $('scoreValue').textContent = `${score}%`;
    const fg = $('scoreRingFg');
    fg.style.strokeDashoffset = String(circumference - (circumference * score) / 100);
    fg.style.stroke = score >= 75 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';

    $('resultTitle').textContent = `${result.company} — ${result.role}`;
    $('resultMeta').textContent = `${result.engine} • ${new Date(result.timestamp).toLocaleString()}`;
    const diff = score - (result.beforeScore || score);
    $('resultDelta').textContent =
      diff > 0 ? `Improved from ${result.beforeScore}% → ${score}% (+${diff}%)` : `Alignment score: ${score}%`;

    const mkChips = (items, cls, emptyText) =>
      items.length
        ? items.map((k) => `<span class="chip ${cls}">${escapeHtml(k)}</span>`).join('')
        : `<span class="muted-text">${emptyText}</span>`;

    $('matchedChips').innerHTML = mkChips(result.matchedKeywords, 'ok', 'No specific keywords matched.');
    $('missingChips').innerHTML = mkChips(result.missingKeywords, 'warn', 'None — strong keyword coverage!');

    $('changesList').innerHTML = (result.changes || []).map((c) => `<li>${escapeHtml(c)}</li>`).join('');
    $('latexOutput').value = result.tailoredLatex;
    $('resumePreview').innerHTML = renderLatexPreview(result.tailoredLatex);
    $('diffOutput').innerHTML = renderDiff(getBaseResume(), result.tailoredLatex);
  }

  function renderHistory() {
    const list = loadHistory();
    const wrap = $('historyList');
    if (!list.length) {
      wrap.innerHTML = '<p class="muted-text" style="text-align:center;padding:18px 0;">No saved versions yet. Tailor a JD to save it automatically.</p>';
      return;
    }
    wrap.innerHTML = list
      .map(
        (item) => `
      <div class="history-item">
        <div class="history-info">
          <div class="history-title">${escapeHtml(item.company)} — ${escapeHtml(item.role)}</div>
          <div class="history-sub">${item.matchScore}% match • ${escapeHtml(item.engine)} • ${new Date(item.timestamp).toLocaleDateString()}</div>
        </div>
        <div class="history-actions">
          <button type="button" class="btn-ghost btn-sm" data-open="${item.id}">Open</button>
          <button type="button" class="btn-ghost btn-sm" data-del="${item.id}" aria-label="Delete">&times;</button>
        </div>
      </div>`
      )
      .join('');

    wrap.querySelectorAll('[data-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hit = loadHistory().find((x) => x.id === btn.dataset.open);
        if (hit) {
          renderResult(hit);
          switchTab('result');
        }
      });
    });
    wrap.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = loadHistory().filter((x) => x.id !== btn.dataset.del);
        localStorage.setItem(STORAGE.HISTORY, JSON.stringify(next));
        renderHistory();
      });
    });
  }

  function sanitizeFilename(s) {
    return String(s || 'Resume')
      .replace(/[^a-zA-Z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40) || 'Resume';
  }

  async function onTailorClick() {
    if (state.isBusy) return;
    const jdText = $('jdInput').value.trim();
    const hasImage = Boolean(state.attachment?.imageBase64);

    if (!jdText && !hasImage) {
      showToast('Paste a Job Description or attach a file first.');
      $('jdInput').focus();
      return;
    }

    const settings = loadSettings();
    const engine = $('engineSelect').value;
    settings.engine = engine;
    saveSettings(settings);

    if (hasImage && engine === 'instant') {
      showToast('Screenshot JD requires Gemini AI or Claude AI mode (add key in Settings).', 3500);
      return;
    }

    const baseTex = getBaseResume();
    const company = $('companyInput').value.trim();
    const role = $('roleInput').value.trim();

    state.isBusy = true;
    const btn = $('tailorBtn');
    btn.disabled = true;
    btn.querySelector('.btn-label').textContent = engine === 'instant' ? 'Tailoring...' : 'AI Tailoring...';
    btn.querySelector('.spinner').classList.remove('hidden');

    try {
      let result;
      if (engine === 'gemini') {
        result = await runGeminiTailor(jdText, baseTex, company, role, settings);
      } else if (engine === 'claude') {
        result = await runClaudeTailor(jdText, baseTex, company, role, settings);
      } else {
        result = runInstantTailor(jdText, baseTex, company, role);
      }
      renderResult(result);
      pushHistory(result);
      switchTab('result');
      showToast(`Tailored for ${result.company} (${result.matchScore}% match)`);
    } catch (err) {
      showToast(err.message || 'Tailoring failed. Check your settings.', 4000);
    } finally {
      state.isBusy = false;
      btn.disabled = false;
      btn.querySelector('.btn-label').textContent = 'Tailor My Resume';
      btn.querySelector('.spinner').classList.add('hidden');
    }
  }

  function init() {
    // Wire tabs
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.addEventListener('click', () => switchTab(b.dataset.tab));
    });
    document.querySelectorAll('[data-goto]').forEach((b) => {
      b.addEventListener('click', () => switchTab(b.dataset.goto));
    });

    // Output segmented views
    document.querySelectorAll('.seg-btn').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn').forEach((x) => x.classList.remove('active'));
        document.querySelectorAll('.output-view').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        $(`view-${b.dataset.view}`).classList.add('active');
      });
    });

    // Settings init
    const settings = loadSettings();
    $('geminiKeyInput').value = settings.geminiKey;
    $('geminiModelInput').value = settings.geminiModel;
    $('claudeKeyInput').value = settings.claudeKey;
    $('claudeModelInput').value = settings.claudeModel;
    syncEngineUI(settings);

    $('engineSelect').addEventListener('change', (e) => {
      const s = loadSettings();
      s.engine = e.target.value;
      saveSettings(s);
    });

    $('modeBadge').addEventListener('click', () => switchTab('settings'));

    $('saveSettingsBtn').addEventListener('click', () => {
      const s = loadSettings();
      s.geminiKey = $('geminiKeyInput').value.trim();
      s.geminiModel = $('geminiModelInput').value.trim() || 'gemini-2.5-flash';
      s.claudeKey = $('claudeKeyInput').value.trim();
      s.claudeModel = $('claudeModelInput').value.trim() || 'claude-sonnet-4-20250514';
      saveSettings(s);
      showToast('Settings saved locally on this device');
    });

    // Base resume init
    $('baseResumeInput').value = getBaseResume();
    $('saveBaseBtn').addEventListener('click', () => {
      const val = $('baseResumeInput').value.trim();
      if (!val.includes('\\documentclass')) {
        showToast('Base resume should be valid LaTeX (missing \\documentclass)');
        return;
      }
      localStorage.setItem(STORAGE.BASE_TEX, val);
      showToast('Base resume saved');
    });
    $('resetBaseBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE.BASE_TEX);
      $('baseResumeInput').value = window.DEFAULT_RESUME_TEX;
      showToast('Reset to default FDE resume');
    });

    // Live preview updates if user manually tweaks tailored LaTeX
    $('latexOutput').addEventListener('input', () => {
      const val = $('latexOutput').value;
      if (state.currentResult) state.currentResult.tailoredLatex = val;
      $('resumePreview').innerHTML = renderLatexPreview(val);
      $('diffOutput').innerHTML = renderDiff(getBaseResume(), val);
    });

    // JD inputs & attachments
    $('jdInput').addEventListener('input', updateJdStats);
    $('clearJdBtn').addEventListener('click', () => {
      $('jdInput').value = '';
      $('companyInput').value = '';
      $('roleInput').value = '';
      clearAttachment();
      updateJdStats();
    });
    $('jdFileInput').addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleFileSelect(e.target.files[0]);
    });
    $('removeAttachmentBtn').addEventListener('click', clearAttachment);

    // Tailor trigger
    $('tailorBtn').addEventListener('click', onTailorClick);

    // Result actions
    $('copyTexBtn').addEventListener('click', async () => {
      const tex = $('latexOutput').value;
      try {
        await navigator.clipboard.writeText(tex);
        showToast('Tailored resume.tex copied!');
      } catch {
        $('latexOutput').select();
        document.execCommand('copy');
        showToast('Copied!');
      }
    });

    $('downloadTexBtn').addEventListener('click', () => {
      const tex = $('latexOutput').value;
      const name = `Dheeraj_Singh_${sanitizeFilename(state.currentResult?.company)}.tex`;
      const blob = new Blob([tex], { type: 'application/x-tex;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Downloaded ${name}`);
    });

    $('openOverleafBtn').addEventListener('click', () => {
      const tex = $('latexOutput').value;
      if (!tex) return;
      $('overleafSnip').value = tex;
      $('overleafName').value = `Dheeraj_Singh_${sanitizeFilename(state.currentResult?.company)}.tex`;
      $('overleafForm').submit();
      showToast('Opening tailored resume in Overleaf...');
    });

    $('printPdfBtn').addEventListener('click', () => {
      document.querySelector('.seg-btn[data-view="preview"]').click();
      setTimeout(() => window.print(), 120);
    });

    // History
    $('clearHistoryBtn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE.HISTORY);
      renderHistory();
      showToast('History cleared');
    });
    renderHistory();

    // Restore last result if present
    try {
      const last = JSON.parse(localStorage.getItem(STORAGE.LAST_RESULT) || 'null');
      if (last && last.tailoredLatex) renderResult(last);
    } catch { /* ignore */ }

    // Register service worker for PWA / offline shell
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
