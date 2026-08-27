<?php
/**
 * Desi Serials Theme - WordPress Customizer Options for Hero Section
 * Allows site admins to easily change the hero background image, category badge,
 * and configure auto-fetching for specific trending dramas or categories.
 *
 * @package DesiSerials
 * @version 1.1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function desi_serials_customize_register( $wp_customize ) {

    // 1. Add "Hero Banner Settings" Section
    $wp_customize->add_section( 'desi_hero_section', array(
        'title'       => __( '🔥 Hero Section & Trending Drama', 'desi-serials' ),
        'description' => __( 'Configure the homepage Hero Banner background image, top category badge, and choose which specific Trending Drama or Category to automatically feature.', 'desi-serials' ),
        'priority'    => 30,
    ) );

    // 2. Setting: Hero Source Mode
    $wp_customize->add_setting( 'desi_hero_mode', array(
        'default'           => 'trending_serial',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_mode', array(
        'label'       => __( 'Hero Content Source', 'desi-serials' ),
        'description' => __( 'Choose how the Hero Section should fetch episodes.', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'select',
        'choices'     => array(
            'trending_serial'  => __( 'Auto-Fetch Latest Episode of Specific Trending Drama', 'desi-serials' ),
            'specific_channel' => __( 'Auto-Fetch Latest Episode of Selected TV Channel', 'desi-serials' ),
            'latest_episode'   => __( 'Auto-Fetch Latest Published Episode (All Shows)', 'desi-serials' ),
            'manual_custom'    => __( 'Manual Static Hero Banner', 'desi-serials' ),
        ),
    ) );

    // 3. Setting: Select Specific Trending Drama or Category (Auto-queries newest episode of this category)
    // Gather all Categories for dropdown
    $cat_choices = array( '0' => __( '-- Auto-Detect (Latest Post) --', 'desi-serials' ) );
    $categories = get_categories( array(
        'hide_empty' => false,
        'orderby'    => 'name',
        'order'      => 'ASC',
    ) );
    if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
        foreach ( $categories as $cat ) {
            $cat_choices[ $cat->term_id ] = $cat->name;
        }
    }

    $wp_customize->add_setting( 'desi_hero_trending_serial_id', array(
        'default'           => '0',
        'sanitize_callback' => 'absint',
    ) );

    $wp_customize->add_control( 'desi_hero_trending_serial_id', array(
        'label'       => __( 'Featured Drama Category', 'desi-serials' ),
        'description' => __( 'Select any show category (e.g. Bigg Boss 20, Anupamaa, Colors TV). Whenever you publish a new post/episode in this category, it will AUTOMATICALLY appear as the main hero banner!', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'select',
        'choices'     => $cat_choices,
    ) );

    // 4. Setting: Filter by Category Slug
    $channel_choices = array( '' => __( '-- All Categories / Auto --', 'desi-serials' ) );
    if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
        foreach ( $categories as $cat ) {
            $channel_choices[ $cat->slug ] = $cat->name;
        }
    }

    $wp_customize->add_setting( 'desi_hero_channel_slug', array(
        'default'           => '',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_channel_slug', array(
        'label'       => __( 'Filter by Category Slug', 'desi-serials' ),
        'description' => __( 'Optionally filter episodes by channel category (e.g. Colors TV, Star Plus, Zee TV).', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'select',
        'choices'     => $channel_choices,
    ) );

    // 5. Setting: Custom Hero Background Image Upload
    $wp_customize->add_setting( 'desi_hero_custom_bg_image', array(
        'default'           => '',
        'sanitize_callback' => 'esc_url_raw',
    ) );

    $wp_customize->add_control( new WP_Customize_Image_Control( $wp_customize, 'desi_hero_custom_bg_image', array(
        'label'       => __( 'Hero Section Background Image', 'desi-serials' ),
        'description' => __( 'Upload your custom background image according to your guidelines. If left blank, it automatically uses the featured image of the latest trending episode.', 'desi-serials' ),
        'section'     => 'desi_hero_section',
    ) ) );

    // 6. Setting: Top Badge Text
    $wp_customize->add_setting( 'desi_hero_badge_text', array(
        'default'           => 'TOP RATED INDIAN TV SHOW',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_badge_text', array(
        'label'       => __( 'Top Flame Badge Text', 'desi-serials' ),
        'description' => __( 'Text displayed inside the red flame pill (e.g. "TOP RATED INDIAN TV SHOW", "TRENDING DRAMA", "TODAYS LIVE EPISODE").', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'text',
    ) );

    // 7. Setting: Quality / Subtitle Tag
    $wp_customize->add_setting( 'desi_hero_quality_text', array(
        'default'           => '1080p Full HD',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_quality_text', array(
        'label'       => __( 'Quality / Subtitle Tag', 'desi-serials' ),
        'description' => __( 'Subtitle label under title (e.g. "1080p Full HD", "Live Uncensored").', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'text',
    ) );

    // 8. Setting: Watch Button Text
    $wp_customize->add_setting( 'desi_hero_button_text', array(
        'default'           => 'Watch Episode',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_button_text', array(
        'label'       => __( 'Watch Button Text', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'text',
    ) );

    // 9. Setting: Show Right Floating Video Preview Card
    $wp_customize->add_setting( 'desi_hero_show_preview_card', array(
        'default'           => '1',
        'sanitize_callback' => 'sanitize_text_field',
    ) );

    $wp_customize->add_control( 'desi_hero_show_preview_card', array(
        'label'       => __( 'Display Floating Preview Video Card', 'desi-serials' ),
        'description' => __( 'Shows the right-side glass preview thumbnail with red play button and duration timestamp.', 'desi-serials' ),
        'section'     => 'desi_hero_section',
        'type'        => 'checkbox',
    ) );
}
add_action( 'customize_register', 'desi_serials_customize_register' );
