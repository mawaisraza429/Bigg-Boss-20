<?php
/**
 * Single Episode Template (and Fallback for Single Posts)
 *
 * @package DesiSerials
 * @version 1.0.0
 */

get_header(); ?>

<div class="container main-content-container page-wrap single-episode-wrap">
    <?php while ( have_posts() ) : the_post();
        $post_id        = get_the_ID();
        $server1_code   = get_post_meta( $post_id, '_desi_server_1', true );
        $server1_lbl    = get_post_meta( $post_id, '_desi_server_1_label', true ) ?: __( 'Server 1 (Colors HD Direct)', 'desi-serials' );
        $server2_code   = get_post_meta( $post_id, '_desi_server_2', true );
        $server2_lbl    = get_post_meta( $post_id, '_desi_server_2_label', true ) ?: __( 'Server 2 (DesiStream Ultra)', 'desi-serials' );
        $server3_code   = get_post_meta( $post_id, '_desi_server_3', true );
        $server3_lbl    = get_post_meta( $post_id, '_desi_server_3_label', true ) ?: __( 'Server 3 (Mirror 3)', 'desi-serials' );
        $server4_code   = get_post_meta( $post_id, '_desi_server_4', true );
        $server4_lbl    = get_post_meta( $post_id, '_desi_server_4_label', true ) ?: __( 'Server 4 (DailyMotion)', 'desi-serials' );

        $air_date       = get_post_meta( $post_id, '_desi_air_date', true ) ?: 'Mon - Sun @ 10:00 PM IST';
        $episode_num    = get_post_meta( $post_id, '_desi_episode_num', true ) ?: '23';
        $hindi_title    = get_post_meta( $post_id, '_desi_hindi_title', true );
        $duration       = get_post_meta( $post_id, '_desi_duration', true );
        $written_update = get_post_meta( $post_id, '_desi_written_update', true );

        $categories   = get_the_category( $post_id );
        $channel_name = ( ! empty( $categories ) ) ? $categories[0]->name : 'Colors TV';
        $thumb_url    = get_the_post_thumbnail_url( $post_id, 'hero-banner' );

        $servers_list = array(
            1 => array( 'code' => $server1_code, 'label' => $server1_lbl, 'quality' => '1080p', 'active' => true ),
            2 => array( 'code' => $server2_code, 'label' => $server2_lbl, 'quality' => '720p', 'active' => false ),
            3 => array( 'code' => $server3_code, 'label' => $server3_lbl, 'quality' => 'HD', 'active' => false ),
            4 => array( 'code' => $server4_code, 'label' => $server4_lbl, 'quality' => '720p', 'active' => false ),
        );

        $active_embed_code = ! empty( $server1_code ) ? $server1_code : ( ! empty( $server2_code ) ? $server2_code : 'https://dramavideo.se/watch?v=69373' );
        $active_embed_html = desi_get_video_embed_html( $active_embed_code, get_the_title() );

        // Query Recent Episodes of the same show / category
        $recent_eps_args = array(
            'post_type'      => 'post',
            'posts_per_page' => 9,
            'post_status'    => 'publish',
        );
        if ( ! empty( $categories ) ) {
            $recent_eps_args['cat'] = $categories[0]->term_id;
        }
        $recent_query = new WP_Query( $recent_eps_args );
        ?>

        <div class="single-desi-stream-view">
            
            <!-- 1. Episode / Post Title Banner with Channel Badge (Exact match to screenshot) -->
            <div class="desi-episode-header-title-bar">
                <span class="channel-tag-badge"><?php echo esc_html( $channel_name ); ?></span>
                <h1 class="episode-post-main-title"><?php the_title(); ?></h1>
            </div>

            <!-- 2. Red WATCH EPISODE Heading Banner (Exact match to screenshot) -->
            <div class="desi-watch-episode-red-banner">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" stroke="none"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span><?php esc_html_e( 'WATCH EPISODE', 'desi-serials' ); ?></span>
            </div>

            <!-- 3. Video Player Iframe Screen -->
            <div class="video-frame-wrapper" id="desi-video-frame-wrapper">
                <?php echo $active_embed_html; ?>
            </div>

            <!-- 1. VIDEO SERVERS & Navigation Bar (Exact match to screenshot) -->
            <div class="desi-video-servers-control-bar">
                <div class="servers-left-group">
                    <div class="servers-title-badge">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e50914" stroke-width="2.5"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
                        <span><?php esc_html_e( 'VIDEO SERVERS:', 'desi-serials' ); ?></span>
                    </div>

                    <div class="server-pills-wrap">
                        <?php foreach ( $servers_list as $num => $srv ) : 
                            if ( empty( $srv['code'] ) && $num > 2 ) continue;
                            $srv_html = desi_get_video_embed_html( $srv['code'], get_the_title() );
                            $is_active = ( $num === 1 );
                            ?>
                            <button type="button" 
                                    class="desi-server-pill <?php echo $is_active ? 'active-red' : 'inactive-dark'; ?>"
                                    data-embed="<?php echo esc_attr( $srv_html ); ?>"
                                    data-src="<?php echo esc_attr( $srv['code'] ); ?>">
                                <?php if ( ! $is_active ) : ?>
                                    <span class="online-dot"></span>
                                <?php endif; ?>
                                <span class="pill-label"><?php echo esc_html( $srv['label'] ); ?></span>
                                <span class="pill-quality-tag"><?php echo esc_html( $srv['quality'] ); ?></span>
                            </button>
                        <?php endforeach; ?>
                    </div>
                </div>

                <div class="servers-right-nav">
                    <div class="nav-btn-prev">
                        <?php previous_post_link( '%link', '&lsaquo; ' . __( 'Prev', 'desi-serials' ) ); ?>
                    </div>
                    <div class="nav-btn-next">
                        <?php next_post_link( '%link', __( 'Next', 'desi-serials' ) . ' &rsaquo;' ); ?>
                    </div>
                </div>
            </div>

            <!-- 2. SUMMARY & RECENT EPISODES Container Box (Exact match to screenshot) -->
            <div class="desi-summary-main-card">
                
                <!-- Bright Red SUMMARY Header Banner -->
                <div class="desi-summary-red-banner">
                    <span><?php esc_html_e( 'SUMMARY', 'desi-serials' ); ?></span>
                </div>

                <!-- Show Overview (Poster on Left, Details on Right) -->
                <div class="desi-show-overview-row">
                    <div class="desi-show-poster-wrap">
                        <?php if ( has_post_thumbnail() ) : ?>
                            <?php the_post_thumbnail( 'medium', array( 'class' => 'desi-show-poster-img' ) ); ?>
                        <?php else : ?>
                            <img src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/placeholder-poster.jpg' ); ?>" alt="<?php the_title_attribute(); ?>" class="desi-show-poster-img" />
                        <?php endif; ?>
                    </div>

                    <div class="desi-show-details-wrap">
                        <h1 class="desi-show-main-title"><?php the_title(); ?></h1>
                        
                        <p class="desi-show-air-time"><?php echo esc_html( $air_date ); ?></p>

                        <div class="desi-show-synopsis-text">
                            <?php 
                            if ( ! empty( $written_update ) ) {
                                echo wp_kses_post( wpautop( wp_trim_words( $written_update, 55 ) ) );
                            } else {
                                the_excerpt();
                            }
                            ?>
                        </div>

                        <div class="desi-show-genre-tags">
                            <span class="genre-pill"><?php esc_html_e( 'Reality TV', 'desi-serials' ); ?></span>
                            <span class="genre-pill"><?php esc_html_e( 'Competition', 'desi-serials' ); ?></span>
                            <span class="genre-pill"><?php esc_html_e( 'Drama', 'desi-serials' ); ?></span>
                        </div>
                    </div>
                </div>

                <!-- 3. RECENT EPISODES 3-Column Grid -->
                <div class="desi-recent-episodes-section">
                    <div class="recent-episodes-heading">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" stroke-width="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        <span><?php esc_html_e( 'RECENT EPISODES', 'desi-serials' ); ?></span>
                    </div>

                    <div class="desi-recent-episodes-grid">
                        <?php 
                        if ( $recent_query->have_posts() ) :
                            $ep_idx = 0;
                            while ( $recent_query->have_posts() ) : $recent_query->the_post();
                                $curr_ep_num = get_post_meta( get_the_ID(), '_desi_episode_num', true ) ?: ( 23 + $ep_idx );
                                $is_current = ( get_the_ID() === $post_id );
                                ?>
                                <a href="<?php the_permalink(); ?>" class="desi-episode-grid-card <?php echo $is_current ? 'active-highlight' : ''; ?>">
                                    <div class="ep-thumb-box">
                                        <?php if ( has_post_thumbnail() ) : ?>
                                            <?php the_post_thumbnail( 'thumbnail', array( 'class' => 'ep-thumb-img' ) ); ?>
                                        <?php else : ?>
                                            <div class="ep-thumb-placeholder"></div>
                                        <?php endif; ?>
                                    </div>
                                    <div class="ep-info-box">
                                        <span class="ep-title-num"><?php echo esc_html( 'Ep ' . $curr_ep_num ); ?></span>
                                    </div>
                                </a>
                                <?php
                                $ep_idx++;
                            endwhile;
                            wp_reset_postdata();
                        endif;
                        ?>
                    </div>
                </div>

            </div>

        </div>

    <?php endwhile; ?>
</div>

<?php get_footer(); ?>
