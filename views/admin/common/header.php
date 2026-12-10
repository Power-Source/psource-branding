<div class="sui-header">
	<h1 class="sui-header-title"><?php echo esc_html( $title ); ?></h1>
	<div class="sui-actions-right">
<?php if ( ! empty( $show_manage_all_modules_button ) ) : ?>
		<button type="button" class="sui-button sui-button-ghost" data-modal-open="pstoolkit-manage-all-modules">
			<?php esc_html_e( 'Alle Module verwalten', 'ub' ); ?>
		</button>
<?php endif; ?>
<?php if ( $documentation_chapter && ! empty( $helps ) ) : ?>
		<a target="_blank" class="sui-button sui-button-ghost"
		   href="https://github.com/Power-Source/psource-branding<?php echo esc_attr( $documentation_chapter ); ?>">
			<i class="sui-icon-github"></i>
			<?php esc_html_e( 'Beim Plugin mitwirken auf GitHub', 'ub' ); ?>
		</a>
<?php endif; ?>
	</div>
</div>
