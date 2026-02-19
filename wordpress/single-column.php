<?php
/**
 * コラム 個別記事テンプレート
 *
 * カスタム投稿タイプ「column」の単一記事ページ
 * パンくず、構造化データ、2カラムレイアウト、TOC、CTA を含む
 *
 * @package SYG_Theme
 * @since   1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// 記事のメタ情報を取得
$reading_time = get_post_meta( get_the_ID(), 'reading_time', true );
$cta_text     = get_post_meta( get_the_ID(), 'cta_text', true );
$cta_url      = get_post_meta( get_the_ID(), 'cta_url', true );

// カテゴリ情報
$terms         = get_the_terms( get_the_ID(), 'column_category' );
$primary_term  = ( ! empty( $terms ) && ! is_wp_error( $terms ) ) ? $terms[0] : null;
$category_name = $primary_term ? $primary_term->name : '';
$category_slug = $primary_term ? $primary_term->slug : '';
$category_link = $primary_term ? get_term_link( $primary_term ) : '';
$category_color = syg_get_category_color( $category_slug );

// デフォルト CTA
if ( empty( $cta_text ) ) {
    $cta_text = __( '無料で診断してみる', 'syg-theme' );
}
if ( empty( $cta_url ) ) {
    $cta_url = '/';
}

/* ========================================================================
 * OGP メタタグを wp_head に出力
 * ====================================================================== */

/**
 * 個別コラム記事の OGP タグを出力する
 */
function syg_column_ogp_meta() {
    if ( ! is_singular( 'column' ) ) {
        return;
    }

    global $post;
    $title       = get_the_title( $post->ID );
    $description = has_excerpt( $post->ID )
        ? wp_strip_all_tags( get_the_excerpt( $post->ID ) )
        : wp_trim_words( wp_strip_all_tags( $post->post_content ), 120, '...' );
    $url         = get_permalink( $post->ID );
    $image       = get_the_post_thumbnail_url( $post->ID, 'large' );
    $site_name   = get_bloginfo( 'name' );
    ?>
    <!-- OGP メタタグ -->
    <meta property="og:title" content="<?php echo esc_attr( $title ); ?>">
    <meta property="og:description" content="<?php echo esc_attr( $description ); ?>">
    <meta property="og:type" content="article">
    <meta property="og:url" content="<?php echo esc_url( $url ); ?>">
    <?php if ( $image ) : ?>
        <meta property="og:image" content="<?php echo esc_url( $image ); ?>">
    <?php endif; ?>
    <meta property="og:site_name" content="<?php echo esc_attr( $site_name ); ?>">
    <meta property="og:locale" content="ja_JP">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="<?php echo esc_attr( $title ); ?>">
    <meta name="twitter:description" content="<?php echo esc_attr( $description ); ?>">
    <?php if ( $image ) : ?>
        <meta name="twitter:image" content="<?php echo esc_url( $image ); ?>">
    <?php endif; ?>
    <?php
}
add_action( 'wp_head', 'syg_column_ogp_meta', 5 );

get_header();
?>

<main class="column-single" role="main">

    <?php while ( have_posts() ) : the_post(); ?>

        <!-- ============================================================
             構造化データ: BreadcrumbList JSON-LD
        ============================================================= -->
        <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "<?php echo esc_js( __( 'トップ', 'syg-theme' ) ); ?>",
                    "item": "<?php echo esc_url( home_url( '/' ) ); ?>"
                },
                {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "<?php echo esc_js( __( 'コラム', 'syg-theme' ) ); ?>",
                    "item": "<?php echo esc_url( get_post_type_archive_link( 'column' ) ); ?>"
                }
                <?php if ( $primary_term ) : ?>
                ,{
                    "@type": "ListItem",
                    "position": 3,
                    "name": "<?php echo esc_js( $category_name ); ?>",
                    "item": "<?php echo esc_url( $category_link ); ?>"
                },
                {
                    "@type": "ListItem",
                    "position": 4,
                    "name": "<?php echo esc_js( get_the_title() ); ?>",
                    "item": "<?php echo esc_url( get_permalink() ); ?>"
                }
                <?php else : ?>
                ,{
                    "@type": "ListItem",
                    "position": 3,
                    "name": "<?php echo esc_js( get_the_title() ); ?>",
                    "item": "<?php echo esc_url( get_permalink() ); ?>"
                }
                <?php endif; ?>
            ]
        }
        </script>

        <!-- ============================================================
             構造化データ: Article JSON-LD
        ============================================================= -->
        <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "<?php echo esc_js( get_the_title() ); ?>",
            "description": "<?php echo esc_js( has_excerpt() ? wp_strip_all_tags( get_the_excerpt() ) : wp_trim_words( wp_strip_all_tags( get_the_content() ), 120, '...' ) ); ?>",
            "datePublished": "<?php echo esc_attr( get_the_date( 'c' ) ); ?>",
            "dateModified": "<?php echo esc_attr( get_the_modified_date( 'c' ) ); ?>",
            "author": {
                "@type": "Person",
                "name": "<?php echo esc_js( get_the_author() ); ?>"
            },
            "publisher": {
                "@type": "Organization",
                "name": "<?php echo esc_js( get_bloginfo( 'name' ) ); ?>",
                "logo": {
                    "@type": "ImageObject",
                    "url": "<?php echo esc_url( get_site_icon_url() ); ?>"
                }
            },
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "<?php echo esc_url( get_permalink() ); ?>"
            }
            <?php if ( has_post_thumbnail() ) : ?>
            ,"image": "<?php echo esc_url( get_the_post_thumbnail_url( get_the_ID(), 'large' ) ); ?>"
            <?php endif; ?>
        }
        </script>

        <!-- ============================================================
             パンくずリスト
        ============================================================= -->
        <nav class="column-breadcrumb" aria-label="<?php esc_attr_e( 'パンくずリスト', 'syg-theme' ); ?>">
            <div class="column-breadcrumb__inner">
                <ol class="column-breadcrumb__list">
                    <li class="column-breadcrumb__item">
                        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="column-breadcrumb__link">
                            <?php esc_html_e( 'トップ', 'syg-theme' ); ?>
                        </a>
                    </li>
                    <li class="column-breadcrumb__item">
                        <a href="<?php echo esc_url( get_post_type_archive_link( 'column' ) ); ?>" class="column-breadcrumb__link">
                            <?php esc_html_e( 'コラム', 'syg-theme' ); ?>
                        </a>
                    </li>
                    <?php if ( $primary_term ) : ?>
                        <li class="column-breadcrumb__item">
                            <a href="<?php echo esc_url( $category_link ); ?>" class="column-breadcrumb__link">
                                <?php echo esc_html( $category_name ); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                    <li class="column-breadcrumb__item column-breadcrumb__item--current">
                        <span><?php the_title(); ?></span>
                    </li>
                </ol>
            </div>
        </nav>

        <!-- ============================================================
             記事ヘッダー
        ============================================================= -->
        <header class="column-header">
            <div class="column-header__inner">

                <?php if ( $primary_term ) : ?>
                    <a
                        href="<?php echo esc_url( $category_link ); ?>"
                        class="column-header__category-badge"
                        style="background-color: <?php echo esc_attr( $category_color ); ?>;"
                    >
                        <?php echo esc_html( $category_name ); ?>
                    </a>
                <?php endif; ?>

                <h1 class="column-header__title"><?php the_title(); ?></h1>

                <div class="column-header__meta">
                    <time class="column-header__date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
                        <svg class="column-header__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <?php echo esc_html( get_the_date( 'Y.m.d' ) ); ?>
                    </time>

                    <?php if ( get_the_date() !== get_the_modified_date() ) : ?>
                        <time class="column-header__updated" datetime="<?php echo esc_attr( get_the_modified_date( 'c' ) ); ?>">
                            <svg class="column-header__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 4 23 10 17 10"></polyline>
                                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
                            </svg>
                            <?php
                            /* translators: %s: 更新日 */
                            printf(
                                esc_html__( '更新: %s', 'syg-theme' ),
                                esc_html( get_the_modified_date( 'Y.m.d' ) )
                            );
                            ?>
                        </time>
                    <?php endif; ?>

                    <?php if ( $reading_time ) : ?>
                        <span class="column-header__reading-time">
                            <svg class="column-header__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <?php
                            /* translators: %d: 読了時間（分） */
                            printf(
                                esc_html__( '%d分で読めます', 'syg-theme' ),
                                absint( $reading_time )
                            );
                            ?>
                        </span>
                    <?php endif; ?>
                </div>

                <?php if ( has_post_thumbnail() ) : ?>
                    <div class="column-header__thumbnail">
                        <?php the_post_thumbnail( 'large', array(
                            'class'   => 'column-header__image',
                            'loading' => 'eager',
                        ) ); ?>
                    </div>
                <?php endif; ?>

            </div>
        </header>

        <!-- ============================================================
             2カラムレイアウト: 記事本文 + サイドバー
        ============================================================= -->
        <div class="column-body">
            <div class="column-body__inner">

                <!-- 左カラム: 記事本文 -->
                <article class="column-body__main">

                    <!-- 目次プレースホルダ（JS で自動生成） -->
                    <div class="column-toc column-toc--inline" id="column-toc-inline">
                        <p class="column-toc__title"><?php esc_html_e( '目次', 'syg-theme' ); ?></p>
                        <nav class="column-toc__nav" id="column-toc-inline-nav">
                            <!-- column-toc.js により自動挿入 -->
                        </nav>
                    </div>

                    <!-- 本文コンテンツ -->
                    <div class="column-body__content entry-content">
                        <?php the_content(); ?>
                    </div>

                    <!-- 記事下 CTA -->
                    <div class="column-body__cta">
                        <?php get_template_part( 'template-parts/column-cta' ); ?>
                    </div>

                    <!-- 著者情報 -->
                    <div class="column-body__author">
                        <?php get_template_part( 'template-parts/column-author' ); ?>
                    </div>

                    <!-- 関連記事 -->
                    <div class="column-body__related">
                        <?php get_template_part( 'template-parts/column-related' ); ?>
                    </div>

                    <!-- 前後の記事ナビゲーション -->
                    <nav class="column-nav-prevnext" aria-label="<?php esc_attr_e( '前後の記事', 'syg-theme' ); ?>">
                        <div class="column-nav-prevnext__inner">
                            <?php
                            $prev_post = get_previous_post( true, '', 'column_category' );
                            $next_post = get_next_post( true, '', 'column_category' );
                            ?>

                            <?php if ( $prev_post ) : ?>
                                <a href="<?php echo esc_url( get_permalink( $prev_post->ID ) ); ?>" class="column-nav-prevnext__link column-nav-prevnext__link--prev">
                                    <span class="column-nav-prevnext__label">
                                        &laquo; <?php esc_html_e( '前の記事', 'syg-theme' ); ?>
                                    </span>
                                    <span class="column-nav-prevnext__title">
                                        <?php echo esc_html( $prev_post->post_title ); ?>
                                    </span>
                                </a>
                            <?php endif; ?>

                            <?php if ( $next_post ) : ?>
                                <a href="<?php echo esc_url( get_permalink( $next_post->ID ) ); ?>" class="column-nav-prevnext__link column-nav-prevnext__link--next">
                                    <span class="column-nav-prevnext__label">
                                        <?php esc_html_e( '次の記事', 'syg-theme' ); ?> &raquo;
                                    </span>
                                    <span class="column-nav-prevnext__title">
                                        <?php echo esc_html( $next_post->post_title ); ?>
                                    </span>
                                </a>
                            <?php endif; ?>
                        </div>
                    </nav>

                </article><!-- /.column-body__main -->

                <!-- 右カラム: サイドバー（PC のみ） -->
                <aside class="column-sidebar column-sidebar--single">

                    <!-- スティッキー目次（JS で内容を生成） -->
                    <div class="column-sidebar__toc-wrapper">
                        <div class="column-toc column-toc--sidebar" id="column-toc-sidebar">
                            <p class="column-toc__title"><?php esc_html_e( '目次', 'syg-theme' ); ?></p>
                            <nav class="column-toc__nav" id="column-toc-sidebar-nav">
                                <!-- column-toc.js により自動挿入 -->
                            </nav>
                        </div>
                    </div>

                    <!-- スティッキー CTA -->
                    <div class="column-sidebar__cta">
                        <?php get_template_part( 'template-parts/column-cta' ); ?>
                    </div>

                </aside><!-- /.column-sidebar -->

            </div><!-- /.column-body__inner -->
        </div><!-- /.column-body -->

    <?php endwhile; ?>

</main><!-- /.column-single -->

<?php get_footer(); ?>
