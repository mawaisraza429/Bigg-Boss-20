/**
 * Desi Serials Theme - Main Vanilla JavaScript
 * Zero Frontend Framework Dependencies (100% Pure Vanilla JS)
 *
 * @package DesiSerials
 * @version 1.0.0
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('site-navigation');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('mobile-active');
        });
    }

    // 2. Video Server Switching (Single Episode Player)
    const serverButtons = document.querySelectorAll('.server-btn');
    const videoWrapper  = document.getElementById('desi-video-frame-wrapper');

    if (serverButtons.length > 0 && videoWrapper) {
        serverButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                serverButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const embedHtml = btn.getAttribute('data-embed');
                if (embedHtml) {
                    videoWrapper.innerHTML = embedHtml;
                } else {
                    const targetUrl = btn.getAttribute('data-src');
                    if (targetUrl) {
                        const existingIframe = videoWrapper.querySelector('iframe');
                        if (existingIframe) {
                            existingIframe.src = targetUrl;
                        } else {
                            videoWrapper.innerHTML = `<iframe src="${targetUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"></iframe>`;
                        }
                    }
                }
            });
        });
    }

    // 3. Homepage Channel Filter Tabs
    const filterTabs = document.querySelectorAll('#desi-channel-filter-bar .filter-tab');
    const episodeCards = document.querySelectorAll('#desi-episodes-grid .episode-card');

    if (filterTabs.length > 0 && episodeCards.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                filterTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const selectedChannel = tab.getAttribute('data-filter');

                episodeCards.forEach(card => {
                    const cardChannel = card.getAttribute('data-channel');
                    if (selectedChannel === 'all' || cardChannel === selectedChannel) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 4. Live Search Modal Functionality
    const searchTrigger = document.getElementById('desi-search-btn');
    const searchModal = document.getElementById('desi-search-modal');
    const closeSearchBtn = document.getElementById('close-search-modal');
    const liveSearchInput = document.getElementById('desi-live-search-input');
    const searchResultsContainer = document.getElementById('desi-search-results');
    const searchTags = document.querySelectorAll('.search-tag');

    function openSearchModal() {
        if (searchModal) {
            searchModal.classList.add('active');
            searchModal.setAttribute('aria-hidden', 'false');
            if (liveSearchInput) {
                setTimeout(() => liveSearchInput.focus(), 100);
            }
            document.body.style.overflow = 'hidden';
        }
    }

    function closeSearchModal() {
        if (searchModal) {
            searchModal.classList.remove('active');
            searchModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    }

    if (searchTrigger) {
        searchTrigger.addEventListener('click', openSearchModal);
    }

    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearchModal);
    }

    if (searchModal) {
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) {
                closeSearchModal();
            }
        });
    }

    // Shortcut: Press "/" to open search, Escape to close
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
            e.preventDefault();
            openSearchModal();
        } else if (e.key === 'Escape') {
            closeSearchModal();
            closeWatchlistDrawer();
        }
    });

    // Tag clicks inside search
    if (searchTags.length > 0 && liveSearchInput) {
        searchTags.forEach(tag => {
            tag.addEventListener('click', () => {
                const query = tag.getAttribute('data-query');
                if (query) {
                    liveSearchInput.value = query;
                    performLiveSearch(query);
                }
            });
        });
    }

    // Live AJAX Search with Debounce
    let searchDebounceTimer = null;
    if (liveSearchInput && typeof desiSerialsData !== 'undefined') {
        liveSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            clearTimeout(searchDebounceTimer);

            if (query.length < 2) {
                return;
            }

            searchDebounceTimer = setTimeout(() => {
                performLiveSearch(query);
            }, 300);
        });
    }

    function performLiveSearch(query) {
        if (!searchResultsContainer || typeof desiSerialsData === 'undefined') return;

        searchResultsContainer.innerHTML = '<div style="text-align:center; padding: 20px; color:#94a3b8;">Searching episodes & serials...</div>';

        const formData = new FormData();
        formData.append('action', 'desi_serials_search');
        formData.append('nonce', desiSerialsData.nonce);
        formData.append('query', query);

        fetch(desiSerialsData.ajaxUrl, {
            method: 'POST',
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            if (data.success && data.data && data.data.length > 0) {
                let html = '<div class="live-search-grid" style="display:flex; flex-direction:column; gap:10px;">';
                data.data.forEach(item => {
                    html += `
                        <a href="${item.link}" style="display:flex; align-items:center; gap:12px; padding:10px; background:#1e293b; border-radius:10px; text-decoration:none; color:#fff;">
                            ${item.thumb ? `<img src="${item.thumb}" style="width:60px; height:40px; object-fit:cover; border-radius:6px;" alt="" />` : ''}
                            <div style="flex:1;">
                                <div style="font-weight:700; font-size:14px;">${item.title}</div>
                                <div style="font-size:12px; color:#94a3b8;">${item.channel} • ${item.type}</div>
                            </div>
                            <span style="background:#dc2626; color:#fff; font-size:11px; font-weight:800; padding:4px 8px; border-radius:6px;">WATCH</span>
                        </a>
                    `;
                });
                html += '</div>';
                searchResultsContainer.innerHTML = html;
            } else {
                searchResultsContainer.innerHTML = `<div style="text-align:center; padding:20px; color:#94a3b8;">${desiSerialsData.strings.noResults || 'No results found.'}</div>`;
            }
        })
        .catch(() => {
            searchResultsContainer.innerHTML = '<div style="text-align:center; padding:20px; color:#ef4444;">Search request error.</div>';
        });
    }

    // 5. Watchlist / Bookmark Management (Local Storage)
    const WATCHLIST_KEY = 'desi_serials_watchlist';
    const watchlistTrigger = document.getElementById('desi-watchlist-btn');
    const watchlistDrawer = document.getElementById('desi-watchlist-drawer');
    const closeWatchlistBtn = document.getElementById('close-watchlist-drawer');
    const watchlistOverlay = document.getElementById('watchlist-overlay');
    const watchlistCounter = document.getElementById('watchlist-counter');
    const watchlistItemsContainer = document.getElementById('watchlist-items-container');

    function getWatchlist() {
        try {
            return JSON.parse(localStorage.getItem(WATCHLIST_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveWatchlist(list) {
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
        updateWatchlistUI();
    }

    function updateWatchlistUI() {
        const list = getWatchlist();
        if (watchlistCounter) {
            watchlistCounter.textContent = list.length;
        }

        if (!watchlistItemsContainer) return;

        if (list.length === 0) {
            watchlistItemsContainer.innerHTML = `
                <div class="empty-watchlist-state" style="text-align:center; padding:40px 10px; color:#94a3b8;">
                    <p style="font-weight:700; color:#fff; margin-bottom:4px;">No saved serials yet.</p>
                    <span style="font-size:12px;">Bookmark shows to access them quickly anytime.</span>
                </div>
            `;
            return;
        }

        let html = '<div style="display:flex; flex-direction:column; gap:12px;">';
        list.forEach((item, index) => {
            html += `
                <div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:10px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.06);">
                    <div style="flex:1; margin-right:10px;">
                        <a href="${item.url}" style="font-weight:700; font-size:13px; color:#fff; text-decoration:none; display:block;">${item.title}</a>
                        <span style="font-size:11px; color:#f59e0b;">Saved Show</span>
                    </div>
                    <button type="button" class="remove-from-watchlist" data-index="${index}" style="background:transparent; border:0; color:#ef4444; cursor:pointer; font-size:18px; padding:4px;">&times;</button>
                </div>
            `;
        });
        html += '</div>';
        watchlistItemsContainer.innerHTML = html;

        // Attach remove events
        const removeButtons = watchlistItemsContainer.querySelectorAll('.remove-from-watchlist');
        removeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'), 10);
                const current = getWatchlist();
                current.splice(idx, 1);
                saveWatchlist(current);
            });
        });
    }

    function openWatchlistDrawer() {
        if (watchlistDrawer && watchlistOverlay) {
            watchlistDrawer.classList.add('active');
            watchlistOverlay.classList.add('active');
            updateWatchlistUI();
        }
    }

    function closeWatchlistDrawer() {
        if (watchlistDrawer && watchlistOverlay) {
            watchlistDrawer.classList.remove('active');
            watchlistOverlay.classList.remove('active');
        }
    }

    if (watchlistTrigger) {
        watchlistTrigger.addEventListener('click', openWatchlistDrawer);
    }
    if (closeWatchlistBtn) {
        closeWatchlistBtn.addEventListener('click', closeWatchlistDrawer);
    }
    if (watchlistOverlay) {
        watchlistOverlay.addEventListener('click', closeWatchlistDrawer);
    }

    // Bookmark button on single episode
    const bookmarkActionBtn = document.querySelector('.bookmark-btn');
    if (bookmarkActionBtn) {
        bookmarkActionBtn.addEventListener('click', () => {
            const id = bookmarkActionBtn.getAttribute('data-id');
            const title = bookmarkActionBtn.getAttribute('data-title');
            const url = window.location.href;

            const list = getWatchlist();
            const exists = list.some(item => item.id === id);

            if (exists) {
                const filtered = list.filter(item => item.id !== id);
                saveWatchlist(filtered);
                bookmarkActionBtn.querySelector('span').textContent = 'Save to Watchlist';
            } else {
                list.push({ id, title, url });
                saveWatchlist(list);
                bookmarkActionBtn.querySelector('span').textContent = 'Saved in Watchlist ✓';
            }
        });
    }

    // 6. Share Button
    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            const url = shareBtn.getAttribute('data-url') || window.location.href;
            const title = shareBtn.getAttribute('data-title') || document.title;

            if (navigator.share) {
                navigator.share({ title, url }).catch(() => {});
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    alert(desiSerialsData?.strings?.copied || 'Link copied to clipboard!');
                });
            }
        });
    }

    // 7. Back to Top Smooth Scroll
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Initial Watchlist Counter Load
    updateWatchlistUI();
});
