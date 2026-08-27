<?php
/**
 * The Footer for Desi Serials Theme
 * 
 * @package DesiSerials
 * @version 1.0.0
 */
?>
</main><!-- #main-content -->

<!-- Global Watchlist Drawer -->
<aside id="desi-watchlist-drawer" class="watchlist-drawer" aria-hidden="true">
    <div class="watchlist-drawer-header">
        <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            <?php esc_html_e( 'Saved Watchlist', 'desi-serials' ); ?>
        </h3>
        <button type="button" id="close-watchlist-drawer" class="close-drawer-btn" aria-label="<?php esc_attr_e( 'Close Watchlist', 'desi-serials' ); ?>">&times;</button>
    </div>
    <div id="watchlist-items-container" class="watchlist-items-list">
        <div class="empty-watchlist-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            <p><?php esc_html_e( 'No saved serials or episodes yet.', 'desi-serials' ); ?></p>
            <span class="subtext"><?php esc_html_e( 'Click the bookmark icon on any show to save it here for quick access.', 'desi-serials' ); ?></span>
        </div>
    </div>
</aside>
<div id="watchlist-overlay" class="drawer-backdrop"></div>

<!-- Main Footer -->
<footer id="site-footer" class="site-footer">
    <div class="container footer-top-grid">
        <!-- Brand Info & Mission -->
        <div class="footer-col brand-col">
            <div class="footer-logo">
                <span class="logo-icon">▶</span>
                <span class="logo-text">Desi<span class="logo-accent">Serials</span></span>
                <span class="logo-badge">HD</span>
            </div>
            <p class="footer-desc">
                <?php esc_html_e( 'Watch Indian TV Shows, Serials, Dramas & Reality TV Episodes online in HD with multi-server mirror links and daily written updates.', 'desi-serials' ); ?>
            </p>
            <div class="disclaimer-badge">
                <span>🛡️ <?php esc_html_e( 'Fast Multi-Mirror Streaming • Daily Updates', 'desi-serials' ); ?></span>
            </div>
        </div>

        <!-- TV Networks Links -->
        <div class="footer-col">
            <h4 class="footer-col-title"><?php esc_html_e( 'TV Networks', 'desi-serials' ); ?></h4>
            <ul class="footer-links-list">
                <li><a href="<?php echo esc_url( home_url( '/channel/star-plus' ) ); ?>">Star Plus Serials</a></li>
                <li><a href="<?php echo esc_url( home_url( '/channel/colors-tv' ) ); ?>">Colors TV Shows</a></li>
                <li><a href="<?php echo esc_url( home_url( '/channel/zee-tv' ) ); ?>">Zee TV Dramas</a></li>
                <li><a href="<?php echo esc_url( home_url( '/channel/sony-tv' ) ); ?>">Sony Entertainment TV</a></li>
                <li><a href="<?php echo esc_url( home_url( '/channel/sab-tv' ) ); ?>">SAB TV Comedy Shows</a></li>
                <li><a href="<?php echo esc_url( home_url( '/channel/star-bharat' ) ); ?>">Star Bharat Serials</a></li>
            </ul>
        </div>

        <!-- Quick Links -->
        <div class="footer-col">
            <h4 class="footer-col-title"><?php esc_html_e( 'Quick Access', 'desi-serials' ); ?></h4>
            <ul class="footer-links-list">
                <li><a href="<?php echo esc_url( home_url( '/episodes' ) ); ?>"><?php esc_html_e( 'Today\'s Episodes', 'desi-serials' ); ?></a></li>
                <li><a href="<?php echo esc_url( home_url( '/serials' ) ); ?>"><?php esc_html_e( 'Popular Shows', 'desi-serials' ); ?></a></li>
                <li><a href="<?php echo esc_url( home_url( '/category/written-updates' ) ); ?>"><?php esc_html_e( 'Written Episode Updates', 'desi-serials' ); ?></a></li>
                <li><a href="<?php echo esc_url( home_url( '/dmca-disclaimer' ) ); ?>"><?php esc_html_e( 'DMCA & Disclaimer', 'desi-serials' ); ?></a></li>
                <li><a href="<?php echo esc_url( home_url( '/privacy-policy' ) ); ?>"><?php esc_html_e( 'Privacy Policy', 'desi-serials' ); ?></a></li>
            </ul>
        </div>

        <!-- DMCA Notice -->
        <div class="footer-col">
            <h4 class="footer-col-title"><?php esc_html_e( 'Legal & DMCA', 'desi-serials' ); ?></h4>
            <p class="footer-dmca-text">
                <?php esc_html_e( 'This site does not store any files on its server. All contents are provided by non-affiliated third parties and embedded video players.', 'desi-serials' ); ?>
            </p>
        </div>
    </div>

    <div class="footer-bottom-bar">
        <div class="container footer-bottom-inner">
            <p>&copy; <?php echo date( 'Y' ); ?> <?php bloginfo( 'name' ); ?>. <?php esc_html_e( 'All rights reserved.', 'desi-serials' ); ?></p>
            <div class="footer-tagline">
                <span><?php esc_html_e( 'Crafted for Indian TV Drama & Serials Streaming Fans', 'desi-serials' ); ?></span>
            </div>
            <button type="button" id="back-to-top-btn" class="back-to-top" aria-label="<?php esc_attr_e( 'Back to top', 'desi-serials' ); ?>">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
