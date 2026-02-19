<?php
/**
 * Template Part: Column Author
 *
 * Author information block displayed on single article pages.
 * Retrieves author data via get_the_author_meta() and renders
 * an avatar, name, job title, bio, and optional social links.
 *
 * @package SYG_SaaS
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Get author ID from the current post.
$author_id = get_the_author_meta( 'ID' );

if ( empty( $author_id ) ) {
	return;
}

/*
 * Author data.
 */
$author_name    = get_the_author_meta( 'display_name', $author_id );
$author_bio     = get_the_author_meta( 'description', $author_id );
$author_url     = get_author_posts_url( $author_id );

/*
 * Job title / position.
 * Check the custom "job_title" author meta first, then fall back to
 * the Japanese label custom field, then default to a generic title.
 */
$job_title = get_the_author_meta( 'job_title', $author_id );
if ( empty( $job_title ) ) {
	$job_title = get_the_author_meta( '肩書き', $author_id );
}
if ( empty( $job_title ) ) {
	$job_title = 'ライター';
}

/*
 * Social links.
 * Only render if the author has filled in these meta fields.
 */
$twitter_url  = get_the_author_meta( 'twitter', $author_id );
$linkedin_url = get_the_author_meta( 'linkedin', $author_id );

/*
 * Avatar.
 * 80px with lazy loading. Falls back to Gravatar default if not set.
 */
$avatar = get_avatar(
	$author_id,
	80,
	'',
	sprintf(
		/* translators: %s: Author display name. */
		esc_attr__( '%sのプロフィール画像', 'syg-saas' ),
		$author_name
	),
	array(
		'class'   => 'column-author__avatar-img',
		'loading' => 'lazy',
	)
);
?>

<aside class="column-author" aria-label="著者情報">
	<div class="column-author__inner">

		<?php // Avatar. ?>
		<div class="column-author__avatar">
			<?php if ( ! empty( $author_url ) ) : ?>
				<a href="<?php echo esc_url( $author_url ); ?>" class="column-author__avatar-link">
					<?php echo $avatar; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_avatar() is safe. ?>
				</a>
			<?php else : ?>
				<?php echo $avatar; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
			<?php endif; ?>
		</div>

		<?php // Author Details. ?>
		<div class="column-author__details">

			<?php // Name and Job Title. ?>
			<div class="column-author__meta">
				<span class="column-author__label">この記事を書いた人</span>
				<h3 class="column-author__name">
					<?php if ( ! empty( $author_url ) ) : ?>
						<a href="<?php echo esc_url( $author_url ); ?>" class="column-author__name-link">
							<?php echo esc_html( $author_name ); ?>
						</a>
					<?php else : ?>
						<?php echo esc_html( $author_name ); ?>
					<?php endif; ?>
				</h3>
				<span class="column-author__job-title"><?php echo esc_html( $job_title ); ?></span>
			</div>

			<?php // Bio. ?>
			<?php if ( ! empty( $author_bio ) ) : ?>
				<p class="column-author__bio"><?php echo esc_html( $author_bio ); ?></p>
			<?php endif; ?>

			<?php // Social Links. ?>
			<?php if ( ! empty( $twitter_url ) || ! empty( $linkedin_url ) ) : ?>
				<div class="column-author__social">

					<?php if ( ! empty( $twitter_url ) ) : ?>
						<a
							href="<?php echo esc_url( $twitter_url ); ?>"
							class="column-author__social-link column-author__social-link--twitter"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="<?php echo esc_attr( $author_name ); ?>のX (Twitter)"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
								viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
							</svg>
						</a>
					<?php endif; ?>

					<?php if ( ! empty( $linkedin_url ) ) : ?>
						<a
							href="<?php echo esc_url( $linkedin_url ); ?>"
							class="column-author__social-link column-author__social-link--linkedin"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="<?php echo esc_attr( $author_name ); ?>のLinkedIn"
						>
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
								viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
							</svg>
						</a>
					<?php endif; ?>

				</div>
			<?php endif; ?>

		</div>

	</div>
</aside>
