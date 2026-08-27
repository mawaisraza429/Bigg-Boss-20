<?php
/**
 * 404 Error Page Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap">
    <div class="desi-404-container">
        <div class="error-number">404</div>
        <h1 class="error-title"><?php esc_html_e( 'Episode Not Found', 'desi-serials' ); ?></h1>
        <p class="error-desc"><?php esc_html_e( 'The serial, episode, or page you were looking for might have been moved, removed, or does not exist yet.', 'desi-serials' ); ?></p>
        
        <div class="popular-shows-red-banner" style="max-width: 500px; margin: 30px auto;">
            <div class="banner-icon-circle">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            </div>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="color: #fff; text-decoration: none; font-weight: 800;">
                <?php esc_html_e( 'Watch Popular Shows on Homepage', 'desi-serials' ); ?>
            </a>
        </div>
    </div>
</div>

<?php get_footer(); ?>
