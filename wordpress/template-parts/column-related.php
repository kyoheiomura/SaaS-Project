<?php
/**
 * Template Part: Column Related Articles
 *
 * Displays related articles in two groups:
 *   1. "同じカテゴリの記事" - Posts from the same column_category (up to 3).
 *   2. "次のステップ" - Posts from the next funnel phase (up to 3).
 *
 * Funnel phase progression:
 *   認知 -> 理解・検討 -> 導入検討 -> 実行・継続
 *
 * Each article card is rendered via get_template_part('template-parts/column-card').
 * Grid layout: 3 columns on desktop, 1 column on mobile (handled via CSS).
 *
 * @package SYG_SaaS
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$current_post_id = get_the_ID();

/*
 * -------------------------------------------------------------------------
 * Group 1: Same Category Posts
 * -------------------------------------------------------------------------
 */
$same_category_posts = array();
$category_terms      = get_the_terms( $current_post_id, 'column_category' );

if ( ! empty( $category_terms ) && ! is_wp_error( $category_terms ) ) {
	// Collect all category term IDs for a broader match.
	$category_term_ids = wp_list_pluck( $category_terms, 'term_id' );

	$same_category_query = new WP_Query(
		array(
			'post_type'      => get_post_type( $current_post_id ),
			'posts_per_page' => 3,
			'post__not_in'   => array( $current_post_id ),
			'tax_query'      => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query
				array(
					'taxonomy' => 'column_category',
					'field'    => 'term_id',
					'terms'    => $category_term_ids,
				),
			),
			'orderby'        => 'date',
			'order'          => 'DESC',
			'no_found_rows'  => true, // Performance: skip pagination count.
		)
	);

	if ( $same_category_query->have_posts() ) {
		$same_category_posts = $same_category_query->posts;
	}

	wp_reset_postdata();
}

/*
 * -------------------------------------------------------------------------
 * Group 2: Next Funnel Phase Posts
 * -------------------------------------------------------------------------
 *
 * Funnel phase order map. Each key maps to the "next" phase in the
 * customer journey. The final phase has no next step.
 */
$funnel_phase_order = array(
	'認知'     => '理解・検討',
	'理解・検討' => '導入検討',
	'導入検討'   => '実行・継続',
);

$next_phase_posts = array();
$current_phase    = get_post_meta( $current_post_id, 'funnel_phase', true );

if ( ! empty( $current_phase ) && isset( $funnel_phase_order[ $current_phase ] ) ) {
	$next_phase = $funnel_phase_order[ $current_phase ];

	$next_phase_query = new WP_Query(
		array(
			'post_type'      => get_post_type( $current_post_id ),
			'posts_per_page' => 3,
			'post__not_in'   => array( $current_post_id ),
			'meta_query'     => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
				array(
					'key'   => 'funnel_phase',
					'value' => $next_phase,
				),
			),
			'orderby'        => 'date',
			'order'          => 'DESC',
			'no_found_rows'  => true,
		)
	);

	if ( $next_phase_query->have_posts() ) {
		$next_phase_posts = $next_phase_query->posts;
	}

	wp_reset_postdata();
}

/*
 * -------------------------------------------------------------------------
 * Bail early if no related content exists at all.
 * -------------------------------------------------------------------------
 */
if ( empty( $same_category_posts ) && empty( $next_phase_posts ) ) {
	return;
}
?>

<section class="column-related" aria-label="関連記事">

	<?php // Section Heading. ?>
	<h2 class="column-related__heading">関連記事</h2>

	<?php
	/*
	 * Group 1: Same Category.
	 */
	if ( ! empty( $same_category_posts ) ) :
		?>
		<div class="column-related__group">
			<h3 class="column-related__subheading">同じカテゴリの記事</h3>
			<div class="column-related__grid">
				<?php
				foreach ( $same_category_posts as $related_post ) :
					// Set global $post so column-card.php can use template tags.
					// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
					$GLOBALS['post'] = $related_post;
					setup_postdata( $related_post );

					get_template_part( 'template-parts/column-card' );
				endforeach;

				wp_reset_postdata();
				?>
			</div>
		</div>
	<?php endif; ?>

	<?php
	/*
	 * Group 2: Next Funnel Phase.
	 */
	if ( ! empty( $next_phase_posts ) ) :
		?>
		<div class="column-related__group">
			<h3 class="column-related__subheading">次のステップ</h3>
			<div class="column-related__grid">
				<?php
				foreach ( $next_phase_posts as $related_post ) :
					// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
					$GLOBALS['post'] = $related_post;
					setup_postdata( $related_post );

					get_template_part( 'template-parts/column-card' );
				endforeach;

				wp_reset_postdata();
				?>
			</div>
		</div>
	<?php endif; ?>

</section>
