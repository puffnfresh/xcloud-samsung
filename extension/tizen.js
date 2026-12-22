(() => {
	const UA =
		"Mozilla/5.0 (SMART-TV; LINUX; Tizen 6.5) AppleWebKit/537.36 (KHTML, like Gecko) 108.0.5359.1/6.5 TV Safari/537.36 UWE/0.2.27108 FC4A1DA2-711C-4E9C-BC7F-047AF8A672EA";
	Object.defineProperty(navigator, "userAgent", { get: () => UA });
	Object.defineProperty(navigator, "userAgentData", { get: () => undefined });
	window.tizen = {
		application: {
			getCurrentApplication: () => ({
				appInfo: {
					id: "GHI3a0zMSx.XboxGamePass",
					packageId: "GHI3a0zMSx",
					version: "4.55.962",
				},
				getRequestedAppControl: () => null,
				exit() {
					window.close();
				},
			}),
		},
	};
})();
