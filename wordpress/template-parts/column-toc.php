<?php
/**
 * Template Part: Column Table of Contents
 *
 * Renders a table of contents container that is populated dynamically
 * by JavaScript (column-toc.js). The script scans the article content
 * for H2/H3 headings and builds a nested ordered list.
 *
 * If JavaScript finds no headings, it reveals the fallback message
 * and hides the list.
 *
 * @package SYG_SaaS
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>

<nav
	class="column-toc"
	id="column-toc"
	role="navigation"
	aria-label="目次"
>
	<?php // TOC Heading. ?>
	<div class="column-toc__header">
		<h2 class="column-toc__title">目次</h2>
		<button
			class="column-toc__toggle"
			type="button"
			aria-expanded="true"
			aria-controls="column-toc-list"
		>
			<svg class="column-toc__toggle-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16"
				viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
				stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<polyline points="6 9 12 15 18 9" />
			</svg>
			<span class="screen-reader-text">目次を開閉する</span>
		</button>
	</div>

	<?php
	/**
	 * TOC List
	 *
	 * This ordered list starts empty. column-toc.js scans the article
	 * body for H2 and H3 elements, assigns IDs where missing, and
	 * populates this list with linked items.
	 *
	 * H2 headings become top-level <li> items.
	 * H3 headings become nested <ol> items under the preceding H2.
	 */
	?>
	<ol class="column-toc__list" id="column-toc-list">
		<?php // Populated by column-toc.js. ?>
	</ol>

	<?php // Fallback message displayed when no headings are found. ?>
	<p
		class="column-toc__empty"
		id="column-toc-empty"
		style="display: none;"
		aria-live="polite"
	>
		この記事には見出しがありません。
	</p>

</nav>
