<?php
/**
 * Comments Template
 *
 * @package DesiSerials
 * @version 1.0.0
 */

if ( post_password_required() ) {
    return;
}
?>

<div id="comments" class="comments-area">
    <?php if ( have_comments() ) : ?>
        <h3 class="comments-title">
            <?php
            $comment_count = get_comments_number();
            printf(
                esc_html( _nx( '%1$s Fan Comment', '%1$s Fan Comments & Reactions', $comment_count, 'comments title', 'desi-serials' ) ),
                number_format_i18n( $comment_count )
            );
            ?>
        </h3>

        <ol class="comment-list">
            <?php
            wp_list_comments( array(
                'style'       => 'ol',
                'short_ping'  => true,
                'avatar_size' => 48,
            ) );
            ?>
        </ol>

        <?php the_comments_pagination( array(
            'prev_text' => '&larr; ' . __( 'Older Comments', 'desi-serials' ),
            'next_text' => __( 'Newer Comments', 'desi-serials' ) . ' &rarr;',
        ) ); ?>

    <?php endif; ?>

    <?php
    if ( ! comments_open() && get_comments_number() && post_type_supports( get_post_type(), 'comments' ) ) :
        ?>
        <p class="no-comments"><?php esc_html_e( 'Comments are closed for this episode.', 'desi-serials' ); ?></p>
    <?php endif; ?>

    <?php
    comment_form( array(
        'title_reply'          => __( 'Leave an Episode Reaction / Comment', 'desi-serials' ),
        'title_reply_to'       => __( 'Reply to %s', 'desi-serials' ),
        'class_form'           => 'desi-comment-form',
        'class_submit'         => 'btn-watch-episode-red submit-comment-btn',
        'comment_notes_before' => '<p class="comment-notes">' . __( 'Share your thoughts on today\'s twists and story!', 'desi-serials' ) . '</p>',
    ) );
    ?>
</div>
