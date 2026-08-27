<?php
/**
 * Desi Serials Theme - Elementor Widget & Reusable Shortcode for Hero Section
 * Fully compatible with Elementor Page Builder and standard WordPress Shortcodes.
 *
 * @package DesiSerials
 * @version 1.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * 1. Shortcode Handler: [desi_hero_banner]
 * Usage: [desi_hero_banner serial="bigg-boss-20" bg_image="https://..." badge="TOP RATED INDIAN TV SHOW" quality="1080p Full HD"]
 */
function desi_serials_hero_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'category'          => '',   // Category ID or slug
        'bg_image'          => '',   // Custom background image URL
        'badge'             => 'TOP RATED INDIAN TV SHOW',
        'quality'           => '1080p Full HD',
        'button_text'       => 'Watch Episode',
        'show_preview_card' => 'yes',
    ), $atts, 'desi_hero_banner' );

    // Query latest post (episode)
    $query_args = array(
        'post_type'      => 'post',
        'posts_per_page' => 1,
        'post_status'    => 'publish',
        'orderby'        => 'date',
        'order'          => 'DESC',
    );

    if ( ! empty( $atts['category'] ) ) {
        if ( is_numeric( $atts['category'] ) ) {
            $query_args['cat'] = absint( $atts['category'] );
        } else {
            $query_args['category_name'] = sanitize_text_field( $atts['category'] );
        }
    }

    $q = new WP_Query( $query_args );

    $feat_title = 'Bigg Boss 20 Live 10th August 2026 Video Episode 23';
    $feat_link  = home_url( '/' );
    $feat_image = $atts['bg_image'] ? $atts['bg_image'] : 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1600&auto=format&fit=crop';
    $feat_duration = '45:30';
    $feat_serial_name = 'Bigg Boss Season 20';
    $feat_thumb = $feat_image;

    if ( $q->have_posts() ) {
        while ( $q->have_posts() ) {
            $q->the_post();
            $feat_title = get_the_title();
            $feat_link  = get_permalink();
            $duration_meta = get_post_meta( get_the_ID(), '_desi_duration', true );
            if ( $duration_meta ) $feat_duration = $duration_meta;

            $categories = get_the_category( get_the_ID() );
            if ( ! empty( $categories ) ) {
                $feat_serial_name = $categories[0]->name;
            }

            $thumb = get_the_post_thumbnail_url( get_the_ID(), 'full' );
            if ( $thumb ) {
                $feat_thumb = $thumb;
                if ( empty( $atts['bg_image'] ) ) {
                    $feat_image = $thumb;
                }
            }
        }
        wp_reset_postdata();
    }

    ob_start();
    ?>
    <section class="desi-hero-banner-section desi-hero-elementor-wrap">
        <div class="desi-hero-backdrop" style="background-image: url('<?php echo esc_url( $feat_image ); ?>');"></div>
        <div class="desi-hero-gradient-overlay"></div>

        <div class="container desi-hero-container">
            <div class="desi-hero-grid-layout">
                <!-- Left Details Column -->
                <div class="desi-hero-left">
                    <div class="hero-flame-pill-badge">
                        <svg class="flame-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></svg>
                        <span><?php echo esc_html( $atts['badge'] ); ?></span>
                    </div>

                    <h1 class="desi-hero-title"><?php echo esc_html( $feat_title ); ?></h1>
                    <div class="desi-hero-quality"><?php echo esc_html( $atts['quality'] ); ?></div>

                    <div class="hero-actions-row">
                        <a href="<?php echo esc_url( $feat_link ); ?>" class="btn-watch-episode-red btn-hero-pill">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            <span><?php echo esc_html( $atts['button_text'] ); ?></span>
                        </a>
                    </div>
                </div>

                <!-- Right Video Preview Card -->
                <?php if ( $atts['show_preview_card'] === 'yes' ) : ?>
                <div class="desi-hero-right">
                    <a href="<?php echo esc_url( $feat_link ); ?>" class="hero-preview-card-box">
                        <img src="<?php echo esc_url( $feat_thumb ); ?>" alt="<?php echo esc_attr( $feat_title ); ?>" class="hero-preview-img" />
                        <div class="hero-preview-overlay">
                            <div class="hero-preview-play-btn">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            </div>
                            <div class="hero-preview-title-tag"><?php echo esc_html( $feat_serial_name ); ?></div>
                            <span class="hero-preview-duration"><?php echo esc_html( $feat_duration ); ?></span>
                        </div>
                    </a>
                </div>
                <?php endif; ?>
            </div>
        </div>
    </section>
    <?php
    return ob_get_clean();
}
add_shortcode( 'desi_hero_banner', 'desi_serials_hero_shortcode' );

/**
 * 2. Elementor Native Widget Integration
 */
function desi_serials_register_elementor_widget( $widgets_manager ) {
    if ( ! class_exists( '\Elementor\Widget_Base' ) ) {
        return;
    }

    class Desi_Serials_Hero_Elementor_Widget extends \Elementor\Widget_Base {

        public function get_name() {
            return 'desi_serials_hero_banner';
        }

        public function get_title() {
            return __( 'Desi Serials Hero Spotlight', 'desi-serials' );
        }

        public function get_icon() {
            return 'eicon-banner';
        }

        public function get_categories() {
            return array( 'general', 'desi-serials' );
        }

        protected function register_controls() {

            // Section: Content Controls
            $this->start_controls_section(
                'section_content',
                array(
                    'label' => __( 'Hero Banner Configuration', 'desi-serials' ),
                )
            );

            // Fetch Categories for Dropdown
            $cat_options = array( '0' => __( '-- Auto-Detect Latest Episode --', 'desi-serials' ) );
            $categories = get_categories( array( 'hide_empty' => false, 'orderby' => 'name', 'order' => 'ASC' ) );
            if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
                foreach ( $categories as $cat ) {
                    $cat_options[ $cat->term_id ] = $cat->name;
                }
            }

            $this->add_control(
                'trending_serial_id',
                array(
                    'label'       => __( 'Select Show Category', 'desi-serials' ),
                    'type'        => \Elementor\Controls_Manager::SELECT,
                    'options'     => $cat_options,
                    'default'     => '0',
                    'description' => __( 'When you publish a new post/episode in this category, it will automatically update in this hero section.', 'desi-serials' ),
                )
            );

            // Channel/Category Slug Filter
            $channel_options = array( '' => __( '-- All Categories --', 'desi-serials' ) );
            if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
                foreach ( $categories as $cat ) {
                    $channel_options[ $cat->slug ] = $cat->name;
                }
            }

            $this->add_control(
                'channel_slug',
                array(
                    'label'   => __( 'Category Slug', 'desi-serials' ),
                    'type'    => \Elementor\Controls_Manager::SELECT,
                    'options' => $channel_options,
                    'default' => '',
                )
            );

            $this->add_control(
                'custom_bg_image',
                array(
                    'label'       => __( 'Custom Hero Background Image', 'desi-serials' ),
                    'type'        => \Elementor\Controls_Manager::MEDIA,
                    'description' => __( 'Upload your custom background image according to your guidelines. Leave blank to auto-use episode thumbnail.', 'desi-serials' ),
                )
            );

            $this->add_control(
                'badge_text',
                array(
                    'label'   => __( 'Top Flame Pill Badge', 'desi-serials' ),
                    'type'    => \Elementor\Controls_Manager::TEXT,
                    'default' => __( 'TOP RATED INDIAN TV SHOW', 'desi-serials' ),
                )
            );

            $this->add_control(
                'quality_text',
                array(
                    'label'   => __( 'Quality Subtitle', 'desi-serials' ),
                    'type'    => \Elementor\Controls_Manager::TEXT,
                    'default' => __( '1080p Full HD', 'desi-serials' ),
                )
            );

            $this->add_control(
                'button_text',
                array(
                    'label'   => __( 'Watch Button Text', 'desi-serials' ),
                    'type'    => \Elementor\Controls_Manager::TEXT,
                    'default' => __( 'Watch Episode', 'desi-serials' ),
                )
            );

            $this->add_control(
                'show_preview_card',
                array(
                    'label'        => __( 'Show Right Floating Video Card', 'desi-serials' ),
                    'type'         => \Elementor\Controls_Manager::SWITCHER,
                    'label_on'     => __( 'Show', 'desi-serials' ),
                    'label_off'    => __( 'Hide', 'desi-serials' ),
                    'return_value' => 'yes',
                    'default'      => 'yes',
                )
            );

            $this->end_controls_section();
        }

        protected function render() {
            $settings = $this->get_settings_for_display();
            $bg_url = ! empty( $settings['custom_bg_image']['url'] ) ? $settings['custom_bg_image']['url'] : '';

            echo desi_serials_hero_shortcode( array(
                'category'          => ! empty( $settings['trending_serial_id'] ) ? $settings['trending_serial_id'] : $settings['channel_slug'],
                'bg_image'          => $bg_url,
                'badge'             => $settings['badge_text'],
                'quality'           => $settings['quality_text'],
                'button_text'       => $settings['button_text'],
                'show_preview_card' => $settings['show_preview_card'],
            ) );
        }
    }

    $widgets_manager->register( new Desi_Serials_Hero_Elementor_Widget() );
}
add_action( 'elementor/widgets/register', 'desi_serials_register_elementor_widget' );
