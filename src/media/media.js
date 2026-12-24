// Everything that moves on the media pages. The pages read and link without it.
(() => {
  const $ = (selector, from = document) => from.querySelector(selector);
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)];
  const make = (tag, props) => Object.assign(document.createElement(tag), props);
  const root = document.documentElement;
  const media = (query) => window.matchMedia(query);
  const quiet = media("(prefers-reduced-motion: reduce)");
  const hover = () => media("(hover: hover)").matches;
  const saveData = () => navigator.connection?.saveData;
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const ramp = (value, from, to) => clamp((value - from) / (to - from)); // 0 to 1 as value goes from `from` to `to`

  // Calls `change(visible)` as at least `amount` of the element comes on or goes off screen.
  const inView = (element, amount, change) => new IntersectionObserver(([entry]) => change(entry.isIntersecting && entry.intersectionRatio >= amount - 0.001), { threshold: amount }).observe(element);

  // Calls `update` at most once a frame on scroll, only while `element` is on screen, and once as it arrives or leaves.
  function onScrollNear(element, update) {
    let frame = 0, near = false;
    const run = () => { frame = 0; update(); };
    const schedule = () => { frame ||= requestAnimationFrame(run); };
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== near) window[entry.isIntersecting ? "addEventListener" : "removeEventListener"]("scroll", schedule, { passive: true });
      near = entry.isIntersecting;
      schedule();
    }).observe(element);
    return schedule;
  }

  // A spring over numbers that move together. The frame loop stops as soon as they rest.
  function spring(stiffness, damping, mass, rest, start, draw) {
    const value = [...start], goal = [...start], speed = start.map(() => 0);
    let frame = 0, last = 0;
    const step = (now) => {
      let left = Math.min(0.064, Math.max(0, (now - last) / 1000));
      for (last = now; left > 0; left -= 0.004) {
        const dt = Math.min(left, 0.004);
        value.forEach((at, i) => { speed[i] += ((stiffness * (goal[i] - at) - damping * speed[i]) / mass) * dt; value[i] += speed[i] * dt; });
      }
      const resting = value.every((at, i) => Math.abs(goal[i] - at) < rest && Math.abs(speed[i]) < rest * 20);
      if (resting) goal.forEach((to, i) => { value[i] = to; speed[i] = 0; });
      draw(value);
      frame = resting ? 0 : requestAnimationFrame(step);
    };
    return {
      value,
      to(...next) {
        next.forEach((to, i) => { goal[i] = to; });
        if (!frame && goal.some((to, i) => to !== value[i])) { last = performance.now(); frame = requestAnimationFrame(step); }
      },
      jump(...next) {
        cancelAnimationFrame(frame); frame = 0;
        next.forEach((to, i) => { goal[i] = value[i] = to; speed[i] = 0; });
        draw(value);
      },
    };
  }

  // A silent clip that fades in over a still. Downloaded only when first wanted.
  function clip(holder, src) {
    const video = make("video", { src, muted: true, loop: true, playsInline: true, tabIndex: -1, className: "preview-clip" });
    video.setAttribute("aria-hidden", "true");
    video.addEventListener("playing", () => { video.playing = true; video.dataset.visible = video.wanted; });
    holder.append(video);
    return video;
  }
  function preview(holder) {
    const src = $("[data-preview]", holder)?.dataset.preview;
    let video, timer;
    return (on) => {
      clearTimeout(timer);
      if (!src || quiet.matches) on = false;
      if (video) {
        video.wanted = on; video.dataset.visible = Boolean(on && video.playing);
        if (on) video.play().catch(() => {}); else video.pause(); // if autoplay is refused the poster simply stays
      } else if (on && hover() && !saveData()) {
        // Wait for the pointer or scroll to settle, so passing over a frame does not start a download.
        timer = setTimeout(() => { video = clip(holder, src); video.wanted = true; video.play().catch(() => {}); }, 140);
      }
    };
  }

  /* ---------- Menu ---------- */
  const toggle = $(".menu-toggle"), menu = $(".nav-links");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    root.style.overflow = open ? "hidden" : ""; // the page behind an open menu stays put
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle?.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  addEventListener("keydown", (event) => { if (event.key === "Escape" && menu?.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  /* ---------- Reveal once ---------- */
  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.dataset.shown = "";
    seen.unobserve(entry.target);
  }), { rootMargin: "0px 0px -55px 0px" });
  $$("[data-reveal]").forEach((element) => seen.observe(element));

  /* ---------- Scroll progress, where CSS cannot tie it to the scroll itself ---------- */
  const bar = $(".scroll-progress");
  if (bar && !CSS.supports("animation-timeline: scroll()")) {
    let frame = 0;
    const draw = () => { frame = 0; const end = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${end > 0 ? clamp(scrollY / end) : 0})`; };
    const schedule = () => { frame ||= requestAnimationFrame(draw); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    schedule();
  }

  /* ---------- A picture grows into the next page ---------- */
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[data-morph-link]");
    const picture = link && $("[data-morph]", link);
    if (!picture || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || quiet.matches) return;
    // Only one element may carry the name, so this page's own video gives it up first.
    $$(".project-media>*").forEach((element) => { element.style.viewTransitionName = "none"; });
    picture.style.viewTransitionName = "work";
  });
  addEventListener("pageshow", (event) => { if (event.persisted) $$("[data-morph],.project-media>*").forEach((element) => { element.style.viewTransitionName = ""; }); });

  /* ---------- Home: the photograph pulls back into a contact sheet ---------- */
  function contactSheet(section) {
    const PULLED = 0.74, GAP = 6; // share of the scroll that pulls the camera back; the rest holds still on the sheet
    const stage = $(".sheet-stage", section), camera = $(".sheet-camera", section), area = $(".sheet-area", section), list = $("ul", area);
    const print = $(".sheet-print", section), red = $(".sheet-print-red", section), shade = $(".sheet-shade", section), words = $(".hero-copy", section);
    const plane = $(".loupe-plane", section), caption = $(".sheet-caption", section), link = $("a", caption), pause = $("button", caption);
    const frames = $$("li", list), items = frames.map((frame) => ({ ...frame.dataset, ratio: Number(frame.dataset.ratio), href: $("a", frame).getAttribute("href") }));
    const startIndex = items.findIndex((item) => item.slug === "raft");
    let sheet, lens, inside, copies = [], shot, pulled = 0, settled = false, visible = false, touring = true, held = false;
    let active = startIndex, timer, clipTimer, video, lastTouch = false;

    // Rows of equal-height frames that fill the area, like strips of negatives laid on a sheet.
    function layOut(width, height) {
      const total = items.reduce((sum, item) => sum + item.ratio, 0);
      let best = [], bestArea = 0;
      for (let rowCount = 1; rowCount <= 14; rowCount++) {
        const rows = Array.from({ length: rowCount }, () => []);
        let run = 0;
        items.forEach(({ ratio }, index) => { rows[Math.min(rowCount - 1, Math.floor(((run + ratio / 2) / total) * rowCount))].push(index); run += ratio; });
        if (rows.some((row) => !row.length)) continue;
        const heights = rows.map((row) => (width - GAP * (row.length - 1)) / row.reduce((sum, index) => sum + items[index].ratio, 0));
        const tall = heights.reduce((sum, value) => sum + value, 0) + GAP * (rowCount - 1);
        const fit = Math.min(1, height / tall);
        if (fit * fit * tall <= bestArea) continue;
        bestArea = fit * fit * tall;
        const cells = [];
        let y = (height - tall * fit) / 2;
        rows.forEach((row, r) => {
          let x = (width * (1 - fit)) / 2;
          row.forEach((index) => { const w = heights[r] * items[index].ratio * fit; cells[index] = { x, y, w, h: heights[r] * fit }; x += w + GAP * fit; });
          y += (heights[r] + GAP) * fit;
        });
        best = cells;
      }
      return best;
    }
    const place = (element, cell, scale) => Object.assign(element.style, { left: `${cell.x * scale}px`, top: `${cell.y * scale}px`, width: `${cell.w * scale}px`, height: `${cell.h * scale}px` });

    // The loupe travels to the chosen point and opens once the sheet has settled, each on its own spring.
    function drawLens() {
      if (!lens) return;
      const [x, y] = eye.value, size = open.value[0], { radius, width, height, zoom } = sheet;
      // On phones the lens stops at the edge of the sheet, but still shows the chosen frame.
      const keepIn = (value, length) => (width < 700 ? Math.min(length - radius, Math.max(radius, value)) : value) - radius;
      const left = keepIn(x, width), top = Math.min(keepIn(y, height), height - radius * 2 + 12); // stays clear of the title below
      lens.style.transform = `translate(${left}px,${top}px) scale(${size})`;
      lens.style.opacity = size;
      lens.style.visibility = size > 0.001 ? "visible" : "hidden";
      inside.style.transform = `translate(${radius - x * zoom}px,${radius - y * zoom}px)`;
    }
    const eye = spring(210, 30, 0.7, 0.5, [0, 0], drawLens), open = spring(190, 24, 1, 0.005, [0], drawLens);
    // A closed loupe has nowhere to travel from.
    const moveEye = (x, y) => (quiet.matches || open.value[0] === 0 ? eye.jump(x, y) : eye.to(x, y));

    // The sheet's small pictures are enough from afar; what sits under the loupe gets the sharp file.
    function sharpen(x, y) {
      if (!lens || !settled) return;
      const reach = sheet.radius / sheet.zoom;
      sheet.cells.forEach((cell, index) => {
        const holder = copies[index];
        if (holder.sharp || Math.hypot(Math.max(cell.x - x, 0, x - cell.x - cell.w), Math.max(cell.y - y, 0, y - cell.y - cell.h)) > reach) return;
        holder.sharp = make("img", { alt: "", decoding: "async" });
        holder.sharp.addEventListener("load", () => holder.append(holder.sharp), { once: true });
        holder.sharp.src = items[index].thumb;
      });
    }
    const centre = (index) => { const cell = sheet.cells[index]; return [cell.x + cell.w / 2, cell.y + cell.h / 2]; };

    function lookAt(index) {
      if (!sheet) return;
      select(index);
      moveEye(...centre(index));
      sharpen(...centre(index));
    }
    function select(index) {
      if (index === active) return;
      active = index;
      const item = items[index], title = make("strong", { textContent: item.title }); // a new element, so it fades in again
      link.href = item.href;
      $("strong", link).replaceWith(title);
      $("span", link).textContent = item.meta;
      update();
    }
    // Everything that follows from the state: the tour and the clip inside the loupe.
    function update() {
      clearTimeout(timer);
      if (settled && visible && touring && !held && !quiet.matches) timer = setTimeout(() => lookAt((active + 7) % items.length), 2800);
      const src = settled && visible && !quiet.matches && hover() && !saveData() ? items[active].preview : undefined;
      if (video?.dataset.for === src && video) return;
      clearTimeout(clipTimer);
      video?.remove(); video = undefined;
      if (!src || !lens) return;
      // Waits for the loupe to rest before downloading, so sweeping across the sheet stays light.
      const holder = copies[active];
      clipTimer = setTimeout(() => {
        video = make("video", { src, autoplay: true, muted: true, loop: true, playsInline: true, tabIndex: -1 });
        video.dataset.for = src;
        video.addEventListener("playing", (event) => { event.target.dataset.visible = "true"; });
        holder.append(video);
      }, 220);
    }
    function settle(now) {
      if (now === settled) return;
      settled = now;
      caption.dataset.visible = now;
      $$("a,button", caption).forEach((control) => { control.tabIndex = now ? 0 : -1; });
      if (now) sharpen(...eye.value); else if (sheet) { held = false; lookAt(startIndex); }
      if (quiet.matches) open.jump(now ? 1 : 0); else open.to(now ? 1 : 0);
      update();
    }

    // Camera: the sheet and the opening photograph share one scale, so the photograph lands exactly in its frame.
    function aim(progress) {
      pulled = progress;
      if (!shot) return;
      const pull = ramp(progress, 0, PULLED), { scale, fromX, fromY, toX, toY } = shot, still = quiet.matches;
      const zoom = Math.pow(scale, 1 - (still ? 1 : pull * pull * (3 - 2 * pull)));
      const share = scale === 1 ? 1 : (scale - zoom) / (scale - 1); // move at the pace of the zoom, so the frame travels evenly
      const x = fromX + (toX - fromX) * share, y = fromY + (toY - fromY) * share;
      camera.style.transform = `translate(${x - toX * zoom}px,${y - toY * zoom}px) scale(${zoom})`;
      camera.style.opacity = ramp(pull, still ? 0.4 : 0.08, still ? 1 : 0.5);
      print.style.transform = still ? "" : `translate(${x - fromX}px,${y - fromY}px) scale(${zoom / scale})`;
      print.style.opacity = still ? 1 - ramp(pull, 0.4, 1) : 1;
      shade.style.opacity = 1 - ramp(pull, 0, 0.45);
      const tint = ramp(pull, 0.45, 0.95);
      red.style.opacity = tint;
      red.style.display = tint ? "" : "none"; // blending costs time even when invisible
      words.style.opacity = 1 - ramp(pull, 0, 0.26);
      words.style.transform = still ? "" : `translateY(${-70 * ramp(pull, 0, 0.3)}px)`;
      words.style.visibility = pull > 0.27 ? "hidden" : "visible";
      settle(pull > 0.985);
    }

    function measure() {
      const width = area.clientWidth, height = area.clientHeight, cells = layOut(width, height), cell = cells[startIndex], phone = width < 700;
      sheet = { width, height, cells, radius: Math.round(phone ? Math.min(width * 0.27, 120) : Math.min(height * 0.29, 215)), zoom: phone ? 2.3 : 1.95 };
      list.dataset.ready = "true";
      frames.forEach((frame, index) => place(frame, cells[index], 1));
      shot = {
        scale: print.offsetWidth / cell.w,
        fromX: print.offsetLeft + print.offsetWidth / 2, fromY: print.offsetTop + print.offsetHeight / 2,
        toX: area.offsetLeft + cell.x + cell.w / 2, toY: area.offsetTop + cell.y + cell.h / 2,
      };
      if (lens) {
        Object.assign(lens.style, { width: `${sheet.radius * 2}px`, height: `${sheet.radius * 2}px` });
        Object.assign(inside.style, { width: `${width * sheet.zoom}px`, height: `${height * sheet.zoom}px` });
        copies.forEach((copy, index) => place(copy, cells[index], sheet.zoom));
        eye.jump(...centre(active));
      }
      aim(pulled);
    }

    // Small pictures and the loupe arrive with the first sign of a visitor, not before.
    const signs = ["scroll", "pointermove", "pointerdown", "keydown"];
    function start() {
      signs.forEach((sign) => removeEventListener(sign, start));
      section.dataset.started = "";
      const later = $("source[data-later]", print);
      later.srcset = later.dataset.later; // upright phones: now fetch the sides of the opening photograph; its middle stays the sharp file
      const full = $(".print-full", print);
      full.decode().catch(() => {}).then(() => { full.dataset.ready = ""; });
      // The loupe holds every picture a second time. It is only seen at the end of the zoom, so it waits for a quiet moment.
      if (window.requestIdleCallback) requestIdleCallback(buildLoupe, { timeout: 900 }); else setTimeout(buildLoupe, 300);
    }
    function buildLoupe() {
      lens = make("div", { className: "loupe" });
      inside = make("div", { className: "loupe-sheet" });
      copies = frames.map((frame) => {
        const copy = make("span"), small = $("img", frame);
        copy.append(make("img", { src: small.getAttribute("src"), alt: "", decoding: "async" })); // same file as the sheet, so nothing extra is downloaded
        return copy;
      });
      inside.append(...copies);
      lens.append(inside);
      plane.append(lens);
      measure();
      if (settled) { sharpen(...eye.value); update(); }
    }

    area.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || !settled) return;
      const box = area.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
      held = true; moveEye(x, y); sharpen(x, y);
      const found = sheet.cells.findIndex((cell) => x >= cell.x && x <= cell.x + cell.w + GAP && y >= cell.y && y <= cell.y + cell.h + GAP);
      if (found >= 0) select(found);
      clearTimeout(timer);
    });
    area.addEventListener("pointerleave", () => { held = false; update(); });
    area.addEventListener("pointerdown", (event) => { lastTouch = event.pointerType !== "mouse"; });
    // Tabbing to a frame scrolls to the finished sheet and puts the loupe on it.
    area.addEventListener("focusin", (event) => {
      if (!event.target.matches(":focus-visible") || lastTouch) return;
      if (!settled) window.scrollTo({ top: section.offsetTop + section.offsetHeight - stage.offsetHeight, behavior: "instant" });
      held = true; lookAt(frames.indexOf(event.target.parentElement)); clearTimeout(timer);
    });
    pause.addEventListener("click", () => {
      touring = !touring; held = false;
      pause.toggleAttribute("data-on", !touring);
      pause.setAttribute("aria-label", touring ? "Stop the loupe moving by itself" : "Let the loupe move by itself");
      update();
    });
    $$("a,button", caption).forEach((control) => { control.tabIndex = -1; });
    caption.dataset.visible = false;

    // Measured against the stage, not the window: a phone's address bar changes the window while you scroll, and the zoom would jump.
    const progress = () => { const box = section.getBoundingClientRect(); return clamp(-box.top / (box.height - stage.offsetHeight)); };
    pulled = progress();
    const soften = spring(160, 32, 0.6, 0.0005, [pulled], ([value]) => aim(value));
    measure();
    new ResizeObserver(measure).observe(stage);
    inView(stage, 0.6, (now) => { visible = now; update(); });
    onScrollNear(section, () => (quiet.matches ? soften.jump(progress()) : soften.to(progress())));
    if (scrollY > 0) start();
    else signs.forEach((sign) => addEventListener(sign, start, { passive: true }));
  }

  /* ---------- Home: the work as one strip of film ---------- */
  function contactStrip(section) {
    const viewport = $(".strip-viewport", section), track = $(".strip-track", section), stage = $(".strip-stage", section);
    const frames = $$(".strip-frame", section), clips = frames.map((frame) => preview($(".strip-image", frame)));
    // With a mouse, scrolling the page pulls the strip through; otherwise it is an ordinary swipeable row.
    const desktop = media("(min-width: 900px) and (min-height: 560px) and (hover: hover) and (pointer: fine)");
    let travel = 0, selected = 0, visible = false, centres = [], schedule, place = 0, calm;
    // The prints hang in a shallow curve and swing a little when the line is pulled, then come to rest.
    // Only the print itself turns: its box is what a swipe snaps to, and must hold still or the two fight.
    // Where the line is swiped by hand the prints hang flat and only swing.
    const prints = frames.map((frame) => $(".strip-print", frame)), widths = [];
    let half = 1;
    function hang([sway]) {
      prints.forEach((print, index) => {
        const side = Math.max(-1.4, Math.min(1.4, (centres[index] - place - half) / half)), depth = travel ? 1 : 0;
        if (Math.abs(centres[index] - place - half) > half * 2.4) return; // far off screen
        const lag = sway * (0.75 + (index % 3) * 0.2) * Math.min(1, 280 / widths[index]); // wide prints are heavier and swing less
        print.style.transform = quiet.matches ? "" : `translateZ(${-16 * side * side * depth}px) rotateY(${-7 * side * depth * Math.min(1, 300 / widths[index])}deg) rotateZ(${lag}deg) rotateX(${Math.abs(lag) * 0.9}deg)`;
      });
    }
    const swing = spring(70, 5.5, 1, 0.02, [0], hang);
    function pull(next) {
      const moved = next - place;
      place = next;
      clearTimeout(calm);
      calm = setTimeout(() => swing.to(0), 70);
      hang(swing.value);
      if (moved && !quiet.matches) swing.to(Math.max(-5, Math.min(5, moved * 0.12)));
    }
    const play = () => clips.forEach((set, index) => set(index === selected && visible));
    function select(index) {
      if (index === selected) return;
      selected = index;
      frames.forEach((frame, i) => { frame.dataset.selected = i === index; });
      play();
    }
    // The frame under a point that slides from the left edge to the right, so the first and last can both be picked.
    function pick(offset, distance) {
      const point = offset + viewport.clientWidth * (0.18 + (distance > 0 ? clamp(offset / distance) : 0) * 0.64);
      let nearest = 0;
      centres.forEach((centre, index) => { if (Math.abs(centre - point) < Math.abs(centres[nearest] - point)) nearest = index; });
      select(nearest);
    }
    function follow() {
      if (!travel) return;
      const offset = Math.min(travel, Math.max(0, -section.getBoundingClientRect().top));
      track.style.transform = `translateX(${-offset}px)`;
      pull(offset);
      pick(offset, travel);
    }
    function measure() {
      centres = frames.map((frame, index) => frame.offsetLeft + (widths[index] = frame.offsetWidth) / 2);
      half = viewport.clientWidth / 2;
      const distance = track.scrollWidth - viewport.clientWidth;
      travel = desktop.matches && !quiet.matches && distance > 0 ? distance : 0;
      section.classList.toggle("strip--pinned", Boolean(travel));
      section.style.height = travel ? `calc(100svh + ${travel}px)` : "";
      if (!travel) { track.style.transform = ""; place = viewport.scrollLeft; }
      hang(swing.value);
      schedule?.();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(viewport); observer.observe(track); observer.observe(stage);
    desktop.addEventListener("change", measure);
    schedule = onScrollNear(section, follow);
    viewport.addEventListener("scroll", () => { if (!travel) { pull(viewport.scrollLeft); pick(viewport.scrollLeft, viewport.scrollWidth - viewport.clientWidth); } }, { passive: true });
    frames.forEach((frame, index) => {
      frame.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") select(index); });
      // Tabbing to a frame that is off to the side scrolls the page until the strip shows it.
      frame.addEventListener("focusin", (event) => {
        select(index);
        if (!travel || !event.target.matches(":focus-visible")) return;
        viewport.scrollLeft = 0;
        const offset = Math.min(travel, Math.max(0, centres[index] - viewport.clientWidth / 2));
        window.scrollTo({ top: section.getBoundingClientRect().top + scrollY + offset, behavior: "instant" });
      });
    });
    inView(section, 0.15, (now) => { visible = now; play(); });
  }

  /* ---------- Home: kinds of work ---------- */
  function ways(box) {
    const links = $$(".ways-list a", box), prints = $$(".ways-print img", box);
    links.forEach((link, index) => ["pointerenter", "focus"].forEach((type) => link.addEventListener(type, () => {
      links.forEach((other, i) => { other.dataset.active = i === index; });
      prints.forEach((print, i) => { print.dataset.active = i === index; });
    })));
  }

  /* ---------- Work: hover clips and the choice of category ---------- */
  $$(".work-card").forEach((card) => {
    const set = preview($(".work-card-media", card));
    card.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") set(true); });
    card.addEventListener("pointerleave", () => set(false));
    card.addEventListener("focus", () => set(card.matches(":focus-visible")));
    card.addEventListener("blur", () => set(false));
  });
  function filters(bar) {
    const buttons = $$("button", bar), status = bar.nextElementSibling, top = bar.previousElementSibling;
    const chosen = () => buttons.find((button) => button.dataset.id === root.dataset.filter) || buttons[0];
    function mark() {
      const current = chosen(), count = $("span", current).textContent;
      if (current.dataset.id === "all") delete root.dataset.filter;
      buttons.forEach((button) => button.setAttribute("aria-pressed", button === current));
      status.textContent = `${count} ${count === "1" ? "work" : "works"} shown`;
    }
    bar.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const id = button.dataset.id;
      root.dataset.filter = id;
      mark();
      // The bar stays in view while scrolling, so a new choice starts again from its first picture.
      const start = top.getBoundingClientRect().top + scrollY - 64;
      if (scrollY > start) window.scrollTo({ top: start, behavior: "instant" });
      bar.scrollTo({ left: button.offsetLeft - 20, behavior: quiet.matches ? "instant" : "smooth" });
      history.replaceState(null, "", id === "best" ? "/media/work" : `/media/work?filter=${id}`); // shareable link
      $(".chapters").getAnimations().forEach((animation) => { animation.cancel(); animation.play(); });
    });
    mark();
  }

  /* ---------- Full-screen photo viewer ---------- */
  function viewer(dialog) {
    const track = $(".viewer-track", dialog), text = $(".viewer-bar p", dialog), pictures = $$("img", track);
    let current = 0;
    function show(index) {
      current = index;
      text.textContent = pictures[index].alt;
      const notes = [pictures.length > 1 && `${index + 1} of ${pictures.length}`, pictures[index].dataset.camera].filter(Boolean);
      notes.forEach((note) => text.append(make("span", { textContent: note })));
    }
    function move(step) {
      const next = Math.min(pictures.length - 1, Math.max(0, current + step));
      track.scrollTo({ left: next * track.clientWidth, behavior: quiet.matches ? "instant" : "smooth" });
      show(next);
    }
    $$("[data-open]").forEach((opener, index) => opener.addEventListener("click", (event) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      pictures.forEach((picture) => {
        if (picture.src) return;
        picture.loading = "lazy"; picture.srcset = picture.dataset.srcset; picture.src = picture.dataset.src;
      });
      dialog.showModal(); // the browser keeps focus inside, closes on Escape and returns focus afterwards
      root.style.overflow = "hidden";
      track.scrollTo({ left: index * track.clientWidth, behavior: "instant" });
      show(index);
    }));
    track.addEventListener("scroll", () => { if (dialog.open) show(Math.round(track.scrollLeft / track.clientWidth)); }, { passive: true });
    dialog.addEventListener("close", () => { root.style.overflow = ""; });
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1);
    });
    $$("[data-step]", dialog).forEach((button) => button.addEventListener("click", () => move(Number(button.dataset.step))));
    $("[data-close]", dialog).addEventListener("click", () => dialog.close());
  }

  /* ---------- Copy, print, contact form ---------- */
  $$("[data-copy]").forEach((button) => {
    const label = $("span", button);
    let timer;
    button.addEventListener("click", async () => {
      let copied = true;
      try { await navigator.clipboard.writeText(button.dataset.copy); } catch { copied = false; }
      clearTimeout(timer);
      button.toggleAttribute("data-on", copied);
      label.textContent = copied ? "Email copied" : `Copy blocked. Write to ${button.dataset.copy}`;
      timer = setTimeout(() => { button.removeAttribute("data-on"); label.textContent = "Copy email"; }, 2600);
    });
  });
  $("[data-print]")?.addEventListener("click", () => print());

  function inquiry(form) {
    // Arriving from a service: /media/contact?service=Video+editing
    const asked = new URLSearchParams(location.search).get("service"), service = form.elements.projectType;
    if ([...service.options].some((option) => option.value === asked)) service.value = asked;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const viaWhatsApp = event.submitter?.value === "whatsapp", data = new FormData(form);
      const field = (name) => String(data.get(name) || "").trim();
      const type = field("projectType");
      const subject = encodeURIComponent(`Portfolio inquiry - ${type || "new project"}`);
      const text = encodeURIComponent([`Name: ${field("name")}`, `Reply email: ${field("email")}`, `Project type: ${type || "Not specified"}`, "", field("message")].join("\n"));
      if (viaWhatsApp) window.open(`https://wa.me/${form.dataset.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
      else location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${text}`;
      $(".form-status", form).textContent = `${viaWhatsApp ? "WhatsApp" : "Your email app"} should open with the inquiry prefilled. Send it from there.`;
    });
  }

  for (const [selector, enhance] of [[".sheet", contactSheet], [".strip", contactStrip], [".ways", ways], [".work-filters", filters], [".viewer", viewer], [".inquiry-form", inquiry]]) {
    const element = $(selector);
    if (element) enhance(element);
  }
})();
