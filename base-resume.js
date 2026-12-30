/* Default base FDE / AI Engineer LaTeX resume (synced from resume.tex) */
window.DEFAULT_RESUME_TEX = String.raw`\documentclass[10pt,a4paper]{article}
\usepackage[left=0.43in,right=0.43in,top=0.20in,bottom=0.20in]{geometry}
% Compile with XeLaTeX (or Tectonic).
% Compatible with pdfLaTeX
\usepackage[T1]{fontenc}
\usepackage{tgheros}
\usepackage{tgtermes}

\newcommand{\namefont}{\fontfamily{qtm}\selectfont}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{titlesec}
\usepackage{microtype}
\pagestyle{empty}
\raggedright
\setlength{\parindent}{0pt}
\setlength{\parskip}{0pt}
\setlength{\emergencystretch}{2em}
\titleformat{\section}{\fontsize{10.6}{12}\selectfont\bfseries}{}{0pt}{}[\vspace{1pt}{\titlerule[0.4pt]}]
\titlespacing*{\section}{0pt}{7pt}{3.8pt}
\setlist[itemize]{leftmargin=10.5pt,label=\textbullet,itemsep=2pt,topsep=2pt,parsep=0pt,partopsep=0pt}
\newcommand{\project}[2]{\vspace{2.5pt}\href{#2}{\underline{\textbf{#1}}}\par}
\begin{document}
\fontsize{9.6}{11.4}\selectfont
\begin{center}
{\namefont\fontsize{22}{24}\selectfont Dheeraj Singh}\\[2pt]
{\fontsize{10}{11.2}\selectfont\textbf{AI Engineer \textbar{} Forward Deployed Engineer}}\\[1.5pt]
{\fontsize{8.8}{10.2}\selectfont
+91-8299649381 | \href{mailto:singhdheeru901@gmail.com}{singhdheeru901@gmail.com} |
\href{https://linkedin.com/in/dheeraj-singh07}{LinkedIn} |
\href{https://github.com/dheerajs07}{GitHub} | New Delhi, India}
\end{center}
\vspace{-8pt}
\section{Summary}
\textbf{Claude Certified Developer Associate} and AI/Data Engineer at TCS building production GenAI, Text-to-SQL, RAG, and multi-agent systems atop enterprise data platforms. Experienced in forward-deployed delivery with government leadership, shipping LLM workflows, LangGraph agents, AWS Bedrock services, and mission-critical DB2/PySpark/S3 pipelines serving \textbf{540+ centers} and \textbf{1M+ daily applications}.
\section{Experience}
\textbf{AI \& Data Engineer (Assistant System Engineer)} | Tata Consultancy Services (TCS)\hfill Dec 2024 -- Present\\
\textit{Passport Seva Project (Ministry of External Affairs) \& Max AI Initiative}\hfill New Delhi, India
\begin{itemize}
\item \textbf{Text-to-SQL Assistant (PSP, Ongoing):} Architecting an LLM Text-to-SQL system over DB2 schemas with schema linking, read-only SQL guardrails, and iterative error correction for self-service analytics (target: \textbf{45\%} faster query turnaround).
\item \textbf{Max AI Initiative:} Contributed to enterprise GenAI engineering on TCS's \textbf{Max AI} initiative, integrating LLM orchestration, tool-calling, and structured RAG pipelines to automate knowledge retrieval (\textbf{30\%} faster tasks across \textbf{50+} users).
\item \textbf{Forward-Deployed Delivery:} Partnered with MEA leadership and regional directors across \textbf{3 Parliamentary Sessions} and Bihar Elections staffing/capacity planning, increasing daily application throughput by \textbf{25\%}.
\item \textbf{Incident Intelligence:} Classified \textbf{50,000+ support incident logs} in Python by resolution category to speed up root-cause triage and reduce mean resolution time by \textbf{35\%}.
\item \textbf{High-Volume Automation:} Automated SLA, billing, and volume pipelines across \textbf{540+ passport centers} (\textbf{1M+ daily applications}) using Python, Airflow, PySpark, and DB2 SQL, cutting prep time by \textbf{60\%}.
\item \textbf{Cloud Migration:} Reconciled SAN/CAS records across \textbf{37 regional offices} during AWS S3 migration and disaster-recovery failovers, maintaining \textbf{100\% data fidelity} in production.
\end{itemize}
\section{Key Projects}
\project{Nexus AI: Production RAG System}{https://github.com/dheerajs07}
\vspace{0.8pt}
\textit{Python | LangGraph | AWS Bedrock | FastAPI | Pinecone | PostgreSQL | Amazon S3 | Docker | GitHub Actions}
\begin{itemize}
\item Built a multi-workspace RAG backend on \textbf{FastAPI}, \textbf{LangGraph}, and \textbf{AWS Bedrock} (\textbf{Nova Lite}, \textbf{Titan V2}), indexing \textbf{100+ versioned S3 docs} (\textbf{1,200+ chunks}) in \textbf{Pinecone} at \textbf{sub-2s} retrieval latency.
\item Added input/output \textbf{guardrails}, \textbf{HITL} approvals, \textbf{PostgreSQL} persistent memory, and audit tracing, reducing unsupported answers by \textbf{35\%} across evaluation test sets.
\item Containerized \textbf{8+ REST endpoints} with \textbf{Docker} and \textbf{GitHub Actions} CI/CD to \textbf{AWS ECR/EC2}, cutting build-to-deploy time from \textbf{20 min to under 5 min}.
\end{itemize}
\project{Multi-Agent AI Data Analyst (SQL \& ETL Router)}{https://github.com/dheerajs07}
\vspace{0.8pt}
\textit{Python | LangGraph | LangChain | OpenAI | Pydantic | SQL}
\begin{itemize}
\item Built a \textbf{LangGraph router agent} classifying natural-language intent and delegating queries to \textbf{2 specialized sub-agents} (\textbf{SQL Analyst}, \textbf{ETL Analyst}) with \textbf{5+ tool integrations}.
\item Implemented \textbf{ReAct loops}, \textbf{Pydantic} validation, and read-only \textbf{SQL guardrails}, reaching \textbf{90\%+ syntax-valid SQL} and blocking \textbf{100\% of destructive queries} in testing.
\item Enabled conversational self-service analytics across \textbf{5+ operational tables}, reducing manual ad-hoc SQL turnaround by \textbf{60\%}.
\end{itemize}
\project{Autonomous Research \& Technical Blog-Writing Agent}{https://github.com/dheerajs07}
\vspace{0.8pt}
\textit{Python | LangGraph | LangChain | Tavily API | Pydantic | Gemini / OpenAI | Streamlit}
\begin{itemize}
\item Engineered an \textbf{orchestrator--worker} LangGraph flow (router + \textbf{Pydantic} planner + \textbf{Tavily} web search) drafting \textbf{1,500--2,500-word} cited articles across \textbf{5--7 sections}.
\item Orchestrated \textbf{parallel worker fan-out} (\texttt{Send}) for concurrent section drafting with reducer assembly, cutting generation time by \textbf{55\%} vs.\ sequential runs.
\item Shipped a \textbf{Streamlit} UI integrating automated image generation across \textbf{4 workflow stages} (plan, research, write, assemble).
\end{itemize}
\section{Technical Skills}
\textbf{GenAI \& Agents:} LangGraph, LangChain, RAG, Text-to-SQL, Multi-Agent, MCP, Claude API/SDK, Tool Calling, ReAct, HITL\\
\textbf{LLMOps \& Safety:} Guardrails, Observability, Pydantic, Memory, AWS Bedrock (Nova, Titan), Pinecone, OpenAI, Gemini\\
\textbf{Backend \& Cloud:} FastAPI, REST APIs, AWS (Bedrock, S3, ECR, EC2), Docker, GitHub Actions (CI/CD), Streamlit, n8n\\
\textbf{Data Engineering:} PySpark, Apache Airflow, Star Schema, ETL/ELT, Power BI, DAX, Data Reconciliation\\
\textbf{Languages \& DBs:} Python (Pandas, NumPy), SQL, PostgreSQL, MySQL, DB2, MongoDB, JavaScript
\section{Certifications \& Achievements}
\begin{itemize}
\item \textbf{Claude Certified Developer Associate} -- Anthropic.
\item \textbf{Special Initiative Award, TCS} -- Bihar Elections appointment capacity planning and throughput optimization (\textbf{+25\%}).
\item \textbf{On-the-Spot Award, TCS} -- Accurate, time-sensitive Parliamentary operational data delivery across 3 sessions.
\end{itemize}
\section{Education}
\textbf{Bachelor of Technology in Electrical Engineering}\hfill Aug 2020 -- Jun 2024\\
Bundelkhand Institute of Engineering and Technology\hfill Jhansi, India
\end{document}`;
