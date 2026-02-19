<?php
/**
 * Template Part: Column Card
 *
 * Article card component for archive/taxonomy listings.
 * Expects global $post to be set (used inside a WordPress loop).
 *
 * @package SYG_SaaS
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Ensure we have a valid post object.
$post_id   = get_the_ID();
$permalink = get_permalink( $post_id );
$title     = get_the_title( $post_id );

/*
 * Featured Image
 * Attempt to retrieve the WebP-compatible thumbnail.
 * Fall back to a placeholder SVG if no featured image is set.
 */
$has_thumbnail = has_post_thumbnail( $post_id );

/*
 * Category Badge
 * Retrieve the first column_category term and its color.
 */
$categories     = get_the_terms( $post_id, 'column_category' );
$category_name  = '';
$category_slug  = '';
$category_color = '';
$category_link  = '';

if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
	$first_category = $categories[0];
	$category_name  = esc_html( $first_category->name );
	$category_slug  = $first_category->slug;
	$category_link  = get_term_link( $first_category );
	$category_color = function_exists( 'syg_get_category_color' )
		? syg_get_category_color( $category_slug )
		: '#10b981';
}

/*
 * Excerpt
 * Trim to approximately 80 characters using wp_trim_words.
 * Japanese characters are roughly 3 bytes each, so we target ~40 words
 * and then hard-truncate at 80 characters as a safety net.
 */
$raw_excerpt = get_the_excerpt( $post_id );
$excerpt     = mb_strimwidth( wp_strip_all_tags( $raw_excerpt ), 0, 80, '...' );

/*
 * Footer Meta
 * Reading time from custom field (default: 5 minutes).
 * Published date in Japanese format.
 */
$reading_time = get_post_meta( $post_id, 'reading_time', true );
$reading_time = ! empty( $reading_time ) ? esc_html( $reading_time ) : '5分';

$published_date = get_the_date( 'Y.m.d', $post_id );
?>

<article class="column-card" aria-label="<?php echo esc_attr( $title ); ?>">
	<a href="<?php echo esc_url( $permalink ); ?>" class="column-card__link">

		<?php // Featured Image. ?>
		<div class="column-card__image-wrapper">
			<?php if ( $has_thumbnail ) : ?>
				<?php
				the_post_thumbnail(
					'medium_large',
					array(
						'class'   => 'column-card__image',
						'loading' => 'lazy',
						'alt'     => esc_attr( $title ),
					)
				);
				?>
			<?php else : ?>
				<div class="column-card__image-placeholder" aria-hidden="true">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225" width="400" height="225" fill="none">
						<rect width="400" height="225" fill="#222222" />
						<text x="200" y="112" text-anchor="middle" dominant-baseline="central"
							fill="#666666" font-family="sans-serif" font-size="14">No Image</text>
					</svg>
				</div>
			<?php endif; ?>

			<?php // Category Badge. ?>
			<?php if ( ! empty( $category_name ) ) : ?>
				<span
					class="column-card__category-badge"
					style="background-color: <?php echo esc_attr( $category_color ); ?>;"
				>
					<?php echo $category_name; ?>
				</span>
			<?php endif; ?>
		</div>

		<?php // Card Body. ?>
		<div class="column-card__body">

			<?php // Article Title. ?>
			<h3 class="column-card__title"><?php echo esc_html( $title ); ?></h3>

			<?php // Excerpt. ?>
			<?php if ( ! empty( $excerpt ) ) : ?>
				<p class="column-card__excerpt"><?php echo esc_html( $excerpt ); ?></p>
			<?php endif; ?>

			<?php // Footer Meta. ?>
			<footer class="column-card__footer">
				<span class="column-card__reading-time">
					<svg class="column-card__icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14"
						viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
						stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="10" />
						<polyline points="12 6 12 12 16 14" />
					</svg>
					<?php echo $reading_time; ?>
				</span>
				<time class="column-card__date" datetime="<?php echo esc_attr( get_the_date( 'c', $post_id ) ); ?>">
					<?php echo esc_html( $published_date ); ?>
				</time>
			</footer>

		</div>
	</a>
</article>
