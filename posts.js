/**
 * ============================================================================
 * PROJECT BLOG POSTS DATA STORE
 * ============================================================================
 * Add new posts to the top of `window.BLOG_POSTS` so newest entries appear first.
 * Put images in `assets/` (PNG, JPG, WebP, SVG, GIF) and reference them
 * with relative paths like `assets/my-screenshot.png`.
 *
 * Supported block types inside `blocks`:
 *   - { type: 'heading', text: 'Section Heading' }
 *   - { type: 'paragraph', text: 'Supports **bold**, `inline code`, and [links](https://...).' }
 *   - { type: 'image', src: 'assets/example.png', alt: 'Alt text', caption: 'Optional caption' }
 *   - { type: 'code', language: 'java', filename: 'Service.java', code: '...' }
 *   - { type: 'list', ordered: false, items: ['First **item**', 'Second `item`'] }
 *   - { type: 'callout', title: 'Key Takeaway', text: 'Highlighted note...' }
 *   - { type: 'quote', text: 'Pull quote text...', attribution: 'Optional source' }
 * ============================================================================
 */
window.BLOG_POSTS = [
  {
    slug: 'fog-on-the-horizon',
    title: 'Fog on the Horizon',
    date: '2026-12-11',
    readTime: '5 min read',
    tags: ['Andare', 'Ecco', 'AI', 'Mistral', 'Qwen', 'Architecture', 'Learning'],
    coverImage: 'assets/andare-deterministic-java-legos.jpg',
    coverAlt: 'Architecture diagram of Andare: Deterministic Java Legos Around Small Local LLMs running 100% locally on 8 GB Apple Silicon across 4 stages (AST Map and BM25, Route/Ground and Explore with Ministral 3B and LFM2.5-1.2B, Lego Normalizer and AST Splice with Qwen 3B, and Test and Scoped Heal with mvn test) plus Read-Only Helper Mode',
    hideCoverInModal: true,
    summary:
      'Why local coding agents like Andare help you take a walk off the AI freeway, how deterministic Java legos and small models fit together, and what auditing this draft against the repo reveals.',
    blocks: [
      {
        type: 'paragraph',
        text:
          'I had drafted a blog post earlier this week, but I didn’t get around to publishing it. I think some of its ideas are outdated now, but I want to share them for the sake of showing the evolution of learning while coding with AI. We can learn so quickly now, but there is also truth to the idea that we’re zooming down a freeway through thick fog. We trust the navigation to get us to our destination, but we should also be honest: much of this is experimental.'
      },
      {
        type: 'heading',
        text: 'Going for a walk'
      },
      {
        type: 'paragraph',
        text:
          'You could drive to your neighbor’s house, but it would be excessive. Instead, you could take a walk. On that walk, you’d learn more about your surroundings while saving gas. A similar principle applies to coding. As I’ve worked on Ecco, I’ve realized it’s easy to burn through tokens fast. Powerful models like Gemini Carbon can accomplish a lot, but they can also consume a vast amount of tokens. One option is to use cheaper models; another is to handle some coding via a local agent. This is non-trivial, as local agents can struggle with context and hallucinations.'
      },
      {
        type: 'paragraph',
        text:
          'However, like taking a walk, they also present an opportunity to learn more about your surroundings. If part of the goal when using AI is to gradually improve your own understanding while using it to navigate from point A to point B faster, local coding assistants form an important part of that feedback loop. We must occasionally look off the freeway, take a slower path, or make a detour to build our understanding while relying on navigation most of the time. That balance, combined with token costs, makes a local coding agent a compelling idea.'
      },
      {
        type: 'paragraph',
        text:
          'A local agent can offer functions to explain how a repository works and prompt the user on how best to request edits. This leverages human intelligence while helping us understand a codebase. We can then loop back to the agent to apply those edits. I also theorize that this approach works better for compiled languages like Java, where more deterministic and dense codebase representations—such as Abstract Syntax Trees (ASTs)—and compile-time checks help us operate effectively within the limits of local models.'
      },
      {
        type: 'paragraph',
        text:
          'To that end, I’ve started Andare, a local CLI to help you take a walk through your codebase and apply targeted edits. It’s still a work in progress. It successfully added a command to clear context in an Ecco session, but it still struggles with many tasks. I hope to keep refining it until I can iterate on Ecco almost entirely locally, relying on more powerful remote models only for "long-distance" freeway driving. You can find Andare here: [github.com/J-Rebs/andare](https://github.com/J-Rebs/andare).'
      },
      {
        type: 'heading',
        text: 'The scientific method and Legos'
      },
      {
        type: 'paragraph',
        text:
          'Andare has proved a tough nut to crack. I had thought that focusing a coding agent CLI on a single language with a strong compiler would make things straightforward, but it hasn’t worked out that way. Interestingly, models can plan decently well or write code decently well, but they struggle to do both simultaneously.'
      },
      {
        type: 'paragraph',
        text:
          'One improvement over the past week has been building smaller, modular tools—like Lego bricks—that the model can compose. Another has been using a lightweight model rather than pure deterministic lookups to help navigate the AST during the planning phase. The goal is to eliminate as many failure modes as possible, making it easy for the model to select pre-validated blocks that are guaranteed to fit together, much like building with Lego.'
      },
      {
        type: 'paragraph',
        text:
          'Another interesting aspect of developing Andare is the need to test different model combinations to evaluate performance. In a sense, software engineering is shifting closer to an empirical scientific process where we test hypotheses. In the past, we might have drawn up a plan and built a feature systematically. While that had elements of the scientific method, it felt much more like traditional construction. Now, coding is fast, but AI models are non-deterministic and rapidly evolving. These factors allow us to iterate quickly, test different approaches, and benchmark them against specific tasks—a fundamental mindset shift for a software engineer.'
      },
      {
        type: 'paragraph',
        text:
          'Additionally, the ideal toolset for a developer-scientist is far from settled. Antigravity is a powerful IDE, but I burn through credits very quickly. This week, I have partially switched over to Mistral’s local coding assistant, Vibe. This workflow has worked well and helps conserve my Antigravity credits for tasks like blog updates. I suspect—though I haven’t fully confirmed—that Gemini models and Antigravity tooling are particularly effective for front-end tasks, though that is mostly an intuitive hunch.'
      },
      {
        type: 'paragraph',
        text:
          'Finally, I am exploring ways to track and digest my weekly progress because AI enables such rapid development. I use Gemini to audit my blog posts against the changelog and suggest edits. I also try to generate more diagrams that can encode information in a way I can digest.'
      },
      {
        type: 'paragraph',
        text:
          'I am still working on making Andare broadly useful. In recent testing, combining Ministral-3-3B for planning with Qwen2.5-Coder-3B for code generation has yielded the best results. However, the combination has still not fully produced the desired outcome on the test prompt. I’ll keep iterating.'
      },
      {
        type: 'callout',
        title: 'Changelog Audit (Dec 11)',
        text:
          'Auditing this draft against `andare`’s `docs/changelog.md` shows how quickly the design sharpened: **Stage 1** (`JavaAstRepoMapper`) is purely deterministic JDK 21 `JavacTask` + Okapi BM25 (`0` LLM tokens, `< 50 ms`), while `MiniModelExplorer` (`LFM2.5-1.2B`) handles the lightweight symbol-extraction pre-pass inside **Stage 2** alongside `Ministral-3-3B` routing (`PlanVerifier` + `JarIndex`). The **Lego** layer (`JavaCodeNormalizer` + `JavaAstSplicer`) evolved into deterministic Java transforms wrapped *around* the 3B models—rescuing multi-line text blocks, adding missing JDK imports, extracting single members from whole-class replicas, and running an in-memory `javac` gate before `[y/N]`—rather than tools the model composes itself. On 8 GB Apple Silicon, `Ministral-3-3B` (route) + `Qwen2.5-Coder-3B` (splice) remains the strongest pairing; `LFM3-1.7B` is fast (`53–64 tok/s`) for routing but still hits semantic limits on full splices, and `Mellum 2.1` (`12B-A2.5B`, ~6.55 GB) is configured as the 16 GB+ coder preset.'
      },
      {
        type: 'image',
        src: 'assets/andare-deterministic-java-legos.jpg',
        alt: 'Architecture diagram of Andare: Deterministic Java Legos Around Small Local LLMs running 100% locally on 8 GB Apple Silicon across 4 stages (AST Map and BM25, Route/Ground and Explore with Ministral 3B and LFM2.5-1.2B, Lego Normalizer and AST Splice with Qwen 3B, and Test and Scoped Heal with mvn test) plus Read-Only Helper Mode',
        caption: 'Andare’s 4-stage deterministic Java pipeline around small local LLMs on 8 GB Apple Silicon, plus Read-Only Helper Mode (`/explain`, `/overview`).'
      }
    ]
  },
  {
    slug: 'the-fog-of-thought',
    title: 'The Fog of Thought',
    date: '2026-12-06',
    readTime: '4 min read',
    tags: ['Ecco', 'AI', 'Mistral', 'Ollama', 'Architecture', 'Performance', 'Learning'],
    coverImage: 'assets/ecco-ollama-turn-architecture.jpg',
    coverAlt: 'Architecture diagram showing how Ecco CLI (Java 21) and Ollama server work together in one turn across context window building, cold load, prefill, KV cache, decode, and optional tool calls',
    hideCoverInModal: true,
    summary:
      'Revising Ecco’s hybrid Metal GPU optimizations on 8 GB RAM, why fast AI planning can still wander, and mapping how Ecco and Ollama work together in one turn.',
    blocks: [
      {
        type: 'heading',
        text: 'First, a revision on prior optimizations'
      },
      {
        type: 'paragraph',
        text:
          'Before getting into the main topic, it’s worth revising our earlier understanding of the optimizations needed to run Ecco locally. While keeping zero layers on the Metal GPU (`num_gpu = 0`, pure CPU `mmap`) was safe, it wasn’t actually necessary for the smaller 3B model—offloading 20 of its 26 layers to the GPU still leaves plenty of headroom on 8 GB of RAM and makes replies faster. Likewise, aggressively timing out the model after just 2 minutes of idle time caused unnecessary cold reloads; keeping it warm for 10 minutes during a session (while still unloading immediately on exit or model switch) feels much snappier. The diagram below shows the revised setup.'
      },
      {
        type: 'image',
        src: 'assets/ecco-hybrid-metal-gpu-v2.jpg',
        alt: 'Revised comparison diagram of running local Mistral on an 8 GB Apple M2 Mac: safe CPU-only v1 (num_gpu = 0, 2m keep_alive) vs hybrid Metal GPU v2 (20 of 26 layers on Metal GPU, 2x context 4096, 10m keep_alive)',
        caption: 'Revised local Mistral setup on an 8 GB Apple M2 Mac: hybrid Metal GPU acceleration (20/26 layers) vs. CPU-only safe mode.'
      },
      {
        type: 'heading',
        text: 'The fog of thought and zooming down the freeway'
      },
      {
        type: 'paragraph',
        text:
          'In the prior post, I wrote about how useful it can be to think of AI in terms of navigation apps. We can use navigation for a while, and then over time build up our own understanding. That, however, raises two important follow-up points I want to start addressing here.'
      },
      {
        type: 'paragraph',
        text:
          'First, the allegory works great when we know point A and point B, but what if we don’t know all our stops along the way? The ability to drive far and fast means we may decide to start traveling to many locations, whether or not they are useful to us. We wander. Wandering is fine sometimes, but it can also be counterproductive. For example, should an ambulance wander? Probably not, for safety reasons. Should a logistics truck wander? Probably not, for cost reasons.'
      },
      {
        type: 'paragraph',
        text:
          'This relates to AI in that we can quickly generate code, text, context etc way too rapidly. It can be easy to overcomplicate things, to have something wander, and in the process, we make it way worse. That is probably why some things like Claude Code include a plan mode. I think the point here is slightly wider though. We can rapidly plan, but the plan itself can wander.'
      },
      {
        type: 'paragraph',
        text:
          'I noticed myself going down that path with Ecco and had to pull back. AI is extremely helpful once we know points [A, …, Z], but it can hinder progress if we don’t put deliberate thought into those points first. Sometimes that thought takes time, requires patience, or demands restraint rather than creativity.'
      },
      {
        type: 'paragraph',
        text:
          'Second, the temptation of speed can mean we don’t take the time to learn and eventually find our own paths. It is worth investing a good portion of the productivity gains from AI back into understanding how it got from A to B. That is one reason I decided to write another post quickly—if I don’t, I risk failing to synthesize what I’ve learned so far. (There is, of course, also the simple fact that I enjoy writing, so I’ll admit to some bias there.)'
      },
      {
        type: 'paragraph',
        text:
          'In the spirit of constant learning, the diagram below attempts to explain the architecture behind Ecco. Ecco itself relies on small local models and needs small, well-defined tools to function effectively. Without those, a smaller model may not have enough parameters encoded to succeed at its tasks the way a massive server-hosted model can.'
      },
      {
        type: 'paragraph',
        text:
          'The risk of learning this way is that you might make mistakes along the way. In that regard, it’s important to acknowledge where we still have fog in our thoughts and where things are clearer. This isn’t a new idea, and it’s natural to hold different levels of confidence in different pieces of information. I’d rate the diagram below as about 60% clear and 40% fog. Most of that fog is concentrated around KV caching. If you understand it better or have a clear mental model for it, please reach out!'
      },
      {
        type: 'image',
        src: 'assets/ecco-ollama-turn-architecture.jpg',
        alt: 'Architecture diagram showing how Ecco (Java 21 CLI) and Ollama (local server on Apple M2) work together in one turn: context window assembly, cold load, prefill with KV cache, token-by-token decode, optional tool call handoff, and rendering/saving',
        caption: 'How Ecco and Ollama work together in one turn—from context window assembly through prefill, KV cache, decode, and optional tool calls.'
      }
    ]
  },
  {
    slug: 'whats-your-freeway-exit',
    title: 'What’s Your Freeway Exit?',
    date: '2026-12-05',
    readTime: '4 min read',
    tags: ['Ecco', 'AI', 'Gemini', 'Mistral', 'Performance', 'Learning'],
    coverImage: 'assets/ecco-8gb-mac-before-after.jpg',
    coverAlt: 'Comparison diagram of running local Mistral on an 8 GB Apple M2 Mac before (system freeze from wired GPU RAM) and after tuning Ecco CLI (Ministral 3B text-only with CPU mmap, capped KV cache, and auto-unload)',
    coverCaption: 'Before vs. after tuning Ecco to run Mistral locally on an 8 GB Apple M2 Mac (diagram generated with Gemini).',
    summary:
      'After tuning Ecco to run Mistral smoothly on an 8 GB MacBook with AI-suggested optimizations, what navigation apps taught me about AI-assisted coding and learning.',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Following up on my last post, I said I needed more RAM. Ecco barely ran on my MacBook with 8GB of RAM and an earlier M-series chip. Then after an hour or so of prompting Neon in Antigravity, it runs fine. Here are the optimizations Neon came up with:'
      },
      {
        type: 'list',
        items: [
          'It moved from a larger Mistral model to a smaller one that is text-only.',
          'It shifted processing entirely onto the CPU with the ability to pull model weights from SSD memory (see: `mmap`).',
          'It limited the threads for processing.',
          'It capped the context window.',
          'It implemented more aggressive memory cleanup on exiting Ecco or switching models.',
          'It built out better profiling on startup for things like `HardwareProfile` and `MistralLocalProfile`.'
        ]
      },
      {
        type: 'image',
        src: 'assets/ecco-mmap-8gb-ram.jpg',
        alt: 'Diagram explaining how mmap demand-paging keeps model layers in the OS page cache instead of wired GPU memory to prevent freezes on 8 GB RAM',
        caption: 'How mmap prevents freezes on 8 GB RAM by using pageable OS memory instead of pinned GPU memory (diagram generated with Gemini).'
      },
      {
        type: 'paragraph',
        text:
          'How long would it have taken me to come up with all these ideas on my own? I’m not sure. Some of my own worries about AI have related to not feeling I understand everything that happens. How do I know that Neon picked the best optimizations, and do I understand those optimizations in depth? It seems sometimes that AI takes a shortcut, and that I am not truly the one in control.'
      },
      {
        type: 'paragraph',
        text:
          'Well, that assumes I was ever perfectly knowledgeable to start, which, while flattering, is perhaps not very truthful. To refine the point, one time when I fretted about AI writing my code, someone pointedly remarked back to me, “Well, were you just copy-pasting code before?” That’s an uncomfortable thought, isn’t it?'
      },
      {
        type: 'paragraph',
        text:
          'Here is where I think an allegory is useful. Before we had navigation systems on our phones, we had maps. On those maps, we could learn to figure out a path from point A to point B. Perhaps when driving on the freeway we had to go a bit slower to make sure we could read signs and not miss our freeway exit. Now, we can use an app on our phones to quickly come up with the optimized route from A to B. We zoom down the freeway with the app letting us know the correct exit.'
      },
      {
        type: 'paragraph',
        text:
          'Does that mean we never learn the map of the world around us? I actually don’t think so. Using navigation makes things faster, but over time if we repeat a route over and over, we can learn the way ourselves. Eventually, we stop using navigation and we may even discover a route that is a bit better than what the navigation app said was optimized. In the end, the route the app gave us may or may not have been the best for us, but we sure did save a lot of time for a route that was good enough in the meantime.'
      },
      {
        type: 'paragraph',
        text:
          'I think in many ways using AI is similar. It provides real utility, and it does speed things up. Rather than me getting bogged down or overwhelmed in forum posts, AI can propose a path that seems somewhat optimal. It may even be the most optimal. My responsibility over time is to try and digest what it is doing and develop my own understanding. This will make me a better user of AI over time and develop my own understanding of how to solve a problem.'
      },
      {
        type: 'paragraph',
        text:
          'Rather than going slow and maybe missing my freeway exit, I can go faster with the help of AI acting as navigation. This does of course depend on AI producing some route that is optimal enough. For coding a side project like this one, it’s already there.'
      },
      {
        type: 'paragraph',
        text:
          'That is not to say we should let AI determine the route for everything, and I wouldn’t claim to have enough knowledge to know when it will be ready for more things. That is beyond the scope of this. What I am trying to say is that AI in the narrow context of the tasks I have used it for does not have to mean I don’t learn or don’t have a say. Instead, I am saying it can save time while enabling me over time to catch up to it (at least to some degree). That, like navigation, seems like a good thing.'
      }
    ]
  },
  {
    slug: 'building-ecco',
    title: 'Building Ecco',
    date: '2026-12-04',
    readTime: '2 min read',
    tags: ['Ecco', 'AI', 'Gemini', 'Mistral'],
    coverImage: 'assets/ecco-mistral-cli.jpg',
    coverAlt: 'macOS desktop showing Ecco Java CLI running locally with Ollama pulling and serving the Mistral model alongside Activity Monitor memory usage',
    coverCaption: 'Running Ecco locally (java -jar target/ecco-cli.jar) backed by Ollama serving Mistral on an 8 GB Mac.',
    summary:
      'Why I built Ecco—a CLI chatbot built in Antigravity using Gemini models—to practice AI-human collaboration as a software engineer.',
    blocks: [
      {
        type: 'paragraph',
        text:
          "I like computer science because it gives me the power to build useful things. When I worked in tax, I wanted technology that would help solve my problems. In particular, it can be difficult to manually check every Excel formula, and there are many human steps that could cause an issue. More generally, I want to know if what I am doing is correct, but that can be difficult to verify manually. I thought that if I could automate tasks, I could ensure everything was right 100% of the time. To that end, I learned VBA and worked on several automation projects. However, my knowledge was limited, so I decided to return to school to complete CS undergraduate coursework—rather than an entire Bachelor's degree—followed by a Master's in CS."
      },
      {
        type: 'paragraph',
        text:
          'After that, I started working as a software engineer just as AI began to take off for coding. That process has only accelerated. Until now, I have felt conflicted about AI for coding because part of being an engineer felt like proving myself by building things manually. Also, AI felt fuzzy—how could I know what it produces is 100% correct? However, part of maturing as a software engineer has been realizing how rare perfection is. Software has bugs, systems are complex, and people have their own blind spots.'
      },
      {
        type: 'paragraph',
        text:
          'What we should try to do is build something useful while coming as close to 100% accuracy as possible, and for many of us, AI can help with that. It can examine code paths, prototype quickly, and, for me, know syntax better than I do. This does not diminish my role as a software engineer because I still need to point AI tooling in the right direction, challenge it, and learn from it. For example, I can learn syntax from it, while it can better understand a problem statement from me.'
      },
      {
        type: 'paragraph',
        text:
          'AI-human collaboration is a skill, so I wanted to build a project to practice it. Ecco is a CLI chatbot built in Antigravity using various Gemini models. Over time, I hope it can serve as a harness for my own learning and perhaps yours as well if you are reading this.'
      },
      {
        type: 'paragraph',
        text:
          'You can find Ecco here: [https://github.com/J-Rebs/ecco/tree/main](https://github.com/J-Rebs/ecco/tree/main). Two of my first lessons are (1) I need more RAM and (2) AI sometimes misses doc updates.'
      }
    ]
  }
];
