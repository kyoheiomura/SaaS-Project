<?php
/**
 * コラムカテゴリ タクソノミーアーカイブテンプレート
 *
 * column_category タクソノミーの個別アーカイブページ
 * カテゴリ別の記事一覧を表示する
 *
 * @package SYG_Theme
 * @since   1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

get_header();

// 現在のタームオブジェクトを取得
$current_term  = get_queried_object();
$current_slug  = $current_term->slug;
$current_name  = $current_term->name;
$current_desc  = $current_term->description;
$current_color = syg_get_category_color( $current_slug );

// 全カテゴリ一覧を取得
$column_categories = get_terms( array(
    'taxonomy'   => 'column_category',
    'hide_empty' => false,
    'orderby'    => 'slug',
) );

// カテゴリカラーマップ
$category_colors = syg_get_category_colors();
?>

<main class="column-archive column-archive--taxonomy" role="main">

    <!-- ============================================================
         ヒーローセクション（カテゴリ別）
    ============================================================= -->
    <section class="column-hero">
        <div class="column-hero__inner">
            <div class="column-hero__category-badge" style="background-color: <?php echo esc_attr( $current_color ); ?>;">
                <?php echo esc_html( $current_name ); ?>
            </div>

            <h1 class="column-hero__title">
                <?php
                /* translators: %s: カテゴリ名 */
                printf(
                    esc_html__( '%s の記事一覧', 'syg-theme' ),
                    esc_html( $current_name )
                );
                ?>
            </h1>

            <?php if ( ! empty( $current_desc ) ) : ?>
                <p class="column-hero__subtitle">
                    <?php echo esc_html( $current_desc ); ?>
                </p>
            <?php endif; ?>

            <a href="/" class="column-hero__cta">
                <?php esc_html_e( '無料で診断してみる', 'syg-theme' ); ?>
            </a>
        </div>
    </section>

    <!-- ============================================================
         カテゴリフィルター
    ============================================================= -->
    <section class="column-filter">
        <div class="column-filter__inner">
            <a
                href="<?php echo esc_url( get_post_type_archive_link( 'column' ) ); ?>"
                class="column-filter__btn"
                data-category="all"
                style="--filter-color: #10b981;"
            >
                <?php esc_html_e( 'すべて', 'syg-theme' ); ?>
            </a>

            <?php if ( ! is_wp_error( $column_categories ) && ! empty( $column_categories ) ) : ?>
                <?php foreach ( $column_categories as $cat ) :
                    $color     = syg_get_category_color( $cat->slug );
                    $is_active = ( $current_slug === $cat->slug ) ? 'is-active' : '';
                    $link      = get_term_link( $cat );
                ?>
                    <a
                        href="<?php echo esc_url( $link ); ?>"
                        class="column-filter__btn <?php echo esc_attr( $is_active ); ?>"
                        data-category="<?php echo esc_attr( $cat->slug ); ?>"
                        style="--filter-color: <?php echo esc_attr( $color ); ?>;"
                    >
                        <?php echo esc_html( $cat->name ); ?>
                    </a>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </section>

    <!-- ============================================================
         メインコンテンツ（2カラム: 記事グリッド + サイドバー）
    ============================================================= -->
    <div class="column-content">
        <div class="column-content__inner">

            <!-- 左カラム: 記事グリッド -->
            <div class="column-content__main">

                <?php if ( have_posts() ) : ?>

                    <div class="column-grid">
                        <?php while ( have_posts() ) : the_post(); ?>
                            <?php get_template_part( 'template-parts/column-card' ); ?>
                        <?php endwhile; ?>
                    </div>

                    <!-- ページネーション -->
                    <nav class="column-pagination" aria-label="<?php esc_attr_e( 'ページナビゲーション', 'syg-theme' ); ?>">
                        <?php
                        the_posts_pagination( array(
                            'mid_size'  => 2,
                            'prev_text' => '&laquo; ' . __( '前へ', 'syg-theme' ),
                            'next_text' => __( '次へ', 'syg-theme' ) . ' &raquo;',
                        ) );
                        ?>
                    </nav>

                <?php else : ?>

                    <div class="column-no-posts">
                        <p>
                            <?php
                            /* translators: %s: カテゴリ名 */
                            printf(
                                esc_html__( '%s の記事はまだありません。', 'syg-theme' ),
                                esc_html( $current_name )
                            );
                            ?>
                        </p>
                        <a href="<?php echo esc_url( get_post_type_archive_link( 'column' ) ); ?>" class="column-no-posts__link">
                            <?php esc_html_e( 'すべてのコラムを見る', 'syg-theme' ); ?>
                        </a>
                    </div>

                <?php endif; ?>

            </div><!-- /.column-content__main -->

            <!-- 右カラム: サイドバー（PC のみ表示） -->
            <aside class="column-sidebar">

                <!-- CTA ウィジェット -->
                <div class="column-sidebar__cta">
                    <?php get_template_part( 'template-parts/column-cta' ); ?>
                </div>

                <!-- 人気記事（閲覧数上位5件） -->
                <div class="column-sidebar__popular">
                    <h3 class="column-sidebar__heading">
                        <?php esc_html_e( '人気の記事', 'syg-theme' ); ?>
                    </h3>
                    <ul class="column-sidebar__popular-list">
                        <?php
                        $popular_query = new WP_Query( array(
                            'post_type'      => 'column',
                            'posts_per_page' => 5,
                            'meta_key'       => 'post_views_count',
                            'orderby'        => 'meta_value_num',
                            'order'          => 'DESC',
                        ) );

                        if ( $popular_query->have_posts() ) :
                            $rank = 1;
                            while ( $popular_query->have_posts() ) : $popular_query->the_post();
                        ?>
                            <li class="column-sidebar__popular-item">
                                <a href="<?php the_permalink(); ?>" class="column-sidebar__popular-link">
                                    <span class="column-sidebar__popular-rank"><?php echo esc_html( $rank ); ?></span>
                                    <?php if ( has_post_thumbnail() ) : ?>
                                        <div class="column-sidebar__popular-thumb">
                                            <?php the_post_thumbnail( 'thumbnail' ); ?>
                                        </div>
                                    <?php endif; ?>
                                    <span class="column-sidebar__popular-title"><?php the_title(); ?></span>
                                </a>
                            </li>
                        <?php
                                $rank++;
                            endwhile;
                            wp_reset_postdata();
                        else :
                        ?>
                            <li class="column-sidebar__popular-item">
                                <span class="column-sidebar__popular-empty">
                                    <?php esc_html_e( 'まだ記事がありません', 'syg-theme' ); ?>
                                </span>
                            </li>
                        <?php endif; ?>
                    </ul>
                </div>

                <!-- カテゴリナビゲーション -->
                <div class="column-sidebar__categories">
                    <h3 class="column-sidebar__heading">
                        <?php esc_html_e( 'カテゴリ', 'syg-theme' ); ?>
                    </h3>
                    <ul class="column-sidebar__category-list">
                        <?php if ( ! is_wp_error( $column_categories ) && ! empty( $column_categories ) ) : ?>
                            <?php foreach ( $column_categories as $cat ) :
                                $color     = syg_get_category_color( $cat->slug );
                                $link      = get_term_link( $cat );
                                $is_active = ( $current_slug === $cat->slug ) ? 'is-active' : '';
                            ?>
                                <li class="column-sidebar__category-item">
                                    <a
                                        href="<?php echo esc_url( $link ); ?>"
                                        class="column-sidebar__category-link <?php echo esc_attr( $is_active ); ?>"
                                    >
                                        <span
                                            class="column-sidebar__category-dot"
                                            style="background-color: <?php echo esc_attr( $color ); ?>;"
                                        ></span>
                                        <span class="column-sidebar__category-name">
                                            <?php echo esc_html( $cat->name ); ?>
                                        </span>
                                        <span class="column-sidebar__category-count">
                                            (<?php echo esc_html( $cat->count ); ?>)
                                        </span>
                                    </a>
                                </li>
                            <?php endforeach; ?>
                        <?php endif; ?>
                    </ul>
                </div>

            </aside><!-- /.column-sidebar -->

        </div><!-- /.column-content__inner -->
    </div><!-- /.column-content -->

</main><!-- /.column-archive -->

<?php get_footer(); ?>
