<?php
/**
 * コラム機能 - カスタム投稿タイプ・タクソノミー・メタボックス登録
 *
 * @package SYG_Theme
 * @since   1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/* ========================================================================
 * 1. カスタム投稿タイプ「column」の登録
 * ====================================================================== */

/**
 * コラム投稿タイプを登録する
 */
function syg_register_column_post_type() {
    $labels = array(
        'name'                  => __( 'コラム', 'syg-theme' ),
        'singular_name'         => __( 'コラム', 'syg-theme' ),
        'menu_name'             => __( 'コラム', 'syg-theme' ),
        'name_admin_bar'        => __( 'コラム', 'syg-theme' ),
        'add_new'               => __( '新規追加', 'syg-theme' ),
        'add_new_item'          => __( '新しいコラムを追加', 'syg-theme' ),
        'new_item'              => __( '新しいコラム', 'syg-theme' ),
        'edit_item'             => __( 'コラムを編集', 'syg-theme' ),
        'view_item'             => __( 'コラムを表示', 'syg-theme' ),
        'all_items'             => __( 'すべてのコラム', 'syg-theme' ),
        'search_items'          => __( 'コラムを検索', 'syg-theme' ),
        'not_found'             => __( 'コラムが見つかりません', 'syg-theme' ),
        'not_found_in_trash'    => __( 'ゴミ箱にコラムはありません', 'syg-theme' ),
        'archives'              => __( 'コラムアーカイブ', 'syg-theme' ),
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'show_in_rest'       => true,       // REST API 有効（Gutenberg 対応）
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'column', 'with_front' => false ),
        'capability_type'    => 'post',
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => 5,
        'menu_icon'          => 'dashicons-media-document',
        'supports'           => array(
            'title',
            'editor',
            'thumbnail',
            'excerpt',
            'custom-fields',
        ),
    );

    register_post_type( 'column', $args );
}
add_action( 'init', 'syg_register_column_post_type' );

/* ========================================================================
 * 2. カスタムタクソノミー「column_category」の登録
 * ====================================================================== */

/**
 * コラムカテゴリタクソノミーを登録する
 */
function syg_register_column_taxonomy() {
    $labels = array(
        'name'              => __( 'コラムカテゴリ', 'syg-theme' ),
        'singular_name'     => __( 'コラムカテゴリ', 'syg-theme' ),
        'search_items'      => __( 'カテゴリを検索', 'syg-theme' ),
        'all_items'         => __( 'すべてのカテゴリ', 'syg-theme' ),
        'parent_item'       => __( '親カテゴリ', 'syg-theme' ),
        'parent_item_colon' => __( '親カテゴリ:', 'syg-theme' ),
        'edit_item'         => __( 'カテゴリを編集', 'syg-theme' ),
        'update_item'       => __( 'カテゴリを更新', 'syg-theme' ),
        'add_new_item'      => __( '新しいカテゴリを追加', 'syg-theme' ),
        'new_item_name'     => __( '新しいカテゴリ名', 'syg-theme' ),
        'menu_name'         => __( 'コラムカテゴリ', 'syg-theme' ),
    );

    $args = array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'show_ui'           => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,    // REST API 有効
        'query_var'         => true,
        'rewrite'           => array( 'slug' => 'column/category', 'with_front' => false ),
    );

    register_taxonomy( 'column_category', array( 'column' ), $args );
}
add_action( 'init', 'syg_register_column_taxonomy' );

/* ========================================================================
 * 3. テーマ有効化時にデフォルトカテゴリを登録
 * ====================================================================== */

/**
 * デフォルトの8カテゴリを作成する
 */
function syg_create_default_column_categories() {
    $categories = array(
        array(
            'name'        => '課題啓発系',
            'slug'        => 'awareness',
            'description' => 'ファネル: 認知',
        ),
        array(
            'name'        => 'PLG戦略・知識系',
            'slug'        => 'plg-strategy',
            'description' => 'ファネル: 理解・検討',
        ),
        array(
            'name'        => 'SaaS業界トレンド系',
            'slug'        => 'saas-trends',
            'description' => 'ファネル: 理解・検討',
        ),
        array(
            'name'        => 'SEO・オーガニック集客系',
            'slug'        => 'seo-organic',
            'description' => 'ファネル: 導入検討',
        ),
        array(
            'name'        => '診断ツール訴求系',
            'slug'        => 'tool-promotion',
            'description' => 'ファネル: 導入検討',
        ),
        array(
            'name'        => '競合分析・比較系',
            'slug'        => 'competitive-analysis',
            'description' => 'ファネル: 導入検討',
        ),
        array(
            'name'        => '事例・データ系',
            'slug'        => 'case-studies',
            'description' => 'ファネル: 導入検討',
        ),
        array(
            'name'        => '実践ノウハウ系',
            'slug'        => 'how-to',
            'description' => 'ファネル: 実行・継続',
        ),
    );

    foreach ( $categories as $cat ) {
        // 既存のカテゴリがなければ作成する
        if ( ! term_exists( $cat['slug'], 'column_category' ) ) {
            wp_insert_term(
                $cat['name'],
                'column_category',
                array(
                    'slug'        => $cat['slug'],
                    'description' => $cat['description'],
                )
            );
        }
    }
}
add_action( 'after_switch_theme', 'syg_create_default_column_categories' );

/* ========================================================================
 * 4. カスタムメタボックスの追加
 * ====================================================================== */

/**
 * コラム用メタボックスを登録する
 */
function syg_add_column_meta_boxes() {
    add_meta_box(
        'syg_column_meta',
        __( 'コラム設定', 'syg-theme' ),
        'syg_column_meta_box_callback',
        'column',
        'side',
        'high'
    );
}
add_action( 'add_meta_boxes', 'syg_add_column_meta_boxes' );

/**
 * メタボックスの HTML を出力する
 *
 * @param WP_Post $post 現在の投稿オブジェクト
 */
function syg_column_meta_box_callback( $post ) {
    // nonce フィールド
    wp_nonce_field( 'syg_column_meta_save', 'syg_column_meta_nonce' );

    // 保存済みの値を取得
    $reading_time = get_post_meta( $post->ID, 'reading_time', true );
    $cta_text     = get_post_meta( $post->ID, 'cta_text', true );
    $cta_url      = get_post_meta( $post->ID, 'cta_url', true );
    $funnel_phase = get_post_meta( $post->ID, 'funnel_phase', true );

    $funnel_options = array(
        ''         => __( '-- 選択してください --', 'syg-theme' ),
        'awareness'     => __( '認知', 'syg-theme' ),
        'consideration' => __( '理解・検討', 'syg-theme' ),
        'evaluation'    => __( '導入検討', 'syg-theme' ),
        'execution'     => __( '実行・継続', 'syg-theme' ),
    );
    ?>
    <p>
        <label for="syg_reading_time">
            <?php esc_html_e( '読了時間（分）', 'syg-theme' ); ?>
        </label><br>
        <input
            type="number"
            id="syg_reading_time"
            name="reading_time"
            value="<?php echo esc_attr( $reading_time ); ?>"
            min="1"
            max="60"
            style="width:100%;"
        >
    </p>

    <p>
        <label for="syg_cta_text">
            <?php esc_html_e( 'CTAテキスト', 'syg-theme' ); ?>
        </label><br>
        <input
            type="text"
            id="syg_cta_text"
            name="cta_text"
            value="<?php echo esc_attr( $cta_text ); ?>"
            style="width:100%;"
            placeholder="<?php esc_attr_e( '無料で診断してみる', 'syg-theme' ); ?>"
        >
    </p>

    <p>
        <label for="syg_cta_url">
            <?php esc_html_e( 'CTA URL', 'syg-theme' ); ?>
        </label><br>
        <input
            type="url"
            id="syg_cta_url"
            name="cta_url"
            value="<?php echo esc_attr( $cta_url ); ?>"
            style="width:100%;"
            placeholder="/"
        >
    </p>

    <p>
        <label for="syg_funnel_phase">
            <?php esc_html_e( 'ファネルフェーズ', 'syg-theme' ); ?>
        </label><br>
        <select id="syg_funnel_phase" name="funnel_phase" style="width:100%;">
            <?php foreach ( $funnel_options as $value => $label ) : ?>
                <option value="<?php echo esc_attr( $value ); ?>" <?php selected( $funnel_phase, $value ); ?>>
                    <?php echo esc_html( $label ); ?>
                </option>
            <?php endforeach; ?>
        </select>
    </p>
    <?php
}

/* ========================================================================
 * 5. メタボックスデータの保存ハンドラ
 * ====================================================================== */

/**
 * コラム用メタデータを保存する
 *
 * @param int $post_id 投稿 ID
 */
function syg_save_column_meta( $post_id ) {
    // nonce 検証
    if ( ! isset( $_POST['syg_column_meta_nonce'] ) ||
         ! wp_verify_nonce( $_POST['syg_column_meta_nonce'], 'syg_column_meta_save' ) ) {
        return;
    }

    // 自動保存時はスキップ
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    // 権限チェック
    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    // 読了時間
    if ( isset( $_POST['reading_time'] ) ) {
        update_post_meta( $post_id, 'reading_time', absint( $_POST['reading_time'] ) );
    }

    // CTAテキスト
    if ( isset( $_POST['cta_text'] ) ) {
        update_post_meta( $post_id, 'cta_text', sanitize_text_field( $_POST['cta_text'] ) );
    }

    // CTA URL
    if ( isset( $_POST['cta_url'] ) ) {
        update_post_meta( $post_id, 'cta_url', esc_url_raw( $_POST['cta_url'] ) );
    }

    // ファネルフェーズ
    if ( isset( $_POST['funnel_phase'] ) ) {
        $allowed = array( '', 'awareness', 'consideration', 'evaluation', 'execution' );
        $value   = sanitize_text_field( $_POST['funnel_phase'] );
        if ( in_array( $value, $allowed, true ) ) {
            update_post_meta( $post_id, 'funnel_phase', $value );
        }
    }
}
add_action( 'save_post_column', 'syg_save_column_meta' );

/* ========================================================================
 * 6. コラム用アセットの読み込み（CSS / JS）
 * ====================================================================== */

/**
 * コラムページでのみ CSS・JS を読み込む
 */
function syg_enqueue_column_assets() {
    // コラム投稿タイプのページかどうか判定
    if ( ! is_singular( 'column' ) &&
         ! is_post_type_archive( 'column' ) &&
         ! is_tax( 'column_category' ) ) {
        return;
    }

    $theme_uri = get_template_directory_uri();
    $theme_dir = get_template_directory();

    // CSS
    wp_enqueue_style(
        'syg-column-style',
        $theme_uri . '/assets/css/column.css',
        array(),
        filemtime( $theme_dir . '/assets/css/column.css' )
    );

    // JS - カテゴリフィルター
    wp_enqueue_script(
        'syg-column-filter',
        $theme_uri . '/assets/js/column-filter.js',
        array(),
        filemtime( $theme_dir . '/assets/js/column-filter.js' ),
        true
    );

    // JS - 目次生成
    wp_enqueue_script(
        'syg-column-toc',
        $theme_uri . '/assets/js/column-toc.js',
        array(),
        filemtime( $theme_dir . '/assets/js/column-toc.js' ),
        true
    );

    // JS - CTA 自動挿入
    wp_enqueue_script(
        'syg-column-cta-insert',
        $theme_uri . '/assets/js/column-cta-insert.js',
        array(),
        filemtime( $theme_dir . '/assets/js/column-cta-insert.js' ),
        true
    );
}
add_action( 'wp_enqueue_scripts', 'syg_enqueue_column_assets' );

/* ========================================================================
 * 7. ヘルパー関数: カテゴリカラー
 * ====================================================================== */

/**
 * カテゴリスラッグに対応するカラーコードの配列を返す
 *
 * @return array スラッグ => カラーコード
 */
function syg_get_category_colors() {
    return array(
        'awareness'            => '#FF6B6B',
        'plg-strategy'         => '#4ECDC4',
        'saas-trends'          => '#45B7D1',
        'seo-organic'          => '#96CEB4',
        'tool-promotion'       => '#FFEAA7',
        'competitive-analysis' => '#DDA0DD',
        'case-studies'         => '#F7DC6F',
        'how-to'               => '#82E0AA',
    );
}

/**
 * 指定カテゴリスラッグのカラーコードを返す
 *
 * @param  string $slug カテゴリスラッグ
 * @return string       カラーコード（デフォルト: #10b981）
 */
function syg_get_category_color( $slug ) {
    $colors = syg_get_category_colors();
    return isset( $colors[ $slug ] ) ? $colors[ $slug ] : '#10b981';
}

/* ========================================================================
 * 8. XMLサイトマップへコラム CPT を追加
 * ====================================================================== */

/**
 * WordPress コアのサイトマップにコラム投稿タイプを含める
 *
 * @param  array $post_types サイトマップ対象の投稿タイプ
 * @return array
 */
function syg_add_column_to_sitemap( $post_types ) {
    $post_types['column'] = get_post_type_object( 'column' );
    return $post_types;
}
add_filter( 'wp_sitemaps_post_types', 'syg_add_column_to_sitemap' );

/**
 * サイトマップにコラムカテゴリタクソノミーを含める
 *
 * @param  array $taxonomies サイトマップ対象のタクソノミー
 * @return array
 */
function syg_add_column_category_to_sitemap( $taxonomies ) {
    $taxonomies['column_category'] = get_taxonomy( 'column_category' );
    return $taxonomies;
}
add_filter( 'wp_sitemaps_taxonomies', 'syg_add_column_category_to_sitemap' );

/* ========================================================================
 * 9. Google Fonts（Noto Sans JP）の読み込み
 * ====================================================================== */

/**
 * Noto Sans JP フォントを登録・読み込む
 */
function syg_enqueue_google_fonts() {
    wp_enqueue_style(
        'syg-google-fonts',
        'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&display=swap',
        array(),
        null
    );
}
add_action( 'wp_enqueue_scripts', 'syg_enqueue_google_fonts' );
