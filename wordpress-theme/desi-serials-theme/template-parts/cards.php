<?php
/**
 * Template part for displaying an Episode Card
 *
 * @package DesiSerials
 * @version 1.0.0
 */

$post_id     = get_the_ID();
$air_date    = get_post_meta( $post_id, '_desi_air_date', true );
$episode_num = get_post_meta( $post_id, '_desi_episode_num', true );
$hindi_title = get_post_meta( $post_id, '_desi_hindi_title', true );
$duration    = get_post_meta( $post_id, '_desi_duration', true );
$is_hd       = get_post_meta( $post_id, '_desi_is_hd', true );

$categories = get_the_category( $post_id );
$channel_slug = ( ! empty( $categories ) ) ? $categories[0]->slug : 'star-plus';
$channel_name = ( ! empty( $categories ) ) ? $categories[0]->name : 'Star Plus';

$thumb_url = get_the_post_thumbnail_url( $post_id, 'episode-thumb' );
if ( ! $thumb_url ) {
    $thumb_url = 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop';
}
?>

<div class="episode-card" data-channel="<?php echo esc_attr( $channel_slug ); ?>">
    <div class="episode-thumb-wrap">
        <a href="<?php the_permalink(); ?>" class="thumb-link">
            <img src="<?php echo esc_url( $thumb_url ); ?>" alt="<?php echo esc_attr( get_the_title() ); ?>" loading="lazy" />
            <div class="thumb-hover-overlay">
                <span class="hover-play-icon">▶</span>
            </div>
        </a>
        <span class="badge-channel bg-<?php echo esc_attr( $channel_slug ); ?>"><?php echo esc_html( $channel_name ); ?></span>
        <span class="badge-hd"><?php echo ( $is_hd !== '0' ) ? 'HD 1080p' : 'HD 720p'; ?></span>
        <?php if ( $duration ) : ?>
            <span class="badge-duration"><?php echo esc_html( $duration ); ?></span>
        <?php else : ?>
            <span class="badge-duration">22:00</span>
        <?php endif; ?>
    </div>

    <div class="episode-content">
        <div class="episode-meta-row">
            <span class="ep-date">📅 <?php echo esc_html( $air_date ? $air_date : get_the_date( 'd M Y' ) ); ?></span>
            <?php if ( $episode_num ) : ?>
                <span class="ep-badge">EP <?php echo esc_html( $episode_num ); ?></span>
            <?php endif; ?>
        </div>

        <h3 class="episode-title">
            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
        </h3>

        <?php if ( $hindi_title ) : ?>
            <p class="episode-hindi"><?php echo esc_html( $hindi_title ); ?></p>
        <?php endif; ?>

        <div class="episode-action-wrap">
            <a href="<?php the_permalink(); ?>" class="btn-watch-episode-red">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span><?php esc_html_e( 'Watch Episode', 'desi-serials' ); ?></span>
            </a>
        </div>
    </div>
</div>
