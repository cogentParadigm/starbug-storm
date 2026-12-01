define(["./actions/toggleMenu", "./actions", "./actions/launchFullscreen", "dojo/domReady!"], function(toggleMenu) {
	var mobile = window.matchMedia("(max-width: 767px)");
	toggleMenu(!mobile.matches);
	mobile.addEventListener("change", function(event) {
		toggleMenu(!event.matches);
	});
});
