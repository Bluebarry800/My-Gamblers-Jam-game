import kaplay from "https://unpkg.com/kaplay@latest/dist/kaplay.mjs";

const k = kaplay({
	width: 1280,
	height: 720,
	letterbox: true,
	touchToMouse: true,
	debug: true,
	buttons: {
		jump: {
			keyboard: ["space", "up"],
			mouse: "left",
		}
	}
});

export default k;