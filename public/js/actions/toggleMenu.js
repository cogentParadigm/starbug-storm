define(["dojo/dom-class"], function(domClass) {
	return function(open) {
		var panel = document.getElementById("left-panel");
		if (!panel) return;
		if (typeof open !== "boolean") open = !domClass.contains(panel, "flex");
		domClass.toggle(panel, "dn", !open);
		domClass.toggle(panel, "flex", open);
		panel.parentNode.style.gridTemplateColumns = open ? "220px minmax(0, 1fr)" : "minmax(0, 1fr)";
	};
});
