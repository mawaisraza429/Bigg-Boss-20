<?php
/**
 * The Front Page template file for Desi Serials Theme
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="desi-homepage-wrap">
    <!-- 1. Featured Spotlight Hero Section -->
    <?php get_template_part( 'template-parts/hero' ); ?>

    <div class="container main-content-container">
        <!-- 2. TV Networks & Channels Carousel Grid -->
        <section class="desi-section channels-section">
            <div class="section-header-compact">
                <h2 class="section-title-sm">
                    <span class="dot-accent"></span>
                    <?php esc_html_e( 'Browse by TV Network', 'desi-serials' ); ?>
                </h2>
                <a href="<?php echo esc_url( home_url( '/channels' ) ); ?>" class="view-all-link">
                    <?php esc_html_e( 'View All Channels', 'desi-serials' ); ?> &rarr;
                </a>
            </div>

            <div class="channel-cards-grid">
                <?php
                $channel_categories = get_categories( array(
                    'hide_empty' => false,
                    'number'     => 8,
                ) );

                if ( ! empty( $channel_categories ) && ! is_wp_error( $channel_categories ) ) :
                    foreach ( $channel_categories as $cat ) :
                        $slug = $cat->slug;
                        $name = $cat->name;
                        $count = $cat->count;
                        ?>
                        <a href="<?php echo esc_url( get_category_link( $cat ) ); ?>" class="channel-card-box channel-<?php echo esc_attr( $slug ); ?>">
                            <div class="channel-card-glow"></div>
                            <span class="channel-card-name"><?php echo esc_html( $name ); ?></span>
                            <span class="channel-card-count"><?php printf( _n( '%s Episode', '%s Episodes', $count, 'desi-serials' ), number_format_i18n( $count ) ); ?></span>
                        </a>
                    <?php endforeach;
                else : ?>
                    <!-- Default Static Network Cards Fallback -->
                    <a href="<?php echo esc_url( home_url( '/category/star-plus' ) ); ?>" class="channel-card-box channel-star-plus">
                        <span class="channel-card-name">Star Plus</span>
                        <span class="channel-card-count">12 Episodes</span>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/category/colors-tv' ) ); ?>" class="channel-card-box channel-colors-tv">
                        <span class="channel-card-name">Colors TV</span>
                        <span class="channel-card-count">10 Episodes</span>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/category/zee-tv' ) ); ?>" class="channel-card-box channel-zee-tv">
                        <span class="channel-card-name">Zee TV</span>
                        <span class="channel-card-count">8 Episodes</span>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/category/sony-tv' ) ); ?>" class="channel-card-box channel-sony-tv">
                        <span class="channel-card-name">Sony TV</span>
                        <span class="channel-card-count">6 Episodes</span>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/category/sab-tv' ) ); ?>" class="channel-card-box channel-sab-tv">
                        <span class="channel-card-name">SAB TV</span>
                        <span class="channel-card-count">4 Episodes</span>
                    </a>
                    <a href="<?php echo esc_url( home_url( '/category/star-bharat' ) ); ?>" class="channel-card-box channel-star-bharat">
                        <span class="channel-card-name">Star Bharat</span>
                        <span class="channel-card-count">3 Episodes</span>
                    </a>
                <?php endif; ?>
            </div>
        </section>

        <!-- 3. Popular Shows Across All TV Channels Section -->
        <section class="desi-section popular-serials-spotlight">
            <div class="popular-serials-box">
                <div class="box-top-tag">
                    <span class="star-badge">⭐ <?php esc_html_e( 'TOP RATED SERIALS', 'desi-serials' ); ?></span>
                </div>

                <!-- Solid Red Heading Banner as requested -->
                <div class="popular-shows-red-banner">
                    <div class="banner-icon-circle">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>
                    </div>
                    <h2 class="banner-title"><?php esc_html_e( 'Popular Shows Across All TV Channels', 'desi-serials' ); ?></h2>
                </div>

                <!-- Popular Serials Grid -->
                <div class="popular-serials-grid">
                    <?php
                    // Get categories with show banners or latest posts
                    $popular_cats = get_categories( array(
                        'hide_empty' => false,
                        'number'     => 6,
                    ) );

                    if ( ! empty( $popular_cats ) && ! is_wp_error( $popular_cats ) && count( $popular_cats ) > 1 ) :
                        foreach ( $popular_cats as $cat ) :
                            $cat_link = get_category_link( $cat );
                            // Find the latest post in this category to get a thumbnail
                            $cat_post_query = new WP_Query( array(
                                'cat'            => $cat->term_id,
                                'posts_per_page' => 1,
                                'post_status'    => 'publish',
                            ) );
                            $thumb_url = '';
                            if ( $cat_post_query->have_posts() ) {
                                while ( $cat_post_query->have_posts() ) {
                                    $cat_post_query->the_post();
                                    $thumb_url = get_the_post_thumbnail_url( get_the_ID(), 'medium' );
                                }
                                wp_reset_postdata();
                            }
                            ?>
                            <div class="serial-poster-card">
                                <a href="<?php echo esc_url( $cat_link ); ?>" class="poster-link-wrap">
                                    <div class="poster-img-wrap">
                                        <?php if ( $thumb_url ) : ?>
                                            <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php echo esc_attr( $cat->name ); ?>" loading="lazy" />
                                        <?php else : ?>
                                            <div class="poster-fallback-img">
                                                <span>📺</span>
                                            </div>
                                        <?php endif; ?>
                                        <span class="poster-channel-badge"><?php echo esc_html( $cat->name ); ?></span>
                                        <span class="poster-rating-badge">★ 4.9</span>
                                    </div>
                                    <div class="poster-info">
                                        <h3 class="poster-title"><?php echo esc_html( $cat->name ); ?></h3>
                                        <p class="poster-air-time"><?php printf( esc_html__( '%s Episodes Available', 'desi-serials' ), number_format_i18n( $cat->count ) ); ?></p>
                                    </div>
                                </a>
                            </div>
                        <?php
                        endforeach;
                    else : ?>
                        <!-- Static Fallback Previews for Fresh Install -->
                        <div class="serial-poster-card">
                            <a href="#" class="poster-link-wrap">
                                <div class="poster-img-wrap">
                                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" alt="Anupamaa" />
                                    <span class="poster-channel-badge">Star Plus</span>
                                    <span class="poster-rating-badge">★ 4.9</span>
                                </div>
                                <div class="poster-info">
                                    <h3 class="poster-title">Anupamaa</h3>
                                    <p class="poster-hindi-title">अनुपमा</p>
                                    <p class="poster-air-time">Mon-Sun @ 10:00 PM</p>
                                </div>
                            </a>
                        </div>
                        <div class="serial-poster-card">
                            <a href="#" class="poster-link-wrap">
                                <div class="poster-img-wrap">
                                    <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop" alt="Yeh Rishta Kya Kehlata Hai" />
                                    <span class="poster-channel-badge">Star Plus</span>
                                    <span class="poster-rating-badge">★ 4.8</span>
                                </div>
                                <div class="poster-info">
                                    <h3 class="poster-title">Yeh Rishta Kya Kehlata Hai</h3>
                                    <p class="poster-hindi-title">ये रिश्ता क्या कहलाता है</p>
                                    <p class="poster-air-time">Mon-Sun @ 9:30 PM</p>
                                </div>
                            </a>
                        </div>
                        <div class="serial-poster-card">
                            <a href="#" class="poster-link-wrap">
                                <div class="poster-img-wrap">
                                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop" alt="Bigg Boss 19" />
                                    <span class="poster-channel-badge">Colors TV</span>
                                    <span class="poster-rating-badge">★ 4.9</span>
                                </div>
                                <div class="poster-info">
                                    <h3 class="poster-title">Bigg Boss 19</h3>
                                    <p class="poster-hindi-title">बिग बॉस 19</p>
                                    <p class="poster-air-time">Daily @ 10:00 PM</p>
                                </div>
                            </a>
                        </div>
                        <div class="serial-poster-card">
                            <a href="#" class="poster-link-wrap">
                                <div class="poster-img-wrap">
                                    <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop" alt="Kundali Bhagya" />
                                    <span class="poster-channel-badge">Zee TV</span>
                                    <span class="poster-rating-badge">★ 4.7</span>
                                </div>
                                <div class="poster-info">
                                    <h3 class="poster-title">Kundali Bhagya</h3>
                                    <p class="poster-hindi-title">कुंडली भाग्य</p>
                                    <p class="poster-air-time">Mon-Fri @ 9:30 PM</p>
                                </div>
                            </a>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
        </section>

        <!-- 4. Recent Daily Episodes Grid with Red Watch Episode Buttons -->
        <section class="desi-section recent-episodes-section">
            <div class="section-header-flex">
                <div>
                    <h2 class="section-title">
                        <span class="fire-icon">🔥</span>
                        <?php esc_html_e( 'Today\'s Latest Episodes', 'desi-serials' ); ?>
                    </h2>
                    <p class="section-subtitle"><?php esc_html_e( 'Daily full episodes updated in 1080p HD across all Indian networks.', 'desi-serials' ); ?></p>
                </div>

                <!-- Channel Filter Tabs (Vanilla JS powered) -->
                <div class="channel-filter-tabs" id="desi-channel-filter-bar">
                    <button type="button" class="filter-tab active" data-filter="all"><?php esc_html_e( 'All Channels', 'desi-serials' ); ?></button>
                    <button type="button" class="filter-tab" data-filter="star-plus">Star Plus</button>
                    <button type="button" class="filter-tab" data-filter="colors-tv">Colors TV</button>
                    <button type="button" class="filter-tab" data-filter="zee-tv">Zee TV</button>
                    <button type="button" class="filter-tab" data-filter="sony-tv">Sony TV</button>
                    <button type="button" class="filter-tab" data-filter="sab-tv">SAB TV</button>
                </div>
            </div>

            <!-- Episodes Cards Grid (4 Columns x 4 Rows = 16 Posts per page) -->
            <div class="episodes-grid" id="desi-episodes-grid">
                <?php
                $paged = ( get_query_var( 'paged' ) ) ? get_query_var( 'paged' ) : ( ( get_query_var( 'page' ) ) ? get_query_var( 'page' ) : 1 );

                $episodes_query = new WP_Query( array(
                    'post_type'      => array( 'post', 'episode' ),
                    'posts_per_page' => 16,
                    'paged'          => $paged,
                    'post_status'    => 'publish',
                    'orderby'        => 'date',
                    'order'          => 'DESC',
                ) );

                if ( $episodes_query->have_posts() ) :
                    while ( $episodes_query->have_posts() ) : $episodes_query->the_post();
                        get_template_part( 'template-parts/cards' );
                    endwhile;
                else : ?>
                    <div class="no-episodes-found" style="grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: #94a3b8; background: #0b1120; border-radius: 16px; border: 1px dashed rgba(255,255,255,0.1);">
                        <p style="font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px;"><?php esc_html_e( 'No Episodes Published Yet', 'desi-serials' ); ?></p>
                        <p style="font-size: 13px; margin: 0;"><?php esc_html_e( 'Publish your first episode in WordPress Admin -> Posts or Episodes.', 'desi-serials' ); ?></p>
                    </div>
                <?php endif; ?>
            </div>

            <!-- Pagination Navigation (Above 16 Posts) -->
            <?php if ( $episodes_query->max_num_pages > 1 ) : ?>
                <div class="desi-pagination-wrapper">
                    <?php
                    echo paginate_links( array(
                        'total'        => $episodes_query->max_num_pages,
                        'current'      => $paged,
                        'prev_text'    => '&larr; ' . __( 'Previous', 'desi-serials' ),
                        'next_text'    => __( 'Next', 'desi-serials' ) . ' &rarr;',
                        'type'         => 'list',
                        'end_size'     => 2,
                        'mid_size'     => 2,
                    ) );
                    ?>
                </div>
            <?php endif; ?>
            <?php wp_reset_postdata(); ?>
        </section>

        <!-- 5. Daily Written Updates Section -->
        <section class="desi-section written-updates-section">
            <div class="section-header-compact">
                <h2 class="section-title">
                    <span class="book-icon">📖</span>
                    <?php esc_html_e( 'Daily Written Episode Updates', 'desi-serials' ); ?>
                </h2>
                <a href="<?php echo esc_url( home_url( '/category/written-updates' ) ); ?>" class="view-all-link">
                    <?php esc_html_e( 'View All Written Updates', 'desi-serials' ); ?> &rarr;
                </a>
            </div>

            <div class="written-updates-list">
                <article class="written-update-card">
                    <div class="update-channel-indicator star-plus"></div>
                    <div class="update-body">
                        <div class="update-meta">
                            <span class="update-show">Anupamaa</span>
                            <span class="update-time">15 mins ago</span>
                        </div>
                        <h3 class="update-title"><a href="#">Anupamaa 26th August 2026 Written Update: Anupama Takes a Bold Stand for the Dance Academy</a></h3>
                        <p class="update-snippet">In today's exciting episode, Anupama firmly confronts Toshu and Vanraj regarding their interference in the academy funds...</p>
                    </div>
                </article>
                <article class="written-update-card">
                    <div class="update-channel-indicator colors-tv"></div>
                    <div class="update-body">
                        <div class="update-meta">
                            <span class="update-show">Bigg Boss 19</span>
                            <span class="update-time">1 hour ago</span>
                        </div>
                        <h3 class="update-title"><a href="#">Bigg Boss 19 26th August 2026 Written Update: High-Voltage Captaincy Task Drama</a></h3>
                        <p class="update-snippet">Tensions flare inside the house as housemates battle for immunity in the grueling obstacle challenge...</p>
                    </div>
                </article>
            </div>
        </section>
    </div>
</div>

<?php get_footer(); ?>
