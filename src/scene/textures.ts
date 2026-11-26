import * as THREE from 'three';

// Deterministic pseudo-random so every frame renders the same world.
export function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a |= 0;
		a = (a + 0x6d2b79f5) | 0;
		let t = Math.imul(a ^ (a >>> 15), 1 | a);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function makeCanvas(w: number, h: number) {
	const c = document.createElement('canvas');
	c.width = w;
	c.height = h;
	return c;
}

/** Vertical sky gradient: bright blue top -> pale horizon. */
export function skyGradientTexture(): THREE.CanvasTexture {
	const c = makeCanvas(16, 512);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 0, 512);
	g.addColorStop(0, '#2F7FD0');
	g.addColorStop(0.55, '#6FB3E8');
	g.addColorStop(0.85, '#BFE3F7');
	g.addColorStop(1, '#D8EDFA');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 16, 512);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Grass ground: green gradient + speckle noise. */
export function grassTexture(): THREE.CanvasTexture {
	const c = makeCanvas(256, 256);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 256, 256);
	g.addColorStop(0, '#4CAF50');
	g.addColorStop(1, '#2E7D32');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 256, 256);
	const rnd = mulberry32(7);
	for (let i = 0; i < 2200; i++) {
		const v = rnd();
		ctx.fillStyle =
			v > 0.66 ? 'rgba(124,196,127,0.5)' : v > 0.33 ? 'rgba(27,94,32,0.45)' : 'rgba(76,175,80,0.4)';
		ctx.fillRect(rnd() * 256, rnd() * 256, 2, 2 + rnd() * 3);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Asphalt: dark grey with fine grain. */
export function asphaltTexture(): THREE.CanvasTexture {
	const c = makeCanvas(256, 256);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#3A3F44';
	ctx.fillRect(0, 0, 256, 256);
	const rnd = mulberry32(21);
	for (let i = 0; i < 2600; i++) {
		const v = rnd();
		ctx.fillStyle = v > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.16)';
		ctx.fillRect(rnd() * 256, rnd() * 256, 1.5, 1.5);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

export type TextTextureOptions = {
	bg?: string;
	lines: {text: string; size: number; color: string; y: number; bold?: boolean}[];
	w?: number;
	h?: number;
};

/** Generic text-on-board texture (signs, displays, plates). */
export function textTexture(opts: TextTextureOptions): THREE.CanvasTexture {
	const w = opts.w ?? 512;
	const h = opts.h ?? 384;
	const c = makeCanvas(w, h);
	const ctx = c.getContext('2d')!;
	if (opts.bg) {
		ctx.fillStyle = opts.bg;
		ctx.fillRect(0, 0, w, h);
	}
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	for (const line of opts.lines) {
		ctx.font = `${line.bold === false ? '' : '900 '} ${line.size}px Arial, sans-serif`;
		ctx.fillStyle = line.color;
		ctx.fillText(line.text, w / 2, line.y);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}

/** Giant road paint: white SLOW! letters, slightly worn. */
export function slowPaintTexture(): THREE.CanvasTexture {
	const c = makeCanvas(1024, 512);
	const ctx = c.getContext('2d')!;
	ctx.clearRect(0, 0, 1024, 512);
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.font = '900 210px Arial, sans-serif';
	ctx.fillStyle = 'rgba(255,255,255,0.96)';
	ctx.fillText('SLOW!', 512, 256);
	// worn specks
	const rnd = mulberry32(99);
	ctx.globalCompositeOperation = 'destination-out';
	for (let i = 0; i < 260; i++) {
		ctx.fillStyle = `rgba(0,0,0,${0.25 + rnd() * 0.5})`;
		ctx.fillRect(rnd() * 1024, rnd() * 512, 2 + rnd() * 8, 2 + rnd() * 5);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** The $2,000 check the good driver finds in his mailbox. */
export function checkTexture(): THREE.CanvasTexture {
	const c = makeCanvas(1024, 512);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#FFFFFF';
	ctx.fillRect(0, 0, 1024, 512);
	ctx.strokeStyle = '#1B7A2E';
	ctx.lineWidth = 10;
	ctx.strokeRect(14, 14, 996, 484);
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillStyle = '#111111';
	ctx.font = '900 54px Arial, sans-serif';
	ctx.fillText('CITY SPEED CAMERA FUND', 512, 86);
	ctx.font = '700 44px Arial, sans-serif';
	ctx.fillText('PAY TO THE GOOD DRIVER', 512, 168);
	ctx.fillStyle = '#1B7A2E';
	ctx.font = '900 150px Arial, sans-serif';
	ctx.fillText('$2,000', 512, 330);
	ctx.fillStyle = '#111111';
	ctx.font = '700 34px Arial, sans-serif';
	ctx.fillText('THANK YOU FOR DRIVING SLOW', 512, 448);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}

/** A green banknote with a $ in the middle (shared by all flying notes). */
export function banknoteTexture(): THREE.CanvasTexture {
	const c = makeCanvas(256, 128);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#2E7D32';
	ctx.fillRect(0, 0, 256, 128);
	ctx.strokeStyle = '#C8E6C9';
	ctx.lineWidth = 6;
	ctx.strokeRect(8, 8, 240, 112);
	ctx.fillStyle = '#FFFFFF';
	ctx.font = '900 72px Arial, sans-serif';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.fillText('$', 128, 68);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Fake code lines on the inventor's black tablet. */
export function codeTexture(): THREE.CanvasTexture {
	const c = makeCanvas(512, 640);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#101418';
	ctx.fillRect(0, 0, 512, 640);
	ctx.textAlign = 'left';
	ctx.textBaseline = 'middle';
	ctx.font = '700 34px monospace';
	const lines: {text: string; color: string}[] = [
		{text: 'if (speed < LIMIT) {', color: '#FFD54F'},
		{text: '  FLASH();', color: '#4FC3F7'},
		{text: '  LOTTERY.add(', color: '#81C784'},
		{text: '    plate);', color: '#81C784'},
		{text: '} else {', color: '#FFD54F'},
		{text: '  FINE.add(', color: '#EF9A9A'},
		{text: '    plate);', color: '#EF9A9A'},
		{text: '}', color: '#FFD54F'},
		{text: '// one rule', color: '#78909C'},
		{text: '// changed', color: '#78909C'},
	];
	lines.forEach((l, i) => {
		ctx.fillStyle = l.color;
		ctx.fillText(l.text, 36, 64 + i * 52);
	});
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}

/** TV screen: a green football field with white lines. */
export function tvTexture(): THREE.CanvasTexture {
	const c = makeCanvas(512, 288);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 0, 288);
	g.addColorStop(0, '#43A047');
	g.addColorStop(1, '#2E7D32');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 512, 288);
	ctx.strokeStyle = 'rgba(255,255,255,0.9)';
	ctx.lineWidth = 5;
	ctx.strokeRect(14, 14, 484, 260);
	ctx.beginPath();
	ctx.moveTo(256, 14);
	ctx.lineTo(256, 274);
	ctx.stroke();
	ctx.beginPath();
	ctx.arc(256, 144, 52, 0, Math.PI * 2);
	ctx.stroke();
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Green overhead highway sign. */
export function overheadTexture(): THREE.CanvasTexture {
	const c = makeCanvas(512, 256);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#1B7A2E';
	ctx.fillRect(0, 0, 512, 256);
	ctx.strokeStyle = '#FFFFFF';
	ctx.lineWidth = 8;
	ctx.strokeRect(10, 10, 492, 236);
	ctx.fillStyle = '#FFFFFF';
	ctx.textAlign = 'center';
	ctx.textBaseline = 'middle';
	ctx.font = '900 52px Arial, sans-serif';
	ctx.fillText('SPEED LIMIT', 256, 78);
	ctx.font = '900 110px Arial, sans-serif';
	ctx.fillText('55', 256, 178);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	tex.anisotropy = 4;
	return tex;
}

/** Vertical gradient (walls / skies): never a flat solid colour. */
export function gradientTexture(top: string, bottom: string): THREE.CanvasTexture {
	const c = makeCanvas(16, 512);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 0, 512);
	g.addColorStop(0, top);
	g.addColorStop(1, bottom);
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 16, 512);
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Warm wooden planks. */
export function woodTexture(): THREE.CanvasTexture {
	const c = makeCanvas(256, 256);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#8D5A2B';
	ctx.fillRect(0, 0, 256, 256);
	const rnd = mulberry32(31);
	for (let p = 0; p < 4; p++) {
		ctx.fillStyle = p % 2 === 0 ? '#7A4A22' : '#9C6B33';
		ctx.fillRect(0, p * 64, 256, 62);
		for (let i = 0; i < 26; i++) {
			ctx.fillStyle = `rgba(60,35,10,${0.12 + rnd() * 0.2})`;
			ctx.fillRect(rnd() * 256, p * 64 + rnd() * 62, 20 + rnd() * 60, 1.5);
		}
		ctx.fillStyle = '#5D3A17';
		ctx.fillRect(0, p * 64, 256, 2);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Red brick wall. */
export function brickTexture(): THREE.CanvasTexture {
	const c = makeCanvas(256, 256);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#E8DCC8';
	ctx.fillRect(0, 0, 256, 256);
	const rnd = mulberry32(77);
	const rows = 8;
	for (let r = 0; r < rows; r++) {
		const off = r % 2 === 0 ? 0 : 32;
		for (let x = -1; x < 5; x++) {
			const v = rnd();
			ctx.fillStyle =
				v > 0.66 ? '#B03A2E' : v > 0.33 ? '#A93226' : '#922B21';
			ctx.fillRect(x * 64 + off + 2, r * 32 + 2, 60, 28);
		}
	}
	const tex = new THREE.CanvasTexture(c);
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Stylised globe: blue oceans, green land blobs, white ice caps. */
export function globeTexture(): THREE.CanvasTexture {
	const c = makeCanvas(512, 256);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 0, 256);
	g.addColorStop(0, '#1E88E5');
	g.addColorStop(1, '#0D47A1');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 512, 256);
	ctx.fillStyle = '#FFFFFF';
	ctx.fillRect(0, 0, 512, 18);
	ctx.fillRect(0, 238, 512, 18);
	ctx.fillStyle = '#43A047';
	const blobs: [number, number, number, number][] = [
		[60, 90, 70, 55],
		[150, 60, 55, 40],
		[250, 110, 80, 60],
		[360, 70, 60, 45],
		[430, 130, 55, 40],
		[300, 180, 45, 30],
	];
	for (const [x, y, w, h] of blobs) {
		ctx.beginPath();
		ctx.ellipse(x, y, w / 2, h / 2, 0.4, 0, Math.PI * 2);
		ctx.fill();
	}
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

/** Night skyline: dark blue with lit windows (Times Square backdrop). */
export function nightTexture(): THREE.CanvasTexture {
	const c = makeCanvas(512, 256);
	const ctx = c.getContext('2d')!;
	const g = ctx.createLinearGradient(0, 0, 0, 256);
	g.addColorStop(0, '#0D1B3E');
	g.addColorStop(1, '#1A237E');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 512, 256);
	const rnd = mulberry32(11);
	for (let i = 0; i < 90; i++) {
		ctx.fillStyle = `rgba(255,255,255,${0.4 + rnd() * 0.6})`;
		ctx.fillRect(rnd() * 512, rnd() * 120, 2, 2);
	}
	const tex = new THREE.CanvasTexture(c);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}
export function towerTexture(): THREE.CanvasTexture {
	const c = makeCanvas(128, 256);
	const ctx = c.getContext('2d')!;
	ctx.fillStyle = '#93A5B5';
	ctx.fillRect(0, 0, 128, 256);
	const rnd = mulberry32(55);
	for (let y = 14; y < 244; y += 22) {
		for (let x = 12; x < 116; x += 24) {
			const lit = rnd() > 0.45;
			ctx.fillStyle = lit ? '#FFE082' : '#37474F';
			ctx.globalAlpha = lit ? 0.95 : 0.85;
			ctx.fillRect(x, y, 14, 14);
		}
	}
	ctx.globalAlpha = 1;
	const tex = new THREE.CanvasTexture(c);
	tex.wrapS = THREE.RepeatWrapping;
	tex.wrapT = THREE.RepeatWrapping;
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}
