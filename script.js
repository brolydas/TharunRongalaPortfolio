document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================================================
    // 1. MOBILE MENU TOGGLE
    // =========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });

        // Close menu when a navigation link is clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                if (hamburger.querySelector('i')) {
                    hamburger.querySelector('i').classList.replace('ph-x', 'ph-list');
                }
            });
        });
    }

    // =========================================================================
    // 2. ACTIVE NAV LINK ON SCROLL
    // =========================================================================
    const sections = document.querySelectorAll('section, header.hero');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPos >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });

    // =========================================================================
    // 3. INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
    // =========================================================================
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // =========================================================================
    // 4. COPY TO CLIPBOARD
    // =========================================================================
    const copyBtn = document.getElementById('copyBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('tharunr8533@gmail.com').then(() => {
                const icon = copyBtn.querySelector('i');
                icon.classList.replace('ph-copy', 'ph-check');
                icon.style.color = 'var(--metric-green)';
                
                setTimeout(() => {
                    icon.classList.replace('ph-check', 'ph-copy');
                    icon.style.color = '';
                }, 2000);
            });
        });
    }

    // =========================================================================
    // 5. TYPEWRITER EFFECT
    // =========================================================================
    const codeSnippet = `from langgraph.graph import StateGraph
from langchain_openai import ChatOpenAI

# Initialize multi-agent router
router = StateGraph(AgentState)
router.add_node('researcher', research_agent)
router.add_node('synthesizer', synth_agent)

router.compile(checkpointer=memory)
# Ready for production deployment`;

    const typeTarget = document.getElementById('typewriter');
    let charIndex = 0;
    
    function typeCode() {
        if (!typeTarget) return;
        if (charIndex < codeSnippet.length) {
            typeTarget.innerHTML += codeSnippet.charAt(charIndex);
            charIndex++;
            const speed = Math.random() * (45 - 20) + 20;
            setTimeout(typeCode, speed);
        } else {
            setTimeout(eraseCode, 3000);
        }
    }

    function eraseCode() {
        if (!typeTarget) return;
        const currentText = typeTarget.innerHTML;
        if (currentText.length > 0) {
            typeTarget.innerHTML = currentText.slice(0, -1);
            setTimeout(eraseCode, 10);
        } else {
            charIndex = 0;
            setTimeout(typeCode, 1000);
        }
    }
    
    if (typeTarget) {
        setTimeout(typeCode, 1000);
    }

    // =========================================================================
    // 6. WORK LAYER CATEGORY FILTERING
    // =========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // =========================================================================
    // 7. COMPREHENSIVE CASE STUDIES DATABASE
    // =========================================================================
    const CASE_STUDIES = {
        rag_system: {
            badge: "Agentic AI · Multi-Agent Orchestration · RAG",
            title: "Agentic Multi-Agent RAG System for Enterprise Knowledge Intelligence",
            subtitle: "A stateful, multi-agent RAG architecture leveraging LangGraph, ChromaDB hybrid search, and cross-encoder re-ranking to eliminate hallucination in complex enterprise corpora.",
            role: "Solo AI Systems Architect & Engineer",
            timeline: "4 Weeks · Production Design",
            status: "Enterprise Architecture (Internal)",
            githubUrl: null,
            demoUrl: null,
            kpis: [
                { val: "62%", label: "Hallucination Rate Reduction" },
                { val: "0.91", label: "RAGAS Context Precision" },
                { val: "0.87", label: "Answer Faithfulness Score" },
                { val: "< 2.0s", label: "p95 Latency over 50GB Corpus" }
            ],
            problem: `Standard naive RAG systems suffer from critical failure modes in enterprise settings: high hallucination rates, inability to handle multi-step reasoning, context fragmentation across mixed PDF/tabular formats, and brittle single-turn prompts that fail on nuanced business queries. Direct LLM calls without validation loops routinely produce fabricated citations and ungrounded statements.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│                   ENTERPRISE MULTI-AGENT RAG ARCHITECTURE               │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                          [ User Complex Query ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │      LangGraph Router Agent       │
                  │   - Intent Classification         │
                  │   - Multi-Hop Sub-Query Plan      │
                  └─────────────────┬─────────────────┘
                                    │
                 ┌──────────────────┴──────────────────┐
                 ▼                                     ▼
      ┌──────────────────────┐              ┌──────────────────────┐
      │   ChromaDB Vectors   │              │   BM25 Lexical Node  │
      │  (Dense Embeddings)  │              │ (Sparse Exact Match) │
      └──────────┬───────────┘              └──────────┬───────────┘
                 │                                     │
                 └──────────────────┬──────────────────┘
                                    ▼
                  ┌───────────────────────────────────┐
                  │      Cross-Encoder Re-ranker      │
                  │     Top-K Dynamic Compression     │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │     Synthesizer & Reflexion Loop   │
                  │  - Cite Extraction & Validation   │
                  │  - Self-Correction Reflection     │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Grounded, Verified Enterprise Answer ]`,
            implementation: [
                "Hierarchical LangGraph State Machine: Decoupled query decomposition, dynamic retrieval routing, candidate extraction, and final synthesis into autonomous graph nodes with cyclic self-correction loops.",
                "Hybrid Retrieval Pipeline: Merged dense semantic similarity (ChromaDB with cosine distance) and sparse lexical signals (BM25) to prevent catastrophic miss rates on specialized alphanumeric codes and product names.",
                "Cross-Encoder Re-Ranking: Applied a cross-encoder scoring layer over candidate chunks to discard irrelevant distractors, reducing context noise and token overhead before prompt injection.",
                "Reflexion & Hallucination Guardrails: Evaluated generated responses against source citations in a second validation pass. When claims lacked grounding, the agent automatically reformed queries and re-retrieved.",
                "Production Microservice: Containerized with Docker and FastAPI, featuring Redis caching for sub-50ms warm responses on repeated query patterns."
            ],
            results: `Evaluated end-to-end using the RAGAS framework across a 50GB+ enterprise knowledge base. Achieved 0.91 context precision, 0.87 answer faithfulness, and cut hallucination rates by 62% compared to standard zero-shot LLM baselines while guaranteeing sub-2-second response latency.`,
            stack: {
                "Frameworks": "LangGraph, LangChain, OpenAI GPT-4o API",
                "Retrieval & Storage": "ChromaDB, BM25, Redis Cache",
                "Deployment": "FastAPI, Docker, Microservices Architecture",
                "Evaluation": "RAGAS Framework, Trulens, Context Precision"
            }
        },

        llmops_pipeline: {
            badge: "LLMOps · Automated Fine-Tuning · Streaming Telemetry",
            title: "Production LLMOps Pipeline with Real-Time Drift Detection and Automated Fine-Tuning",
            subtitle: "An event-driven MLOps infrastructure monitoring live inference distributions with Kafka, PySpark, and Prometheus, automatically triggering LoRA retraining on AWS SageMaker.",
            role: "ML Platform & Infrastructure Engineer",
            timeline: "6 Weeks · Production Infrastructure",
            status: "Enterprise Infrastructure (AWS Deployment)",
            githubUrl: null,
            demoUrl: null,
            kpis: [
                { val: "99.7%", label: "High-Availability System Uptime" },
                { val: "80%", label: "Manual Retraining Overhead Cut" },
                { val: "~5 hrs", label: "Single-GPU LoRA Retraining" },
                { val: "1,000+", label: "Concurrent Request Capacity" }
            ],
            problem: `Language models in production experience continuous data drift, domain vocabulary shifts, and degradation in generation quality over time. Traditional manual logging, offline script re-runs, and unmonitored deployments create operational friction, expensive GPU waste, and prolonged periods of degraded model outputs.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│                   EVENT-DRIVEN LLMOPS STREAMING PIPELINE               │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                  [ Production Client Inference Traffic ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    Apache Kafka Ingestion Stream  │
                  │   - Asynchronous Prompt/Response  │
                  │   - Latency & Token Metadata      │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │   PySpark Streaming Analytics     │
                  │   - Rolling BERTScore Calculation │
                  │   - ROUGE-L & Perplexity Drifts   │
                  └─────────────────┬─────────────────┘
                                    │
                   [ Drift Exceeds Tolerance Threshold ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │      AWS Lambda Orchestrator      │
                  │   - Auto-triggers SageMaker Job   │
                  │   - Dynamic GPU Spot Provisioning │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    LoRA / QLoRA PEFT Fine-Tuning  │
                  │   - MLflow Experiment Tracking    │
                  │   - Canary Model Evaluation       │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Prometheus Telemetry & Automated Deploy ]`,
            implementation: [
                "Real-Time Telemetry Streaming: Deployed an Apache Kafka event bus capturing prompts, generated tokens, and operational metrics with non-blocking async consumers.",
                "Distributed Drift Metric Computation: PySpark streaming jobs aggregated inference logs, computing rolling semantic similarity (BERTScore) and n-gram overlap (ROUGE-L) against gold baseline distributions.",
                "Serverless Retraining Orchestration: Configured AWS Lambda triggers that provision Amazon SageMaker GPU spot instances when drift metrics breach confidence thresholds.",
                "Parameter-Efficient Fine-Tuning (PEFT): Executed LoRA adapter retraining in ~5 hours on single-GPU hardware, avoiding expensive full-parameter updates while recovering domain accuracy.",
                "Comprehensive Observability: Instrumented Prometheus metrics exported to Grafana dashboards tracking p95/p99 latency, GPU utilization, memory saturation, and model error rates."
            ],
            results: `Maintained 99.7% uptime across 1,000+ concurrent requests over 30 days. Reduced manual engineering retraining overhead by 80%, providing a self-healing ML lifecycle that detects and adapts to domain shifts autonomously.`,
            stack: {
                "Streaming & Data": "Apache Kafka, PySpark, Redis, AWS S3",
                "Compute & Cloud": "AWS SageMaker, AWS Lambda, Docker",
                "Model Training": "PyTorch, Hugging Face PEFT, LoRA/QLoRA",
                "Observability": "MLflow, Prometheus, Grafana Telemetry"
            }
        },

        research_agent: {
            badge: "Autonomous Agents · MCP & Literature Mining",
            title: "Autonomous AI Research Agent with Multi-Source Knowledge Synthesis",
            subtitle: "An autonomous literature analysis agent utilizing LangGraph, MCP tool-calling, and LlamaIndex to compress comprehensive multi-paper scientific research from hours to minutes.",
            role: "AI Research Engineer & Creator",
            timeline: "3 Weeks · Deployed System",
            status: "Live on Hugging Face Spaces",
            githubUrl: null,
            demoUrl: "https://huggingface.co/brolydas",
            kpis: [
                { val: "88%", label: "Domain QA Accuracy" },
                { val: "+27 pts", label: "Outperformance vs Zero-Shot GPT-4" },
                { val: "< 5 min", label: "Full Literature Review Generation" },
                { val: "500+", label: "Monthly Active Community Users" }
            ],
            problem: `Synthesizing scientific literature across thousands of preprints is exhausting and time-consuming. Researchers spend hours tracking citations, verifying claims, and extracting methodological insights. Standard LLMs suffer from outdated knowledge cutoffs, hallucinated references, and lack tool mechanisms to query live repositories like ArXiv and PubMed.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│                   AUTONOMOUS RESEARCH AGENT ARCHITECTURE               │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                      [ User Research Objective ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    LangGraph Goal Planner Agent   │
                  │   - Hypotheses Generation         │
                  │   - Multi-Step Tool Dispatcher    │
                  └─────────────────┬─────────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
  ┌──────────────┐          ┌──────────────┐           ┌──────────────┐
  │  ArXiv API   │          │  PubMed API  │           │ Web Search   │
  │ (Preprints)  │          │ (Biomedical) │           │ (DuckDuckGo) │
  └──────┬───────┘          └──────┬───────┘           └──────┬───────┘
         │                         │                          │
         └─────────────────────────┼──────────────────────────┘
                                   │
                                   ▼
                  ┌───────────────────────────────────┐
                  │    LlamaIndex + Elasticsearch     │
                  │   - 10,000+ Papers Indexed        │
                  │   - Dense + Keyword Hybrid Index  │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │  Constitutional Fact-Check Loop   │
                  │   - Anthropic Claude API Dual Pass│
                  │   - Citation Grounding Validator  │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Interactive Streamlit Review & Synthesis ]`,
            implementation: [
                "LangGraph Autonomous State Machine: Built goal-oriented reasoning cycles that autonomously decompose research topics, formulate search keywords, query external tools, and summarize findings.",
                "Model Context Protocol (MCP) Tools: Integrated standardized MCP servers connecting the agent to ArXiv, PubMed, Semantic Scholar, PDF extraction engines, and web searchers.",
                "Scalable Scientific Corpus Indexing: Utilized LlamaIndex with Elasticsearch to index over 10,000 academic papers, supporting hierarchical chunking and metadata-filtered retrieval.",
                "Constitutional Fact-Checking: Engineered a dual-pass critique loop using Anthropic Claude to inspect synthesized statements against source PDF extracts, discarding any unsubstantiated claims.",
                "Streamlit Web Application: Deployed on Hugging Face Spaces with responsive interactive citation graphs, exportable Markdown summaries, and paper download links."
            ],
            results: `Attracted 500+ monthly active users on Hugging Face Spaces. Achieved 88% domain QA accuracy (+27 points above zero-shot GPT-4) and compressed full scientific literature synthesis time from 3-4 hours down to under 5 minutes.`,
            stack: {
                "Agentic Framework": "LangGraph, LlamaIndex, MCP Protocol",
                "LLM Backends": "Anthropic Claude API, Hugging Face Transformers",
                "Storage & Indexing": "Elasticsearch, Vector Indices, PDF Miner",
                "Deployment": "Streamlit, Hugging Face Spaces"
            }
        },

        semantic_retrieval: {
            badge: "NLP & Neural Vector Search · Sentence Transformers · FAISS",
            title: "Transformer-Based Semantic Retrieval System with Bi-Encoders & FAISS",
            subtitle: "Dense neural retrieval pipeline resolving the vocabulary mismatch problem via contrastive learning on Quora Question Pairs (QQP) and sub-10ms FAISS vector indexing.",
            role: "NLP / Machine Learning Engineer",
            timeline: "3 Weeks · Open Source Project",
            status: "Public Open Source Repository",
            githubUrl: "https://github.com/brolydas/Transformer-Based-Semantic-Retrieval-System",
            demoUrl: null,
            kpis: [
                { val: "Sub-10ms", label: "Dense Vector Retrieval Latency" },
                { val: "768-dim", label: "Dense Semantic Vector Space" },
                { val: "O(log N)", label: "FAISS Search Complexity" },
                { val: "MNRL", label: "Contrastive In-Batch Negative Loss" }
            ],
            problem: `Traditional lexical search algorithms (e.g. BM25, TF-IDF) depend on exact string overlap, suffering severely from the Vocabulary Mismatch Problem. For instance, a query for "cardiovascular health" fails to return documents about "heart fitness" without explicit keyword matches. Production systems need semantic understanding at scale without the latency penalties of Cross-Encoder inference.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│              BI-ENCODER NEURAL RETRIEVAL & FAISS PIPELINE              │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                      [ Input Natural Language Query ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    Bi-Encoder (Sentence-BERT)     │
                  │   distilbert-base-nli-mean-tokens │
                  │   Fine-tuned on QQP with MNRL     │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │      768-Dimensional Embedding    │
                  │        L2 Unit Normalization      │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │      FAISS Vector Index (FlatIP)  │
                  │   - Inner Product = Cosine Sim    │
                  │   - Sub-10ms Nearest Neighbor     │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Ranked Top-K Semantically Relevant Results ]`,
            implementation: [
                "Bi-Encoder Architecture: Utilized a dual-tower Sentence-BERT model based on distilbert-base-nli-mean-tokens. Queries and candidate corpus documents are encoded independently, enabling pre-computed document indices viable for real-time production.",
                "Contrastive Learning with MNRL: Fine-tuned on the Quora Question Pairs (QQP) dataset using Multiple Negatives Ranking Loss (MNRL). In-batch negatives force the embedding space to push non-matching pairs apart while pulling semantic equivalents together.",
                "L2 Normalization & Cosine Equivalence: Applied strict L2 normalization to all generated embeddings, enabling computationally cheap Inner Product (IP) calculations in FAISS to yield exact Cosine Similarity.",
                "FAISS High-Performance Indexing: Built an index utilizing FAISS IndexFlatIP for exact nearest neighbor matching with O(log N) scalable search complexity.",
                "Interactive Gradio Demo: Created an intuitive web interface allowing users to test ambiguous and paraphrased search queries in real time with ranked confidence scores."
            ],
            results: `Demonstrated significant improvements in Recall@K and Mean Reciprocal Rank (MRR) over lexical baselines on semantic paraphrase benchmarks, while achieving sub-10ms retrieval latency across the document corpus.`,
            stack: {
                "Deep Learning": "PyTorch, Sentence-Transformers, Hugging Face",
                "Vector Indexing": "FAISS (Facebook AI Similarity Search)",
                "Dataset": "Quora Question Pairs (QQP)",
                "Frontend": "Gradio Interactive UI, Python 3.10+"
            }
        },

        high_perf_cnn: {
            badge: "Computer Vision · High-Performance Computing (HPC) · Healthcare AI",
            title: "High-Performance CNN Vision System for Medical Histopathology Diagnosis",
            subtitle: "CUDA-accelerated deep learning vision system utilizing EfficientNet-B0 transfer learning, Automatic Mixed Precision (AMP), and non-blocking data prefetching for medical diagnostics.",
            role: "Deep Learning & Computer Vision Engineer",
            timeline: "3 Weeks · Open Source Project",
            status: "Public Open Source Repository",
            githubUrl: "https://github.com/brolydas/High-Performance-CNN",
            demoUrl: null,
            kpis: [
                { val: "> 96%", label: "Validation Classification Accuracy" },
                { val: "> 150 img/s", label: "Single-GPU Training Throughput" },
                { val: "2.5x", label: "Training Speedup via PyTorch AMP" },
                { val: "~40%", label: "GPU VRAM Footprint Reduction" }
            ],
            problem: `Medical imaging datasets (e.g. gigapixel histopathology slides) are computationally intensive and slow to process. Standard unoptimized PyTorch training loops create CPU-GPU communication bottlenecks, memory exhaustion (OOM), and prolonged iteration cycles that hinder research and deployment in clinical environments.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│            ACCELERATED MEDICAL VISION TRAINING ARCHITECTURE            │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                  [ LC25000 Cancer Histopathology Dataset ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    Asynchronous I/O Pipeline      │
                  │   - PyTorch DataLoader Workers (4)│
                  │   - Pin-Memory Non-Blocking DMA   │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │   Data Augmentation & Normalization│
                  │   - Random Flips, Rotations, Color │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │     EfficientNet-B0 Architecture  │
                  │   - Frozen Pretrained Backbone    │
                  │   - Custom Classifier + Dropout   │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │   Automatic Mixed Precision (AMP) │
                  │   - FP16 Tensor Core Operations   │
                  │   - GradScaler Dynamic Scaling    │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ >96% Validation Accuracy @ >150 img/sec ]`,
            implementation: [
                "EfficientNet-B0 Transfer Learning: Selected EfficientNet-B0 for its superior accuracy-to-parameter ratio compared to heavier ResNet architectures, freezing feature extractor weights and fine-tuning a custom classification head.",
                "Automatic Mixed Precision (AMP): Integrated torch.cuda.amp.GradScaler with autocast context managers, executing forward/backward passes in FP16 while maintaining dynamic gradient scaling to avoid numerical underflow.",
                "Non-Blocking Data Pipeline: Configured PyTorch DataLoaders with pin_memory=True and 4 asynchronous background workers, overlapping data prefetching on the CPU with GPU kernel execution.",
                "Robust Optimization: Utilized AdamW optimizer with weight decay, Cross-Entropy Loss with label smoothing (0.1) to avoid overconfident predictions on noisy tissue samples, and ReduceLROnPlateau adaptive scheduling.",
                "Modular Clean Architecture: Structured code into decoupled config, dataset, model, train, and validation modules for effortless experimentation and reproducibility."
            ],
            results: `Surpassed 96% validation accuracy across 5 distinct lung and colon cancer histopathology tissue classes while sustaining over 150 images/second throughput on a single GPU, delivering a 2.5x speedup and 40% memory saving over standard FP32 baselines.`,
            stack: {
                "Deep Learning": "PyTorch, Torchvision, CUDA, cuDNN",
                "Model Architecture": "EfficientNet-B0, ResNet Transfer Learning",
                "Optimization": "Automatic Mixed Precision (AMP), AdamW",
                "Dataset": "LC25000 Histopathology Benchmark"
            }
        },

        multimodal_search: {
            badge: "Multimodal AI · Vision-Language Models · CLIP & Vector DB",
            title: "Multimodal Search Engine with OpenAI CLIP & FAISS",
            subtitle: "Cross-modal semantic retrieval engine aligning natural language queries and visual imagery in a unified 512-dimensional embedding space on the MS-COCO benchmark.",
            role: "Multimodal ML Engineer",
            timeline: "3 Weeks · Open Source Project",
            status: "Public Open Source Repository",
            githubUrl: "https://github.com/brolydas/Multimodal-Search-Engine",
            demoUrl: null,
            kpis: [
                { val: "< 10ms", label: "Nearest-Neighbor Search Latency" },
                { val: "512-dim", label: "Joint Text-Image Semantic Space" },
                { val: "> 40%", label: "Latency Reduction via Index Tuning" },
                { val: "5,000+", label: "MS-COCO Benchmark Images Indexed" }
            ],
            problem: `Traditional image search systems rely on exact keyword matches or manual image tagging. This approach is labor-intensive, error-prone, and fundamentally fails to capture abstract conceptual meaning, atmosphere, or complex multi-object relationships (e.g. searching for "a peaceful morning by the lake" or "vintage car at sunset").`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│                 CROSS-MODAL CLIP EMBEDDING & FAISS SEARCH               │
└────────────────────────────────────────────────────────────────────────┘
                                    │
           ┌────────────────────────┴────────────────────────┐
           ▼                                                 ▼
   [ Text Natural Query ]                           [ Image Corpus (COCO) ]
           │                                                 │
           ▼                                                 ▼
   ┌──────────────────────┐                         ┌──────────────────────┐
   │  CLIP Text Encoder   │                         │  CLIP Vision Encoder │
   │ (Transformer ViT-B)  │                         │ (ViT-B/32 Backbone)  │
   └──────────┬───────────┘                         └──────────┬───────────┘
              │                                                │
              ▼                                                ▼
   ┌──────────────────────┐                         ┌──────────────────────┐
   │  512-dim Text Vector │                         │  512-dim Image Vector│
   │  L2 Normalized       │                         │  L2 Normalized       │
   └──────────┬───────────┘                         └──────────┬───────────┘
              │                                                │
              │                                                ▼
              │                                     ┌──────────────────────┐
              │                                     │  FAISS IndexFlatIP   │
              │                                     │  (Pre-indexed Corpus)│
              │                                     └──────────┬───────────┘
              │                                                │
              └─────────────────────┬──────────────────────────┘
                                    ▼
                  ┌───────────────────────────────────┐
                  │    Cosine Similarity Computation  │
                  │   - Inner Product on L2 Norms     │
                  │   - Sub-10ms Nearest Neighbors    │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Interactive Streamlit Cross-Modal Results ]`,
            implementation: [
                "OpenAI CLIP Dual-Encoder: Utilized CLIP ViT-B/32 architecture to project natural language text and visual imagery into an identical, shared 512-dimensional vector space.",
                "Batch Inference & Memory Safety: Implemented batch image preprocessing (batch size = 64) with PyTorch GPU acceleration, preventing out-of-memory errors and ensuring scalability to 118K+ image datasets.",
                "L2 Normalization for Cosine Similarity: Strictly L2-normalized all textual and visual embedding vectors, allowing FAISS Inner Product indexing to represent exact angular cosine distances.",
                "FAISS Optimization: Configured IndexFlatIP for exact retrieval and IndexIVFFlat for clustered centroid partitioning, reducing query latency by over 40% (sub-10ms lookups).",
                "Streamlit Application: Built an interactive, real-time web application displaying retrieved images alongside ground-truth COCO annotations."
            ],
            results: `Achieved sub-10ms query latency on the MS-COCO 2017 validation benchmark. The system demonstrated robust zero-shot cross-modal retrieval, accurately matching abstract poetic descriptions to complex visual imagery without any manual metadata labels.`,
            stack: {
                "Models": "OpenAI CLIP (ViT-B/32 Dual Encoder)",
                "Vector Search": "FAISS (IndexFlatIP & IndexIVFFlat)",
                "Data & Vision": "MS-COCO 2017, PIL, NumPy, PyTorch",
                "Frontend": "Streamlit, Python 3.12"
            }
        },

        ar_sudoku: {
            badge: "★ FIRST PROJECT MILESTONE · Computer Vision · Deep Learning · AR",
            title: "Real-Time AR Sudoku Solver with OpenCV, Custom CNN & Augmented Reality",
            subtitle: "Tharun's foundational AI project: an end-to-end computer vision and augmented reality web application that detects Sudoku grids from camera video feeds, recognizes digits via custom CNN, solves puzzles, and re-projects the solution in 3D perspective.",
            role: "Creator & Computer Vision Engineer (Foundational Milestone)",
            timeline: "Foundational Project Milestone",
            status: "Public Open Source Repository",
            githubUrl: "https://github.com/brolydas/AR-Sudoku-Solver",
            demoUrl: null,
            kpis: [
                { val: "99.2%", label: "Custom CNN Digit Recognition Accuracy" },
                { val: "< 15ms", label: "Backtracking Algorithmic Solve Time" },
                { val: "30 FPS", label: "Real-Time Camera Homography Pipeline" },
                { val: "100%", label: "Zero-External-API Offline Execution" }
            ],
            problem: `Recognizing and solving Sudoku puzzles directly from live video feeds in the physical world presents complex computer vision challenges: severe perspective distortion, uneven lighting, shadows, noisy printed textures, accurate segmentation of 81 individual grid cells, digit classification, and un-warping the calculated solution back into the original camera perspective at interactive framerates.`,
            architecture: `┌────────────────────────────────────────────────────────────────────────┐
│             REAL-TIME AUGMENTED REALITY SUDOKU SOLVER PIPELINE          │
└────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                      [ Live Video Camera Stream ]
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    OpenCV Computer Vision Pipe    │
                  │   - Adaptive Gaussian Threshold   │
                  │   - Dilation & Contour Detection  │
                  │   - Four-Corner Polygon Extract   │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │    Perspective Homography Warp    │
                  │   - Dynamic 4-Point Transform     │
                  │   - Slices 81 Individual Cells    │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │      Custom CNN Digit Classifier  │
                  │   - Trained on MNIST + Augment    │
                  │   - 99.2% Accuracy Classification │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │   Recursive Backtracking Solver   │
                  │   - Constraint Satisfaction       │
                  │   - Solves Hardest Puzzles in 15ms│
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                  ┌───────────────────────────────────┐
                  │   Inverse Homography AR Overlay   │
                  │   - Projects Digits in 3D Angle   │
                  │   - Flask Web Interface Delivery  │
                  └─────────────────┬─────────────────┘
                                    │
                                    ▼
                 [ Solved Puzzle Rendered Live in Real World ]`,
            implementation: [
                "OpenCV Image Processing: Applied Gaussian blurring, adaptive thresholding, and morphological dilation to identify the largest quadrilateral contour representing the Sudoku puzzle in the camera frame.",
                "Four-Point Perspective Transform: Calculated homography matrices to dynamically unwarp the tilted physical board into an aligned planar 450x450 grid and sliced it into 81 individual cell images.",
                "Custom Convolutional Neural Network: Engineered and trained a custom CNN in TensorFlow/Keras on the MNIST digit dataset with heavy affine transformations and noise injections to identify printed digits reliably.",
                "Constraint Satisfaction Backtracking Solver: Implemented an optimized recursive backtracking algorithm solving valid Sudoku boards in less than 15 milliseconds.",
                "Inverse Perspective AR Projection: Calculated inverse transformation matrices to project solved digits directly back into the live video stream matching the physical camera angle.",
                "Flask Web Application: Wrapped the pipeline into a responsive web interface with live video streaming and modern dark-mode scanning animations."
            ],
            results: `The foundational project that launched Tharun's AI engineering journey. Blended classical computer vision algorithms (homography, contour geometry) with deep learning classification and constraint optimization into an interactive, real-time augmented reality web tool.`,
            stack: {
                "Computer Vision": "OpenCV, NumPy, Perspective Transformations",
                "Deep Learning": "TensorFlow, Keras, Custom CNN, MNIST",
                "Backend & Web": "Flask, Python, HTML5 Canvas, JavaScript",
                "Milestone": "First End-to-End AI Engineering Project"
            }
        }
    };

    // =========================================================================
    // 8. CASE STUDY MODAL ENGINE
    // =========================================================================
    const modal = document.getElementById('caseStudyModal');
    const modalContent = document.getElementById('modalContent');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    function renderCaseStudy(key) {
        const cs = CASE_STUDIES[key];
        if (!cs) return;

        let githubBtnHtml = '';
        if (cs.githubUrl) {
            githubBtnHtml = `<a href="${cs.githubUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm"><i class="ph ph-github-logo"></i> View on GitHub ↗</a>`;
        } else {
            githubBtnHtml = `<span class="badge-internal"><i class="ph ph-lock-key"></i> ${cs.status}</span>`;
        }

        let demoBtnHtml = '';
        if (cs.demoUrl) {
            demoBtnHtml = `<a href="${cs.demoUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="ph ph-arrow-up-right"></i> Live Space ↗</a>`;
        }

        let kpiCardsHtml = cs.kpis.map(k => `
            <div class="kpi-card">
                <div class="kpi-val">${k.val}</div>
                <div class="kpi-label">${k.label}</div>
            </div>
        `).join('');

        let implListHtml = cs.implementation.map(item => `<li>${item}</li>`).join('');

        let stackBoxesHtml = Object.entries(cs.stack).map(([cat, items]) => `
            <div class="stack-cat-box">
                <div class="stack-cat-title">${cat}</div>
                <div class="stack-cat-items">${items}</div>
            </div>
        `).join('');

        modalContent.innerHTML = `
            <div class="modal-header-tag">✦ ${cs.badge}</div>
            <h2 class="modal-title">${cs.title}</h2>
            <p class="modal-subtitle">${cs.subtitle}</p>

            <div class="modal-meta-grid">
                <div class="modal-meta-item">
                    <div class="meta-label">ROLE</div>
                    <div class="meta-val">${cs.role}</div>
                </div>
                <div class="modal-meta-item">
                    <div class="meta-label">TIMELINE</div>
                    <div class="meta-val">${cs.timeline}</div>
                </div>
                <div class="modal-meta-item">
                    <div class="meta-label">STATUS</div>
                    <div class="meta-val">${cs.status}</div>
                </div>
                <div class="modal-meta-item">
                    <div class="meta-label">REPOSITORY</div>
                    <div class="meta-val">${cs.githubUrl ? 'Public Open Source' : 'Enterprise / Internal'}</div>
                </div>
            </div>

            <div class="modal-kpi-grid">
                ${kpiCardsHtml}
            </div>

            <div class="modal-section">
                <h3 class="modal-section-title"><i class="ph ph-warning-circle"></i> The Engineering Challenge</h3>
                <div class="modal-body-text">
                    <p>${cs.problem}</p>
                </div>
            </div>

            <div class="modal-section">
                <h3 class="modal-section-title"><i class="ph ph-git-fork"></i> System Architecture</h3>
                <div class="architecture-diagram">${cs.architecture}</div>
            </div>

            <div class="modal-section">
                <h3 class="modal-section-title"><i class="ph ph-cpu"></i> Key Technical Innovations &amp; Implementation</h3>
                <div class="modal-body-text">
                    <ul>${implListHtml}</ul>
                </div>
            </div>

            <div class="modal-section">
                <h3 class="modal-section-title"><i class="ph ph-chart-polar"></i> Evaluation &amp; Empirical Results</h3>
                <div class="modal-body-text">
                    <p>${cs.results}</p>
                </div>
            </div>

            <div class="modal-section">
                <h3 class="modal-section-title"><i class="ph ph-stack"></i> Complete Tech Stack</h3>
                <div class="stack-category-grid">
                    ${stackBoxesHtml}
                </div>
            </div>

            <div class="modal-footer-actions">
                ${githubBtnHtml}
                ${demoBtnHtml}
                <button class="btn btn-outline btn-sm" id="modalFooterClose"><i class="ph ph-x"></i> Close Case Study</button>
            </div>
        `;

        const footerClose = document.getElementById('modalFooterClose');
        if (footerClose) {
            footerClose.addEventListener('click', closeModal);
        }
    }

    function openModal(caseKey) {
        if (!modal) return;
        renderCaseStudy(caseKey);
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        window.location.hash = `case-study-${caseKey}`;
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        document.body.style.overflow = '';
        if (window.location.hash.startsWith('#case-study-')) {
            history.pushState(null, null, '#work');
        }
    }

    // Event listener for opening case studies
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.open-case-study, [data-case-study]');
        if (trigger) {
            e.preventDefault();
            const caseKey = trigger.getAttribute('data-case') || trigger.getAttribute('data-case-study');
            if (caseKey) {
                openModal(caseKey);
            }
        }
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // Check URL hash for direct case study deep-linking on page load
    function checkUrlHash() {
        const hash = window.location.hash;
        if (hash.startsWith('#case-study-')) {
            const key = hash.replace('#case-study-', '');
            if (CASE_STUDIES[key]) {
                openModal(key);
            }
        }
    }

    window.addEventListener('hashchange', checkUrlHash);
    checkUrlHash();

});
