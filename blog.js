document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Split-flap logo animation
  const flaps = document.querySelectorAll('.brand-logo-ticker .flap');
  if (flaps.length > 0) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ. ';
    flaps.forEach((flap, index) => {
      const target = flap.getAttribute('data-target');
      if (prefersReducedMotion) {
        flap.textContent = target;
        return;
      }
      let count = 0;
      const maxTicks = 6 + index * 2;
      function tick() {
        if (count < maxTicks) {
          flap.textContent = chars[Math.floor(Math.random() * chars.length)];
          count++;
          setTimeout(tick, 45);
        } else {
          flap.textContent = target;
        }
      }
      setTimeout(tick, 100 + index * 30);
    });
  }

  // Blog engine
  const blogGrid = document.getElementById('blog-posts-grid');
  const blogFilterBar = document.getElementById('blog-tag-filters');
  const blogResultsMeta = document.getElementById('blog-results-meta');
  const blogModal = document.getElementById('blog-modal');
  const blogModalBackdrop = document.getElementById('blog-modal-backdrop');
  const blogModalClose = document.getElementById('blog-modal-close');
  const blogModalMeta = document.getElementById('blog-modal-meta');
  const blogModalTags = document.getElementById('blog-modal-tags');
  const blogModalTitle = document.getElementById('blog-modal-title');
  const blogModalSummary = document.getElementById('blog-modal-summary');
  const blogModalCover = document.getElementById('blog-modal-cover');
  const blogModalCoverImg = document.getElementById('blog-modal-cover-img');
  const blogModalCoverCaption = document.getElementById('blog-modal-cover-caption');
  const blogModalBody = document.getElementById('blog-modal-body');
  const blogModalNav = document.getElementById('blog-modal-nav');

  const blogLightbox = document.getElementById('blog-lightbox');
  const blogLightboxBackdrop = document.getElementById('blog-lightbox-backdrop');
  const blogLightboxClose = document.getElementById('blog-lightbox-close');
  const blogLightboxImg = document.getElementById('blog-lightbox-img');
  const blogLightboxCaption = document.getElementById('blog-lightbox-caption');

  if (!blogGrid || !blogFilterBar || !blogModal) return;

  const rawPosts = Array.isArray(window.BLOG_POSTS) ? window.BLOG_POSTS : [];
  const posts = [...rawPosts].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  let activeTag = 'all';
  let lastFocusedEl = null;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const isSafeUrl = (url) => {
    const trimmed = String(url || '').trim();
    if (!trimmed) return false;
    if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
    if (/^(https?:)?\/\//i.test(trimmed)) return true;
    return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  };

  const formatInlineText = (rawText) => {
    let html = escapeHtml(rawText || '');
    html = html.replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      if (!isSafeUrl(url)) return label;
      const external = /^https?:\/\//i.test(url);
      const relAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a class="blog-inline-link" href="${escapeHtml(url)}"${relAttr}>${label}</a>`;
    });
    return html;
  };

  const formatPostDate = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
    const dateObj = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
  };

  const getTagCounts = () => {
    const counts = new Map();
    posts.forEach((post) => {
      (post.tags || []).forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  };

  const getFilteredPosts = () => {
    if (activeTag === 'all') return posts;
    return posts.filter((post) => (post.tags || []).includes(activeTag));
  };

  const setActiveTag = (tag) => {
    activeTag = activeTag === tag && tag !== 'all' ? 'all' : tag;
    renderTagFilters();
    renderPostGrid();
  };

  const renderTagFilters = () => {
    const tagCounts = getTagCounts();
    blogFilterBar.innerHTML = '';

    const createFilterButton = (label, value, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `blog-tag-filter${activeTag === value ? ' active' : ''}`;
      btn.setAttribute('aria-pressed', activeTag === value ? 'true' : 'false');
      btn.innerHTML = `<span>${escapeHtml(label)}</span><span class="blog-tag-count">${count}</span>`;
      btn.addEventListener('click', () => setActiveTag(value));
      return btn;
    };

    blogFilterBar.appendChild(createFilterButton('All Posts', 'all', posts.length));
    tagCounts.forEach(([tag, count]) => {
      blogFilterBar.appendChild(createFilterButton(tag, tag, count));
    });
  };

  const renderPostGrid = () => {
    const filtered = getFilteredPosts();
    blogGrid.innerHTML = '';

    if (blogResultsMeta) {
      blogResultsMeta.textContent =
        activeTag === 'all'
          ? `${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'}`
          : `${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'} tagged "${activeTag}"`;
    }

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'blog-empty-state';
      empty.innerHTML = '<p>No posts found for this tag yet.</p>';
      blogGrid.appendChild(empty);
      return;
    }

    filtered.forEach((post) => {
      const card = document.createElement('article');
      card.className = 'blog-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Read post: ${post.title}`);

      if (post.coverImage) {
        const media = document.createElement('div');
        media.className = 'blog-card-media';
        const img = document.createElement('img');
        img.src = post.coverImage;
        img.alt = post.coverAlt || post.title;
        img.loading = 'lazy';
        media.appendChild(img);
        card.appendChild(media);
      }

      const body = document.createElement('div');
      body.className = 'blog-card-body';

      const meta = document.createElement('div');
      meta.className = 'blog-card-meta';
      meta.textContent = [formatPostDate(post.date), post.readTime].filter(Boolean).join(' · ');
      body.appendChild(meta);

      const title = document.createElement('h2');
      title.className = 'blog-card-title';
      title.textContent = post.title;
      body.appendChild(title);

      if (post.summary) {
        const summary = document.createElement('p');
        summary.className = 'blog-card-summary';
        summary.textContent = post.summary;
        body.appendChild(summary);
      }

      if (Array.isArray(post.tags) && post.tags.length > 0) {
        const tagsWrap = document.createElement('div');
        tagsWrap.className = 'blog-card-tags';
        post.tags.forEach((tag) => {
          const tagBtn = document.createElement('button');
          tagBtn.type = 'button';
          tagBtn.className = `blog-tag-pill${activeTag === tag ? ' active' : ''}`;
          tagBtn.textContent = `#${tag}`;
          tagBtn.setAttribute('aria-label', `Filter posts by ${tag}`);
          tagBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            setActiveTag(tag);
          });
          tagsWrap.appendChild(tagBtn);
        });
        body.appendChild(tagsWrap);
      }

      const action = document.createElement('span');
      action.className = 'blog-card-action';
      action.innerHTML = 'Read Article <span class="action-arrow" aria-hidden="true">→</span>';
      body.appendChild(action);

      card.appendChild(body);
      card.addEventListener('click', () => openPostModal(post.slug));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPostModal(post.slug);
        }
      });

      blogGrid.appendChild(card);
    });
  };

  const openLightbox = (src, alt, caption) => {
    if (!blogLightbox || !blogLightboxImg) return;
    blogLightboxImg.src = src;
    blogLightboxImg.alt = alt || '';
    if (blogLightboxCaption) {
      if (caption) {
        blogLightboxCaption.textContent = caption;
        blogLightboxCaption.hidden = false;
      } else {
        blogLightboxCaption.textContent = '';
        blogLightboxCaption.hidden = true;
      }
    }
    blogLightbox.hidden = false;
    if (blogLightboxClose) blogLightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!blogLightbox) return;
    blogLightbox.hidden = true;
    if (blogLightboxImg) blogLightboxImg.src = '';
  };

  const renderBlock = (block) => {
    if (!block || !block.type) return null;

    switch (block.type) {
      case 'heading': {
        const h3 = document.createElement('h3');
        h3.className = 'blog-body-heading';
        h3.textContent = block.text || '';
        return h3;
      }
      case 'paragraph': {
        const p = document.createElement('p');
        p.className = 'blog-body-paragraph';
        p.innerHTML = formatInlineText(block.text || '');
        return p;
      }
      case 'image': {
        const fig = document.createElement('figure');
        fig.className = 'blog-figure';
        const img = document.createElement('img');
        img.src = block.src;
        img.alt = block.alt || '';
        img.loading = 'lazy';
        img.addEventListener('click', () => openLightbox(block.src, block.alt, block.caption));
        fig.appendChild(img);
        if (block.caption) {
          const cap = document.createElement('figcaption');
          cap.textContent = block.caption;
          fig.appendChild(cap);
        }
        return fig;
      }
      case 'video': {
        if (!isSafeUrl(block.src)) return null;
        const fig = document.createElement('figure');
        fig.className = 'blog-figure blog-video-figure';
        const video = document.createElement('video');
        video.className = 'blog-video';
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        if (block.poster && isSafeUrl(block.poster)) {
          video.poster = block.poster;
        }
        video.setAttribute('aria-label', block.alt || block.caption || 'Embedded video');
        const source = document.createElement('source');
        source.src = block.src;
        source.type = block.mimeType || 'video/mp4';
        video.appendChild(source);
        video.appendChild(document.createTextNode('Your browser does not support embedded video.'));
        fig.appendChild(video);
        if (block.caption) {
          const cap = document.createElement('figcaption');
          cap.textContent = block.caption;
          fig.appendChild(cap);
        }
        return fig;
      }
      case 'list': {
        const listEl = document.createElement(block.ordered ? 'ol' : 'ul');
        listEl.className = `blog-body-list${block.ordered ? ' ordered' : ''}`;
        (block.items || []).forEach((item) => {
          const li = document.createElement('li');
          li.innerHTML = formatInlineText(item);
          listEl.appendChild(li);
        });
        return listEl;
      }
      case 'code': {
        const wrap = document.createElement('div');
        wrap.className = 'blog-code-block';

        const header = document.createElement('div');
        header.className = 'blog-code-header';
        const label = document.createElement('span');
        label.textContent = block.filename || block.language || 'code';
        header.appendChild(label);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'blog-code-copy';
        copyBtn.textContent = 'Copy';
        copyBtn.addEventListener('click', () => {
          if (navigator.clipboard) {
            navigator.clipboard.writeText(block.code || '').then(() => {
              copyBtn.textContent = 'Copied!';
              setTimeout(() => {
                copyBtn.textContent = 'Copy';
              }, 1800);
            });
          }
        });
        header.appendChild(copyBtn);
        wrap.appendChild(header);

        const pre = document.createElement('pre');
        const code = document.createElement('code');
        code.textContent = block.code || '';
        pre.appendChild(code);
        wrap.appendChild(pre);
        return wrap;
      }
      case 'callout': {
        const box = document.createElement('aside');
        box.className = 'blog-callout';
        if (block.title) {
          const title = document.createElement('div');
          title.className = 'blog-callout-title';
          title.textContent = block.title;
          box.appendChild(title);
        }
        const body = document.createElement('p');
        body.innerHTML = formatInlineText(block.text || '');
        box.appendChild(body);
        return box;
      }
      case 'quote': {
        const quote = document.createElement('blockquote');
        quote.className = 'blog-quote';
        quote.innerHTML = `<p>${formatInlineText(block.text || '')}</p>`;
        if (block.attribution) {
          const footer = document.createElement('footer');
          footer.textContent = `— ${block.attribution}`;
          quote.appendChild(footer);
        }
        return quote;
      }
      default:
        return null;
    }
  };

  const pauseModalMedia = () => {
    if (!blogModalBody) return;
    blogModalBody.querySelectorAll('video').forEach((v) => v.pause());
  };

  const openPostModal = (slug, updateHash = true) => {
    const postIndex = posts.findIndex((p) => p.slug === slug);
    if (postIndex === -1) return;

    pauseModalMedia();
    const post = posts[postIndex];
    lastFocusedEl = document.activeElement;

    blogModalMeta.textContent = [formatPostDate(post.date), post.readTime].filter(Boolean).join(' · ');
    blogModalTitle.textContent = post.title;
    blogModalSummary.textContent = post.summary || '';
    blogModalSummary.hidden = !post.summary;

    blogModalTags.innerHTML = '';
    (post.tags || []).forEach((tag) => {
      const tagBtn = document.createElement('button');
      tagBtn.type = 'button';
      tagBtn.className = 'blog-tag-pill';
      tagBtn.textContent = `#${tag}`;
      tagBtn.addEventListener('click', () => {
        closePostModal();
        activeTag = tag;
        renderTagFilters();
        renderPostGrid();
      });
      blogModalTags.appendChild(tagBtn);
    });

    if (post.coverImage && !post.hideCoverInModal) {
      blogModalCoverImg.src = post.coverImage;
      blogModalCoverImg.alt = post.coverAlt || post.title;
      blogModalCoverImg.onclick = () => openLightbox(post.coverImage, post.coverAlt || post.title, post.coverCaption);
      if (post.coverCaption) {
        blogModalCoverCaption.textContent = post.coverCaption;
        blogModalCoverCaption.hidden = false;
      } else {
        blogModalCoverCaption.textContent = '';
        blogModalCoverCaption.hidden = true;
      }
      blogModalCover.hidden = false;
    } else {
      blogModalCover.hidden = true;
      blogModalCoverImg.src = '';
    }

    blogModalBody.innerHTML = '';
    (post.blocks || []).forEach((block) => {
      const node = renderBlock(block);
      if (node) blogModalBody.appendChild(node);
    });

    blogModalNav.innerHTML = '';
    const newerPost = postIndex > 0 ? posts[postIndex - 1] : null;
    const olderPost = postIndex < posts.length - 1 ? posts[postIndex + 1] : null;

    if (newerPost) {
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'blog-modal-nav-btn prev';
      prevBtn.innerHTML = `<span class="blog-modal-nav-dir">← Newer</span><span class="blog-modal-nav-title">${escapeHtml(newerPost.title)}</span>`;
      prevBtn.addEventListener('click', () => openPostModal(newerPost.slug));
      blogModalNav.appendChild(prevBtn);
    }
    if (olderPost) {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'blog-modal-nav-btn next';
      nextBtn.innerHTML = `<span class="blog-modal-nav-dir">Older →</span><span class="blog-modal-nav-title">${escapeHtml(olderPost.title)}</span>`;
      nextBtn.addEventListener('click', () => openPostModal(olderPost.slug));
      blogModalNav.appendChild(nextBtn);
    }
    blogModalNav.hidden = !newerPost && !olderPost;

    blogModal.hidden = false;
    blogModal.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#post=${encodeURIComponent(post.slug)}`);
    }
    if (blogModalClose) blogModalClose.focus();
  };

  const closePostModal = () => {
    if (blogModal.hidden) return;
    pauseModalMedia();
    closeLightbox();
    blogModal.hidden = true;
    document.body.style.overflow = '';

    if ((window.location.hash.startsWith('#post=') || window.location.hash.startsWith('#blog=')) && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  if (blogModalClose) blogModalClose.addEventListener('click', closePostModal);
  if (blogModalBackdrop) blogModalBackdrop.addEventListener('click', closePostModal);
  if (blogLightboxClose) blogLightboxClose.addEventListener('click', closeLightbox);
  if (blogLightboxBackdrop) blogLightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (blogLightbox && !blogLightbox.hidden) {
      closeLightbox();
    } else if (!blogModal.hidden) {
      closePostModal();
    }
  });

  renderTagFilters();
  renderPostGrid();

  const hash = window.location.hash;
  const slugMatch = hash.startsWith('#post=')
    ? decodeURIComponent(hash.slice('#post='.length))
    : hash.startsWith('#blog=')
      ? decodeURIComponent(hash.slice('#blog='.length))
      : null;

  if (slugMatch && posts.some((p) => p.slug === slugMatch)) {
    openPostModal(slugMatch, false);
  }
});
