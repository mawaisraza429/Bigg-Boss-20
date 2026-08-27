<?php
/**
 * Sidebar Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

if ( ! is_active_sidebar( 'sidebar-main' ) ) : ?>
    <!-- Default Dynamic Streaming Sidebar Widgets -->
    <div class="desi-widget widget-trending">
        <h3 class="desi-widget-title">
            <span>🔥</span> <?php esc_html_e( 'Trending Indian Serials', 'desi-serials' ); ?>
        </h3>
        <ul class="trending-shows-list">
            <li class="trending-item">
                <span class="trending-rank rank-1">1</span>
                <div class="trending-details">
                    <h4><a href="<?php echo esc_url( home_url( '/?s=Anupamaa' ) ); ?>">Anupamaa</a></h4>
                    <span class="trending-meta">Star Plus • 10:00 PM • ⭐ 4.9</span>
                </div>
            </li>
            <li class="trending-item">
                <span class="trending-rank rank-2">2</span>
                <div class="trending-details">
                    <h4><a href="<?php echo esc_url( home_url( '/?s=Bigg+Boss' ) ); ?>">Bigg Boss 19</a></h4>
                    <span class="trending-meta">Colors TV • 10:00 PM • ⭐ 4.9</span>
                </div>
            </li>
            <li class="trending-item">
                <span class="trending-rank rank-3">3</span>
                <div class="trending-details">
                    <h4><a href="<?php echo esc_url( home_url( '/?s=Yeh+Rishta' ) ); ?>">Yeh Rishta Kya Kehlata Hai</a></h4>
                    <span class="trending-meta">Star Plus • 9:30 PM • ⭐ 4.8</span>
                </div>
            </li>
            <li class="trending-item">
                <span class="trending-rank rank-4">4</span>
                <div class="trending-details">
                    <h4><a href="<?php echo esc_url( home_url( '/?s=Kundali+Bhagya' ) ); ?>">Kundali Bhagya</a></h4>
                    <span class="trending-meta">Zee TV • 9:30 PM • ⭐ 4.7</span>
                </div>
            </li>
            <li class="trending-item">
                <span class="trending-rank rank-5">5</span>
                <div class="trending-details">
                    <h4><a href="<?php echo esc_url( home_url( '/?s=Taarak+Mehta' ) ); ?>">Taarak Mehta Ka Ooltah Chashmah</a></h4>
                    <span class="trending-meta">SAB TV • 8:30 PM • ⭐ 4.9</span>
                </div>
            </li>
        </ul>
    </div>

    <div class="desi-widget widget-channel-schedule">
        <h3 class="desi-widget-title">
            <span>⏰</span> <?php esc_html_e( 'Tonight\'s Primetime Schedule', 'desi-serials' ); ?>
        </h3>
        <div class="schedule-rows">
            <div class="schedule-row">
                <span class="schedule-time">08:00 PM</span>
                <span class="schedule-show">Ghum Hai Kisikey Pyaar Meiin</span>
            </div>
            <div class="schedule-row">
                <span class="schedule-time">08:30 PM</span>
                <span class="schedule-show">Taarak Mehta Ka Ooltah Chashmah</span>
            </div>
            <div class="schedule-row">
                <span class="schedule-time">09:00 PM</span>
                <span class="schedule-show">Kumkum Bhagya</span>
            </div>
            <div class="schedule-row">
                <span class="schedule-time">09:30 PM</span>
                <span class="schedule-show">Yeh Rishta Kya Kehlata Hai</span>
            </div>
            <div class="schedule-row">
                <span class="schedule-time">10:00 PM</span>
                <span class="schedule-show">Anupamaa &amp; Bigg Boss</span>
            </div>
        </div>
    </div>

    <div class="desi-widget widget-telegram-banner">
        <div class="telegram-banner-box">
            <span class="tg-icon">📢</span>
            <h4><?php esc_html_e( 'Join Episode Alert Channel', 'desi-serials' ); ?></h4>
            <p><?php esc_html_e( 'Get instant notifications whenever new serial episodes & written updates go live.', 'desi-serials' ); ?></p>
            <a href="#" class="btn-telegram"><?php esc_html_e( 'Join Community', 'desi-serials' ); ?></a>
        </div>
    </div>
<?php else :
    dynamic_sidebar( 'sidebar-main' );
endif;
