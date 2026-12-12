const projects = [
  {
    id: "rag_system",
    implementation: [
      "Hierarchical LangGraph State Machine: Decoupled query decomposition, dynamic retrieval routing, candidate extraction, and final synthesis into autonomous graph nodes with cyclic self-correction loops.",
      "Hybrid Retrieval Pipeline: Merged dense semantic similarity (ChromaDB with cosine distance) and sparse lexical signals (BM25) to prevent catastrophic miss rates on specialized alphanumeric codes and product names.",
      "Cross-Encoder Re-Ranking: Applied a cross-encoder scoring layer over candidate chunks to discard irrelevant distractors, reducing context noise and token overhead before prompt injection.",
      "Reflexion & Hallucination Guardrails: Evaluated generated responses against source citations in a second validation pass. When claims lacked grounding, the agent automatically reformed queries and re-retrieved.",
      "Production Microservice: Containerized with Docker and FastAPI, featuring Redis caching for sub-50ms warm responses on repeated query patterns.",
    ],
    stack: {
      Frameworks: "LangGraph, LangChain, OpenAI GPT-4o API",
      "Retrieval & Storage": "ChromaDB, BM25, Redis Cache",
      Deployment: "FastAPI, Docker, Microservices Architecture",
      Evaluation: "RAGAS Framework, Trulens, Context Precision",
    },
    githubUrl: null,
  },
  {
    id: "llmops_pipeline",
    implementation: [
      "Real-Time Telemetry Streaming: Deployed an Apache Kafka event bus capturing prompts, generated tokens, and operational metrics with non-blocking async consumers.",
      "Distributed Drift Metric Computation: PySpark streaming jobs aggregated inference logs, computing rolling semantic similarity (BERTScore) and n-gram overlap (ROUGE-L) against gold baseline distributions.",
      "Serverless Retraining Orchestration: Configured AWS Lambda triggers that provision Amazon SageMaker GPU spot instances when drift metrics breach confidence thresholds.",
      "Parameter-Efficient Fine-Tuning (PEFT): Executed LoRA adapter retraining in ~5 hours on single-GPU hardware, avoiding expensive full-parameter updates while recovering domain accuracy.",
      "Comprehensive Observability: Instrumented Prometheus metrics exported to Grafana dashboards tracking p95/p99 latency, GPU utilization, memory saturation, and model error rates.",
    ],
    stack: {
      "Streaming & Data": "Apache Kafka, PySpark, Redis, AWS S3",
      "Compute & Cloud": "AWS SageMaker, AWS Lambda, Docker",
      "Model Training": "PyTorch, Hugging Face PEFT, LoRA/QLoRA",
      Observability: "MLflow, Prometheus, Grafana Telemetry",
    },
    githubUrl: null,
  },
  {
    id: "research_agent",
    implementation: [
      "LangGraph Autonomous State Machine: Built goal-oriented reasoning cycles that autonomously decompose research topics, formulate search keywords, query external tools, and summarize findings.",
      "Model Context Protocol (MCP) Tools: Integrated standardized MCP servers connecting the agent to ArXiv, PubMed, Semantic Scholar, PDF extraction engines, and web searchers.",
      "Scalable Scientific Corpus Indexing: Utilized LlamaIndex with Elasticsearch to index over 10,000 academic papers, supporting hierarchical chunking and metadata-filtered retrieval.",
      "Constitutional Fact-Checking: Engineered a dual-pass critique loop using Anthropic Claude to inspect synthesized statements against source PDF extracts, discarding any unsubstantiated claims.",
      "Streamlit Web Application: Deployed on Hugging Face Spaces with responsive interactive citation graphs, exportable Markdown summaries, and paper download links.",
    ],
    stack: {
      "Agentic Framework": "LangGraph, LlamaIndex, MCP Protocol",
      "LLM Backends": "Anthropic Claude API, Hugging Face Transformers",
      "Storage & Indexing": "Elasticsearch, Vector Indices, PDF Miner",
      Deployment: "Streamlit, Hugging Face Spaces",
    },
    githubUrl: null,
  },
  {
    id: "semantic_retrieval",
    implementation: [
      "Bi-Encoder Architecture: Utilized a dual-tower Sentence-BERT model based on distilbert-base-nli-mean-tokens. Queries and candidate corpus documents are encoded independently, enabling pre-computed document indices viable for real-time production.",
      "Contrastive Learning with MNRL: Fine-tuned on the Quora Question Pairs (QQP) dataset using Multiple Negatives Ranking Loss (MNRL). In-batch negatives force the embedding space to push non-matching pairs apart while pulling semantic equivalents together.",
      "L2 Normalization & Cosine Equivalence: Applied strict L2 normalization to all generated embeddings, enabling computationally cheap Inner Product (IP) calculations in FAISS to yield exact Cosine Similarity.",
      "FAISS High-Performance Indexing: Built an index utilizing FAISS IndexFlatIP for exact nearest neighbor matching with O(log N) scalable search complexity.",
      "Interactive Gradio Demo: Created an intuitive web interface allowing users to test ambiguous and paraphrased search queries as they arrive with ranked confidence scores.",
    ],
    stack: {
      "Deep Learning": "PyTorch, Sentence-Transformers, Hugging Face",
      "Vector Indexing": "FAISS (Facebook AI Similarity Search)",
      Dataset: "Quora Question Pairs (QQP)",
      Frontend: "Gradio Interactive UI, Python 3.10+",
    },
    githubUrl:
      "https://github.com/brolydas/Transformer-Based-Semantic-Retrieval-System",
  },
  {
    id: "high_perf_cnn",
    implementation: [
      "EfficientNet-B0 Transfer Learning: Selected EfficientNet-B0 for its superior accuracy-to-parameter ratio compared to heavier ResNet architectures, freezing feature extractor weights and fine-tuning a custom classification head.",
      "Automatic Mixed Precision (AMP): Integrated torch.cuda.amp.GradScaler with autocast context managers, executing forward/backward passes in FP16 while maintaining dynamic gradient scaling to avoid numerical underflow.",
      "Non-Blocking Data Pipeline: Configured PyTorch DataLoaders with pin_memory=True and 4 asynchronous background workers, overlapping data prefetching on the CPU with GPU kernel execution.",
      "Robust Optimization: Utilized AdamW optimizer with weight decay, Cross-Entropy Loss with label smoothing (0.1) to avoid overconfident predictions on noisy tissue samples, and ReduceLROnPlateau adaptive scheduling.",
      "Modular Clean Architecture: Structured code into decoupled config, dataset, model, train, and validation modules for effortless experimentation and reproducibility.",
    ],
    stack: {
      "Deep Learning": "PyTorch, Torchvision, CUDA, cuDNN",
      "Model Architecture": "EfficientNet-B0, ResNet Transfer Learning",
      Optimization: "Automatic Mixed Precision (AMP), AdamW",
      Dataset: "LC25000 Histopathology Benchmark",
    },
    githubUrl: "https://github.com/brolydas/High-Performance-CNN",
  },
  {
    id: "multimodal_search",
    implementation: [
      "OpenAI CLIP Dual-Encoder: Utilized CLIP ViT-B/32 architecture to project natural language text and visual imagery into an identical, shared 512-dimensional vector space.",
      "Batch Inference & Memory Safety: Implemented batch image preprocessing (batch size = 64) with PyTorch GPU acceleration, preventing out-of-memory errors and ensuring scalability to 118K+ image datasets.",
      "L2 Normalization for Cosine Similarity: Strictly L2-normalized all textual and visual embedding vectors, allowing FAISS Inner Product indexing to represent exact angular cosine distances.",
      "FAISS Optimization: Configured IndexFlatIP for exact retrieval and IndexIVFFlat for clustered centroid partitioning, reducing query latency by over 40% (sub-10ms lookups).",
      "Streamlit Application: Built an interactive, real-time web application displaying retrieved images alongside ground-truth COCO annotations.",
    ],
    stack: {
      Models: "OpenAI CLIP (ViT-B/32 Dual Encoder)",
      "Vector Search": "FAISS (IndexFlatIP & IndexIVFFlat)",
      "Data & Vision": "MS-COCO 2017, PIL, NumPy, PyTorch",
      Frontend: "Streamlit, Python 3.12",
    },
    githubUrl: "https://github.com/brolydas/Multimodal-Search-Engine",
  },
  {
    id: "ar_sudoku",
    implementation: [
      "OpenCV Image Processing: Applied Gaussian blurring, adaptive thresholding, and morphological dilation to identify the largest quadrilateral contour representing the Sudoku puzzle in the camera frame.",
      "Four-Point Perspective Transform: Calculated homography matrices to dynamically unwarp the tilted physical board into an aligned planar 450x450 grid and sliced it into 81 individual cell images.",
      "Custom Convolutional Neural Network: Engineered and trained a custom CNN in TensorFlow/Keras on the MNIST digit dataset with heavy affine transformations and noise injections to identify printed digits reliably.",
      "Constraint Satisfaction Backtracking Solver: Implemented an optimized recursive backtracking algorithm solving valid Sudoku boards in less than 15 milliseconds.",
      "Inverse Perspective AR Projection: Calculated inverse transformation matrices to project solved digits directly back into the live video stream matching the physical camera angle.",
      "Flask Web Application: Wrapped the pipeline into a responsive web interface with live video streaming and modern dark-mode scanning animations.",
    ],
    stack: {
      "Computer Vision": "OpenCV, NumPy, Perspective Transformations",
      "Deep Learning": "TensorFlow, Keras, Custom CNN, MNIST",
      "Backend & Web": "Flask, Python, HTML5 Canvas, JavaScript",
      Milestone: "First End-to-End AI Engineering Project",
    },
    githubUrl: "https://github.com/brolydas/AR-Sudoku-Solver",
  },
];
