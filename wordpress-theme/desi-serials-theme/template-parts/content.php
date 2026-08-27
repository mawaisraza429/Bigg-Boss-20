<?php
/**
 * Template part for displaying standard posts
 *
 * @package DesiSerials
 * @version 1.0.0
 */
?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'episode-card generic-post-card' ); ?>>
    <?php if ( has_post_thumbnail() ) : ?>
        <div class="episode-thumb-wrap">
            <a href="<?php the_permalink(); ?>">
                <?php the_post_thumbnail( 'episode-thumb' ); ?>
            </a>
        </div>
    <?php endif; ?>

    <div class="episode-content">
        <div class="episode-meta-row">
            <span class="ep-date"><?php echo get_the_date(); ?></span>
        </div>

        <h3 class="episode-title">
            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
        </h3>

        <div class="post-excerpt-text">
            <?php the_excerpt(); ?>
        </div>

        <div class="episode-action-wrap">
            <a href="<?php the_permalink(); ?>" class="btn-watch-episode-red">
                <span><?php esc_html_e( 'Read Article', 'desi-serials' ); ?> &rarr;</span>
            </a>
        </div>
    </div>
</article>
