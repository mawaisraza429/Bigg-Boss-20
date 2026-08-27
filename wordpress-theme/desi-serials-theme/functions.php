<?php
/**
 * Desi Serials Theme - Functions and Definitions
 * 
 * @package DesiSerials
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

define( 'DESI_SERIALS_VERSION', '1.0.0' );
define( 'DESI_SERIALS_DIR', get_template_directory() );
define( 'DESI_SERIALS_URI', get_template_directory_uri() );

/**
 * 1. Theme Setup & Supports
 */
function desi_serials_theme_setup() {
    // Internationalization / Translation Ready
    load_theme_textdomain( 'desi-serials', DESI_SERIALS_DIR . '/languages' );

    // Automatic Document Title Tag
    add_theme_support( 'title-tag' );

    // Featured Image / Post Thumbnails
    add_theme_support( 'post-thumbnails' );
    add_image_size( 'serial-poster', 400, 600, true );
    add_image_size( 'episode-thumb', 640, 360, true );
    add_image_size( 'hero-banner', 1600, 600, true );

    // HTML5 markup support
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
        'navigation-widgets',
    ) );

    // Custom Logo support
    add_theme_support( 'custom-logo', array(
        'height'      => 80,
        'width'       => 280,
        'flex-height' => true,
        'flex-width'  => true,
        'header-text' => array( 'site-title', 'site-description' ),
    ) );

    // Responsive Embeds (YouTube, Vimeo, DailyMotion)
    add_theme_support( 'responsive-embeds' );

    // Register Navigation Menus
    register_nav_menus( array(
        'primary-menu' => __( 'Primary Header Menu', 'desi-serials' ),
        'channel-menu' => __( 'Top Channel Bar Menu', 'desi-serials' ),
        'footer-menu'  => __( 'Footer Quick Links Menu', 'desi-serials' ),
    ) );
}
add_action( 'after_setup_theme', 'desi_serials_theme_setup' );

/**
 * 2. Episode Video Streaming & Details Meta Box for Standard WordPress Posts
 */
function desi_serials_add_meta_boxes() {
    add_meta_box(
        'desi_episode_video_servers',
        __( '🎥 Episode Streaming Servers & Video Details', 'desi-serials' ),
        'desi_serials_episode_meta_box_render',
        'post',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'desi_serials_add_meta_boxes' );

function desi_serials_episode_meta_box_render( $post ) {
    wp_nonce_field( 'desi_episode_meta_save', 'desi_episode_meta_nonce' );

    $server1_url     = get_post_meta( $post->ID, '_desi_server_1', true );
    $server1_label   = get_post_meta( $post->ID, '_desi_server_1_label', true ) ?: 'Server 1 (Colors HD Direct) 1080p';
    $server2_url     = get_post_meta( $post->ID, '_desi_server_2', true );
    $server2_label   = get_post_meta( $post->ID, '_desi_server_2_label', true ) ?: 'Server 2 (DesiStream Ultra) 720p';
    $server3_url     = get_post_meta( $post->ID, '_desi_server_3', true );
    $server3_label   = get_post_meta( $post->ID, '_desi_server_3_label', true ) ?: 'Server 3 (VK Mirror Fast) 1080p';
    $server4_url     = get_post_meta( $post->ID, '_desi_server_4', true );
    $server4_label   = get_post_meta( $post->ID, '_desi_server_4_label', true ) ?: 'Server 4 (DailyMotion / Cloud)';
    $air_date        = get_post_meta( $post->ID, '_desi_air_date', true );
    $episode_num     = get_post_meta( $post->ID, '_desi_episode_num', true );
    $hindi_title     = get_post_meta( $post->ID, '_desi_hindi_title', true );
    $duration        = get_post_meta( $post->ID, '_desi_duration', true );
    $is_hd           = get_post_meta( $post->ID, '_desi_is_hd', true );
    $written_update  = get_post_meta( $post->ID, '_desi_written_update', true );
    ?>
    <style>
        .desi-meta-box-wrap { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif; }
        .desi-meta-row { margin-bottom: 16px; }
        .desi-meta-row label { display: block; font-weight: 600; margin-bottom: 6px; font-size: 13px; color: #1e293b; }
        .desi-meta-row input[type="text"], .desi-meta-row select, .desi-meta-row textarea { width: 100%; max-width: 100%; padding: 8px 12px; border-radius: 6px; border: 1px solid #cbd5e1; font-size: 13px; box-sizing: border-box; }
        .desi-meta-row textarea { font-family: Consolas, Monaco, monospace; font-size: 12px; line-height: 1.4; resize: vertical; }
        .desi-meta-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 15px; }
        .desi-server-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-bottom: 14px; }
        .desi-server-title { font-weight: 700; color: #0f172a; font-size: 13px; margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between; }
        .desi-server-label-row { margin-top: 8px; }
        .desi-server-label-row input { background: #ffffff; color: #334155; }
        .desi-help { font-size: 12px; color: #64748b; margin-top: 4px; }
        .desi-badge-hd-label { display: inline-flex; align-items: center; gap: 8px; font-weight: 600; cursor: pointer; color: #0f172a; }
        .desi-iframe-status-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-left: 4px solid #16a34a; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; color: #166534; margin-bottom: 15px; line-height: 1.5; }
    </style>

    <div class="desi-meta-box-wrap">
        <div class="desi-meta-grid">
            <div class="desi-meta-row">
                <label for="desi_episode_num"><?php _e( 'Episode Number (e.g. Ep 1480 / Ep 23):', 'desi-serials' ); ?></label>
                <input type="text" id="desi_episode_num" name="desi_episode_num" value="<?php echo esc_attr( $episode_num ); ?>" placeholder="1480" />
                <div class="desi-help"><?php _e( 'Appears on the episode card and video badge.', 'desi-serials' ); ?></div>
            </div>

            <div class="desi-meta-row">
                <label for="desi_air_date"><?php _e( 'Air Date (e.g. 26th August 2026):', 'desi-serials' ); ?></label>
                <input type="text" id="desi_air_date" name="desi_air_date" value="<?php echo esc_attr( $air_date ); ?>" placeholder="Today / 26th August 2026" />
                <div class="desi-help"><?php _e( 'Defaults to post publish date if left empty.', 'desi-serials' ); ?></div>
            </div>

            <div class="desi-meta-row">
                <label for="desi_duration"><?php _e( 'Video Duration (e.g. 22:45 / 45 min):', 'desi-serials' ); ?></label>
                <input type="text" id="desi_duration" name="desi_duration" value="<?php echo esc_attr( $duration ); ?>" placeholder="22:45" />
            </div>

            <div class="desi-meta-row">
                <label for="desi_hindi_title"><?php _e( 'Hindi Title / Subtitle:', 'desi-serials' ); ?></label>
                <input type="text" id="desi_hindi_title" name="desi_hindi_title" value="<?php echo esc_attr( $hindi_title ); ?>" placeholder="अनुपमा फुल एपिसोड" />
            </div>
        </div>

        <div class="desi-meta-row" style="margin-top: 5px;">
            <label class="desi-badge-hd-label">
                <input type="checkbox" name="desi_is_hd" value="1" <?php checked( $is_hd !== '0', true ); ?> />
                <span><?php _e( 'Mark as 1080p Full HD (Displays High-Definition Badge)', 'desi-serials' ); ?></span>
            </label>
        </div>

        <hr style="margin: 20px 0; border: 0; border-top: 1px solid #e2e8f0;" />
        <h4 style="margin: 0 0 10px; color: #0f172a; font-size: 14px;"><?php _e( 'Video Player Servers & Episode Info', 'desi-serials' ); ?></h4>

        <div class="desi-iframe-status-box">
            <strong><?php _e( '✓ Full Iframe Embed & Direct URL Support Enabled:', 'desi-serials' ); ?></strong>
            <?php _e( 'You can safely paste raw &lt;iframe src="..."&gt;&lt;/iframe&gt; embed code, DailyMotion, YouTube, VK, MP4, or cloud video links. Iframes will NOT be removed or stripped when publishing or updating posts.', 'desi-serials' ); ?>
        </div>

        <!-- Server 1 -->
        <div class="desi-server-card">
            <div class="desi-server-title">
                <span><?php _e( 'Server 1 Embed/Iframe URL (Primary 1080p)', 'desi-serials' ); ?></span>
            </div>
            <textarea id="desi_server_1" name="desi_server_1" rows="3" placeholder="https://www.youtube.com/embed/... or <iframe src=...></iframe>"><?php echo esc_textarea( $server1_url ); ?></textarea>
            <div class="desi-server-label-row">
                <input type="text" id="desi_server_1_label" name="desi_server_1_label" value="<?php echo esc_attr( $server1_label ); ?>" placeholder="Server 1 (Colors HD Direct) 1080p" />
            </div>
        </div>

        <!-- Server 2 -->
        <div class="desi-server-card">
            <div class="desi-server-title">
                <span><?php _e( 'Server 2 Embed/Iframe URL (Backup 720p)', 'desi-serials' ); ?></span>
            </div>
            <textarea id="desi_server_2" name="desi_server_2" rows="3" placeholder="https://... or <iframe src=...></iframe>"><?php echo esc_textarea( $server2_url ); ?></textarea>
            <div class="desi-server-label-row">
                <input type="text" id="desi_server_2_label" name="desi_server_2_label" value="<?php echo esc_attr( $server2_label ); ?>" placeholder="Server 2 (DesiStream Ultra) 720p" />
            </div>
        </div>

        <!-- Server 3 -->
        <div class="desi-server-card">
            <div class="desi-server-title">
                <span><?php _e( 'Server 3 Embed/Iframe URL (Mirror 3)', 'desi-serials' ); ?></span>
            </div>
            <textarea id="desi_server_3" name="desi_server_3" rows="3" placeholder="https://... or <iframe src=...></iframe>"><?php echo esc_textarea( $server3_url ); ?></textarea>
            <div class="desi-server-label-row">
                <input type="text" id="desi_server_3_label" name="desi_server_3_label" value="<?php echo esc_attr( $server3_label ); ?>" placeholder="Server 3 (VK Mirror Fast) 1080p" />
            </div>
        </div>

        <!-- Server 4 -->
        <div class="desi-server-card">
            <div class="desi-server-title">
                <span><?php _e( 'Server 4 Embed/Iframe URL (Mirror 4)', 'desi-serials' ); ?></span>
            </div>
            <textarea id="desi_server_4" name="desi_server_4" rows="3" placeholder="https://... or <iframe src=...></iframe>"><?php echo esc_textarea( $server4_url ); ?></textarea>
            <div class="desi-server-label-row">
                <input type="text" id="desi_server_4_label" name="desi_server_4_label" value="<?php echo esc_attr( $server4_label ); ?>" placeholder="Server 4 (DailyMotion / Fast Cloud)" />
            </div>
        </div>

        <div class="desi-meta-row" style="margin-top: 16px;">
            <label for="desi_written_update"><?php _e( 'Detailed Written Episode Update / Summary Text (Optional):', 'desi-serials' ); ?></label>
            <textarea id="desi_written_update" name="desi_written_update" rows="5" placeholder="<?php esc_attr_e( 'Write summary or recap for this episode...', 'desi-serials' ); ?>"><?php echo esc_textarea( $written_update ); ?></textarea>
            <div class="desi-help"><?php _e( 'If filled, this will be displayed in the Written Update section under the video player. If left blank, standard post content is displayed.', 'desi-serials' ); ?></div>
        </div>
    </div>
    <?php
}

/**
 * Helper to safely sanitize video embed iframes and URLs without stripping HTML tags
 */
function desi_sanitize_video_embed_code( $raw ) {
    if ( empty( $raw ) ) return '';
    $raw = trim( stripslashes( $raw ) );

    // If it contains an iframe or video tag, sanitize preserving safe tags and attributes
    if ( stripos( $raw, '<iframe' ) !== false || stripos( $raw, '<video' ) !== false ) {
        $allowed = array(
            'iframe' => array(
                'src'             => true,
                'width'           => true,
                'height'          => true,
                'frameborder'     => true,
                'allow'           => true,
                'allowfullscreen' => true,
                'scrolling'       => true,
                'style'           => true,
                'class'           => true,
                'id'              => true,
                'title'           => true,
                'referrerpolicy'  => true,
                'loading'         => true,
                'sandbox'         => true,
            ),
            'video' => array(
                'src'         => true,
                'controls'    => true,
                'autoplay'    => true,
                'poster'      => true,
                'width'       => true,
                'height'      => true,
                'style'       => true,
                'class'       => true,
                'id'          => true,
                'playsinline' => true,
                'preload'     => true,
                'muted'       => true,
                'loop'        => true,
            ),
            'source' => array(
                'src'  => true,
                'type' => true,
            ),
        );
        return wp_kses( $raw, $allowed );
    }

    // Otherwise, sanitize plain URL/text safely
    return sanitize_text_field( $raw );
}

/**
 * 3. Save Meta Box Data for Standard Posts
 */
function desi_serials_save_meta_data( $post_id ) {
    if ( isset( $_POST['desi_episode_meta_nonce'] ) && wp_verify_nonce( $_POST['desi_episode_meta_nonce'], 'desi_episode_meta_save' ) ) {
        if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) return;
        if ( ! current_user_can( 'edit_post', $post_id ) ) return;

        // Text and standard fields
        $fields = array(
            '_desi_episode_num'    => 'sanitize_text_field',
            '_desi_air_date'       => 'sanitize_text_field',
            '_desi_hindi_title'    => 'sanitize_text_field',
            '_desi_duration'       => 'sanitize_text_field',
            '_desi_server_1_label' => 'sanitize_text_field',
            '_desi_server_2_label' => 'sanitize_text_field',
            '_desi_server_3_label' => 'sanitize_text_field',
            '_desi_server_4_label' => 'sanitize_text_field',
            '_desi_written_update' => 'wp_kses_post',
        );

        foreach ( $fields as $field => $sanitizer ) {
            $key = str_replace( '_', '', $field );
            if ( isset( $_POST[ $key ] ) ) {
                update_post_meta( $post_id, $field, call_user_func( $sanitizer, $_POST[ $key ] ) );
            }
        }

        // Dedicated Video Embed & Iframe fields (Preserves <iframe...> without removal)
        $server_keys = array(
            '_desi_server_1' => 'desi_server_1',
            '_desi_server_2' => 'desi_server_2',
            '_desi_server_3' => 'desi_server_3',
            '_desi_server_4' => 'desi_server_4',
        );

        foreach ( $server_keys as $meta_key => $post_key ) {
            if ( isset( $_POST[ $post_key ] ) ) {
                $sanitized_embed = desi_sanitize_video_embed_code( $_POST[ $post_key ] );
                update_post_meta( $post_id, $meta_key, $sanitized_embed );
            }
        }

        update_post_meta( $post_id, '_desi_is_hd', isset( $_POST['desi_is_hd'] ) ? '1' : '0' );
    }
}
add_action( 'save_post', 'desi_serials_save_meta_data' );

/**
 * 6. Enqueue Scripts & Styles (Pure CSS + Vanilla JS)
 */
function desi_serials_enqueue_assets() {
    // Core stylesheet
    wp_enqueue_style( 'desi-serials-style', get_stylesheet_uri(), array(), DESI_SERIALS_VERSION );

    // Custom dark-mode streaming CSS
    wp_enqueue_style( 'desi-serials-custom-css', DESI_SERIALS_URI . '/assets/css/custom.css', array(), DESI_SERIALS_VERSION );

    // Vanilla JavaScript (Zero external framework)
    wp_enqueue_script( 'desi-serials-main-js', DESI_SERIALS_URI . '/assets/js/main.js', array(), DESI_SERIALS_VERSION, true );

    // Pass AJAX and dynamic data to JS
    wp_localize_script( 'desi-serials-main-js', 'desiSerialsData', array(
        'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        'nonce'   => wp_create_nonce( 'desi_serials_nonce' ),
        'siteUrl' => home_url( '/' ),
        'strings' => array(
            'searchPlaceholder' => __( 'Search Indian Serials, Channels, Episodes...', 'desi-serials' ),
            'noResults'         => __( 'No shows or episodes found matching your search.', 'desi-serials' ),
            'copied'            => __( 'Episode link copied to clipboard!', 'desi-serials' ),
        )
    ) );

    // Comments reply script
    if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
        wp_enqueue_script( 'comment-reply' );
    }
}
add_action( 'wp_enqueue_scripts', 'desi_serials_enqueue_assets' );

/**
 * 7. Register Widget Sidebars
 */
function desi_serials_widgets_init() {
    register_sidebar( array(
        'name'          => __( 'Main Streaming Sidebar', 'desi-serials' ),
        'id'            => 'sidebar-main',
        'description'   => __( 'Appears on single episode, serial, and archive pages.', 'desi-serials' ),
        'before_widget' => '<div id="%1$s" class="desi-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="desi-widget-title">',
        'after_title'   => '</h3>',
    ) );

    register_sidebar( array(
        'name'          => __( 'Footer Column 1', 'desi-serials' ),
        'id'            => 'footer-1',
        'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="footer-widget-title">',
        'after_title'   => '</h4>',
    ) );
}
add_action( 'widgets_init', 'desi_serials_widgets_init' );

/**
 * 8. SEO Meta Tags & Schema.org JSON-LD Output
 */
function desi_serials_seo_and_schema_tags() {
    global $post;

    if ( is_singular( 'post' ) ) {
        $air_date       = get_post_meta( $post->ID, '_desi_air_date', true );
        $episode_num    = get_post_meta( $post->ID, '_desi_episode_num', true );
        $server1        = get_post_meta( $post->ID, '_desi_server_1', true );
        $categories     = get_the_category( $post->ID );
        $show_title     = ( ! empty( $categories ) ) ? $categories[0]->name : get_the_title( $post->ID );
        $thumb_url      = get_the_post_thumbnail_url( $post->ID, 'full' );

        // OpenGraph & Twitter tags
        echo '<meta property="og:type" content="video.other" />' . "\n";
        echo '<meta property="og:title" content="' . esc_attr( get_the_title() ) . ' - Desi Serials" />' . "\n";
        echo '<meta property="og:description" content="' . esc_attr( wp_trim_words( get_the_excerpt(), 25 ) ) . '" />' . "\n";
        echo '<meta property="og:url" content="' . esc_url( get_permalink() ) . '" />' . "\n";
        if ( $thumb_url ) {
            echo '<meta property="og:image" content="' . esc_url( $thumb_url ) . '" />' . "\n";
            echo '<meta name="twitter:image" content="' . esc_url( $thumb_url ) . '" />' . "\n";
        }
        echo '<meta name="twitter:card" content="summary_large_image" />' . "\n";

        // JSON-LD Schema for TVEpisode & VideoObject
        $schema = array(
            '@context'         => 'https://schema.org',
            '@type'            => 'TVEpisode',
            'name'             => get_the_title(),
            'episodeNumber'    => $episode_num ? $episode_num : '1',
            'description'      => wp_strip_all_tags( get_the_excerpt() ),
            'datePublished'    => get_the_date( 'c' ),
            'partOfSeries'     => array(
                '@type' => 'TVSeries',
                'name'  => $show_title,
            ),
            'video'            => array(
                '@type'        => 'VideoObject',
                'name'         => get_the_title(),
                'description'  => wp_strip_all_tags( get_the_excerpt() ),
                'thumbnailUrl' => $thumb_url ? $thumb_url : '',
                'uploadDate'   => get_the_date( 'c' ),
                'embedUrl'     => $server1 ? $server1 : get_permalink(),
            ),
        );

        echo '<script type="application/ld+json">' . json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ) . '</script>' . "\n";
    } elseif ( is_front_page() || is_home() ) {
        $site_schema = array(
            '@context' => 'https://schema.org',
            '@type'    => 'WebSite',
            'name'     => get_bloginfo( 'name' ),
            'url'      => home_url( '/' ),
            'potentialAction' => array(
                '@type'       => 'SearchAction',
                'target'      => home_url( '/?s={search_term_string}' ),
                'query-input' => 'required name=search_term_string',
            ),
        );
        echo '<script type="application/ld+json">' . json_encode( $site_schema, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ) . '</script>' . "\n";
    }
}
add_action( 'wp_head', 'desi_serials_seo_and_schema_tags' );

/**
 * 9. AJAX Live Search Handler
 */
function desi_serials_ajax_search() {
    check_ajax_referer( 'desi_serials_nonce', 'nonce' );

    $term = sanitize_text_field( $_POST['query'] ?? '' );
    if ( empty( $term ) ) {
        wp_send_json_error();
    }

    $query = new WP_Query( array(
        'post_type'      => 'post',
        's'              => $term,
        'posts_per_page' => 8,
        'post_status'    => 'publish',
    ) );

    $results = array();
    if ( $query->have_posts() ) {
        while ( $query->have_posts() ) {
            $query->the_post();
            $thumb = get_the_post_thumbnail_url( get_the_ID(), 'medium' );
            $categories = get_the_category( get_the_ID() );
            $cat_name = ( ! empty( $categories ) ) ? $categories[0]->name : 'Indian Serial';

            $results[] = array(
                'id'       => get_the_ID(),
                'title'    => get_the_title(),
                'type'     => 'Episode',
                'link'     => get_permalink(),
                'thumb'    => $thumb ? $thumb : '',
                'channel'  => $cat_name,
                'date'     => get_the_date( 'M d, Y' ),
            );
        }
        wp_reset_postdata();
    }

    wp_send_json_success( $results );
}
add_action( 'wp_ajax_desi_serials_search', 'desi_serials_ajax_search' );
add_action( 'wp_ajax_nopriv_desi_serials_search', 'desi_serials_ajax_search' );

/**
 * 10. Helper Functions for Theme Output & Embed Processing
 */
function desi_get_video_embed_html( $server_code_or_url, $post_title = '' ) {
    $raw = trim( (string) $server_code_or_url );

    if ( empty( $raw ) ) {
        // Fallback default placeholder player
        $title = $post_title ? esc_attr( $post_title ) : 'Episode Video Player';
        return '<div class="video-placeholder-wrap" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg, #0f172a, #020617);color:#94a3b8;padding:20px;text-align:center;">' .
               '<div style="width:64px;height:64px;border-radius:50%;background:#dc2626;color:#fff;display:flex;align-items:center;justify-content:center;margin-bottom:12px;box-shadow:0 0 25px rgba(220,38,38,0.5);"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg></div>' .
               '<p style="font-weight:700;color:#fff;margin:0 0 4px;font-size:16px;">' . esc_html( $title ) . '</p>' .
               '<span style="font-size:12px;color:#cbd5e1;">' . esc_html__( 'Please configure an Iframe Embed or Video Source in the post editor.', 'desi-serials' ) . '</span>' .
               '</div>';
    }

    // 1. If it's already an <iframe> tag, return sanitized iframe with full 100% dimensions
    if ( stripos( $raw, '<iframe' ) !== false ) {
        $allowed = array(
            'iframe' => array(
                'src'             => true,
                'width'           => true,
                'height'          => true,
                'frameborder'     => true,
                'allow'           => true,
                'allowfullscreen' => true,
                'scrolling'       => true,
                'style'           => true,
                'class'           => true,
                'id'              => true,
                'title'           => true,
                'referrerpolicy'  => true,
                'loading'         => true,
                'sandbox'         => true,
            ),
        );
        $clean_iframe = wp_kses( $raw, $allowed );
        
        // Ensure iframe has responsive styling if inline style missing
        if ( stripos( $clean_iframe, 'style=' ) === false ) {
            $clean_iframe = str_replace( '<iframe', '<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;" allowfullscreen', $clean_iframe );
        }
        return $clean_iframe;
    }

    // 2. If it's a HTML5 <video> tag
    if ( stripos( $raw, '<video' ) !== false ) {
        $allowed = array(
            'video'  => array( 'src' => true, 'controls' => true, 'autoplay' => true, 'poster' => true, 'style' => true, 'class' => true, 'playsinline' => true, 'preload' => true ),
            'source' => array( 'src' => true, 'type' => true ),
        );
        return wp_kses( $raw, $allowed );
    }

    // 3. If it's a direct URL (YouTube, Vimeo, DailyMotion, MP4, or cloud embed)
    $url = trim( $raw );

    // YouTube: convert watch?v= or youtu.be to embed
    if ( preg_match( '/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i', $url, $matches ) ) {
        $yt_id = $matches[1];
        $embed_src = 'https://www.youtube-nocookie.com/embed/' . $yt_id . '?autoplay=1&rel=0';
        return '<iframe src="' . esc_url( $embed_src ) . '" title="' . esc_attr( $post_title ) . '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"></iframe>';
    }

    // DailyMotion: convert dailymotion.com/video/ or dai.ly to embed
    if ( preg_match( '/(?:dailymotion\.com\/(?:video|hub)\/|dai\.ly\/)([a-zA-Z0-9]+)/i', $url, $dm_matches ) ) {
        $dm_id = $dm_matches[1];
        $embed_src = 'https://www.dailymotion.com/embed/video/' . $dm_id . '?autoplay=1';
        return '<iframe src="' . esc_url( $embed_src ) . '" title="' . esc_attr( $post_title ) . '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"></iframe>';
    }

    // Vimeo: convert vimeo.com/ID to embed
    if ( preg_match( '/vimeo\.com\/([0-9]+)/i', $url, $vm_matches ) ) {
        $vm_id = $vm_matches[1];
        $embed_src = 'https://player.vimeo.com/video/' . $vm_id . '?autoplay=1';
        return '<iframe src="' . esc_url( $embed_src ) . '" title="' . esc_attr( $post_title ) . '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"></iframe>';
    }

    // Direct MP4 / WebM / M3U8 video link
    if ( preg_match( '/\.(mp4|webm|ogv|m3u8)($|\?)/i', $url ) ) {
        return '<video controls autoplay playsinline style="position:absolute;top:0;left:0;width:100%;height:100%;background:#000;"><source src="' . esc_url( $url ) . '" type="video/mp4">' . esc_html__( 'Your browser does not support HTML5 video.', 'desi-serials' ) . '</video>';
    }

    // Generic embed link
    return '<iframe src="' . esc_url( $url ) . '" title="' . esc_attr( $post_title ) . '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;"></iframe>';
}

function desi_get_channel_badge( $post_id = 0 ) {
    if ( ! $post_id ) $post_id = get_the_ID();
    $categories = get_the_category( $post_id );
    if ( ! empty( $categories ) ) {
        $cat = $categories[0];
        $slug = $cat->slug;
        $name = $cat->name;
        
        $color_classes = array(
            'star-plus'   => 'bg-red-600 text-white',
            'colors-tv'   => 'bg-purple-600 text-white',
            'zee-tv'      => 'bg-blue-600 text-white',
            'sony-tv'     => 'bg-indigo-600 text-white',
            'sab-tv'      => 'bg-amber-600 text-white',
            'star-bharat' => 'bg-teal-600 text-white',
            'and-tv'      => 'bg-pink-600 text-white',
        );

        $badge_class = isset( $color_classes[ $slug ] ) ? $color_classes[ $slug ] : 'bg-red-600 text-white';
        return '<span class="desi-channel-tag ' . esc_attr( $badge_class ) . '">' . esc_html( $name ) . '</span>';
    }
    return '<span class="desi-channel-tag bg-red-600 text-white">HD SERIAL</span>';
}

/**
 * 11. Include WordPress Customizer & Elementor Hero Modules
 */
require_once DESI_SERIALS_DIR . '/inc/customizer.php';
require_once DESI_SERIALS_DIR . '/inc/elementor-widget.php';
