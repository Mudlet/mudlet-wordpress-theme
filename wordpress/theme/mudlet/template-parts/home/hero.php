<?php
/**
 * The hero, with the embedded Mudlet Web session.
 *
 * The terminal below is a scripted stand-in - hand-written lines mimicking the
 * room the demo world opens in. theme.js drops a real same-origin iframe
 * underneath it and lifts the cover once the client reports that it has
 * printed. Until then, or forever if the frame never answers, this is what a
 * visitor sees.
 *
 * If the demo world's opening room changes, the copy here has to change with
 * it, or the swap becomes a visible edit rather than a client connecting.
 *
 * @package Mudlet
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="hero">
	<img class="hero__arch" src="<?php echo esc_url( get_template_directory_uri() . '/assets/img/arch.svg' ); ?>" alt="" width="1560" height="1560" fetchpriority="high" decoding="async">
	<div class="sky">
		<div class="in">
			<h1>
				<?php
				printf(
					/* translators: %s: the words "pure-text", emphasised. Keep the markup. */
					esc_html__( 'Play immersive, multiplayer, %s games on Mudlet.', 'mudlet' ),
					'<em>' . esc_html__( 'pure-text', 'mudlet' ) . '</em>'
				);
				?>
			</h1>
			<p class="lead"><?php esc_html_e( 'Mudlet is a free, open-source MUD client. Fast out of the box, and rebuildable down to the last pixel with Lua.', 'mudlet' ); ?></p>
			<div class="cta">
				<a class="btn btn--xl" href="<?php echo esc_url( mudlet_download_url() ); ?>"><?php esc_html_e( 'Download Mudlet', 'mudlet' ); ?></a>
				<a class="btn btn--ghost" href="<?php echo esc_url( mudlet_page_url( 'media', '/media/' ) ); ?>"><?php esc_html_e( 'See it in action', 'mudlet' ); ?></a>
			</div>
			<p class="plat">
				<?php
				printf(
					/* translators: %s: link reading "all downloads" */
					esc_html__( 'Windows · macOS · Linux · %s', 'mudlet' ),
					'<a href="' . esc_url( mudlet_download_url() ) . '">' . esc_html__( 'all downloads', 'mudlet' ) . '</a>'
				);
				?>
			</p>
		</div>
	</div>

	<div class="ground">
		<svg class="hills" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
			<defs>
				<linearGradient id="hl-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="hl-d0"/><stop offset="1" class="hl-d1"/></linearGradient>
				<linearGradient id="hl-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="hl-b0"/><stop offset=".55" class="hl-b1"/></linearGradient>
				<linearGradient id="hl-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="hl-f0"/><stop offset="1" class="hl-f1"/></linearGradient>
				<filter id="hl-soft" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
			</defs>
			<path d="M430 80 C560 18 700 -6 820 22 S960 58 1000 46 L1000 300 L430 300 Z" fill="url(#hl-d)" filter="url(#hl-soft)"/>
			<path d="M-10 36 C150 26 320 62 520 112 S850 126 1010 98 L1010 610 L-10 610 Z" fill="url(#hl-b)" filter="url(#hl-soft)"/>
			<path d="M-10 236 C200 200 420 262 640 252 S900 190 1010 214 L1010 610 L-10 610 Z" fill="url(#hl-f)"/>
		</svg>

		<div class="plinthed">
		<div class="heroterm" id="term">
			<div class="term__bar">
				<span class="term__dot" aria-hidden="true"></span><span class="term__dot" aria-hidden="true"></span><span class="term__dot" aria-hidden="true"></span>
				<span class="term__name" aria-hidden="true"><?php esc_html_e( 'mudlet — the front page', 'mudlet' ); ?></span>
				<button class="term__grow" type="button" aria-expanded="false">
					<?php mudlet_icon( 'expand' ); ?>
					<span class="vh"><?php esc_html_e( 'Expand the demo', 'mudlet' ); ?></span>
				</button>
			</div>

			<div class="term__stage">
				<div class="term__body">
					<p class="ln ln--sys step">*** <?php esc_html_e( 'connected', 'mudlet' ); ?> ***</p>
					<p class="ln ln--gap step" aria-hidden="true"></p>
					<p class="ln ln--room step"><?php esc_html_e( 'The Front Page', 'mudlet' ); ?></p>
					<p class="ln ln--desc step"><?php esc_html_e( 'A wide room under a banner in letters cut deep into a sandstone arch: play immersive, multiplayer, pure-text games. On a plinth in the centre, a terminal running a small MUD.', 'mudlet' ); ?></p>
					<p class="ln ln--gap step" aria-hidden="true"></p>
					<p class="ln ln--exits step"><?php esc_html_e( 'Exits: down, east, north, west', 'mudlet' ); ?></p>
					<p class="ln ln--gap step" aria-hidden="true"></p>
					<p class="ln ln--in step"><?php esc_html_e( 'look banner', 'mudlet' ); ?></p>
					<p class="ln ln--desc step"><?php esc_html_e( 'It says what the real front page says: the games are text, the text is multiplayer, and forty years in, that is still enough.', 'mudlet' ); ?><span class="caret" aria-hidden="true"></span></p>
				</div>

				<!-- shown instead of the scripted session while the client loads -->
				<div class="term__boot" aria-hidden="true">
					<p class="ln ln--boot">mudlet web</p>
					<p class="ln">&nbsp;</p>
					<p class="ln ln--boot"><?php esc_html_e( 'connecting', 'mudlet' ); ?><span class="dots"><i>.</i><i>.</i><i>.</i></span><span class="caret"></span></p>
				</div>

				<div class="term__cmd" aria-hidden="true">
					<span class="term__cmdbox"><?php esc_html_e( 'Enter command…', 'mudlet' ); ?></span>
					<span class="term__cmdbtn"><?php esc_html_e( 'Send', 'mudlet' ); ?></span>
				</div>

				<!-- theme.js appends the iframe here, after load, in idle time -->
				<div class="herolive"></div>
			</div>
		</div>
		<div class="plinth" aria-hidden="true"></div>
		</div>
	</div>
</section>
