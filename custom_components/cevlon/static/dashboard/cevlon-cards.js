// node_modules/@lit/reactive-element/css-tag.js
var o = globalThis, h = o.ShadowRoot && (o.ShadyCSS === void 0 || o.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, g = Symbol(), v = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== g) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (h && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = v.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && v.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, g), e = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, g), s = (e, t) => {
	if (h) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = o.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, c = h ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, 
// node_modules/@lit/reactive-element/reactive-element.js
{ is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, t = globalThis, n = t.trustedTypes, _ = n ? n.emptyScript : "", r = t.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), t.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), r?.({ ReactiveElement: C }), (t.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, D = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, O = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, A = "?" + k, j = `<${A}>`, M = document, N = () => M.createComment(""), ee = (e) => e === null || typeof e != "object" && typeof e != "function", te = Array.isArray, ne = "[ 	\n\f\r]", P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, re = /-->/g, ie = />/g, F = RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ae = /'/g, oe = /"/g, se = /^(?:script|style|textarea|title)$/i, ce = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), I = ce(1), L = ce(2), R = Symbol.for("lit-noChange"), z = Symbol.for("lit-nothing"), le = /* @__PURE__ */ new WeakMap(), B = M.createTreeWalker(M, 129);
function ue(e, t) {
	if (!te(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return D === void 0 ? t : D.createHTML(t);
}
var de = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = P;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === P ? c[1] === "!--" ? o = re : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = F) : (se.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = F) : o = ie : o === F ? c[0] === ">" ? (o = i ?? P, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? F : c[3] === "\"" ? oe : ae) : o === oe || o === ae ? o = F : o === re || o === ie ? o = P : (o = F, i = void 0);
		let d = o === F && e[t + 1].startsWith("/>") ? " " : "";
		a += o === P ? n + j : l >= 0 ? (r.push(s), n.slice(0, l) + O + n.slice(l) + k + d) : n + k + (l === -2 ? t : d);
	}
	return [ue(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, et = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = de(t, n);
		if (this.el = e.createElement(l, r), B.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = B.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(O)) {
					let t = u[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? it : r[1] === "?" ? at : r[1] === "@" ? ot : rt
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (se.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], N()), B.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], N());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === A) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(k, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += k.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = M.createElement("template");
		return n.innerHTML = e, n;
	}
};
function V(e, t, n = e, r) {
	if (t === R) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ee(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = V(e, i._$AS(e, t.values), i, r)), t;
}
var tt = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? M).importNode(t, !0);
		B.currentNode = r;
		let i = B.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new nt(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new st(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = B.nextNode(), a++);
		}
		return B.currentNode = M, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, nt = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = z, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = V(this, e, t), ee(e) ? e === z || e == null || e === "" ? (this._$AH !== z && this._$AR(), this._$AH = z) : e !== this._$AH && e !== R && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ((e) => te(e) || typeof e?.[Symbol.iterator] == "function")(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== z && ee(this._$AH) ? this._$AA.nextSibling.data = e : this.T(M.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = et.createElement(ue(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new tt(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = le.get(e.strings);
		return t === void 0 && le.set(e.strings, t = new et(e)), t;
	}
	k(t) {
		te(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(N()), this.O(N()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, rt = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = z, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = z;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = V(this, e, t, 0), (a = !ee(e) || e !== this._$AH && e !== R) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = V(this, r[n + o], t, o)) === R && (s = this._$AH[o]), a ||= !ee(s) || s !== this._$AH[o], s === z ? e = z : e !== z && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === z ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, it = class extends rt {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === z ? void 0 : e;
	}
}, at = class extends rt {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== z);
	}
}, ot = class extends rt {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = V(this, e, t, 0) ?? z) === R) return;
		let n = this._$AH, r = e === z && n !== z || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== z && (n === z || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, st = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		V(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(et, nt), (w.litHtmlVersions ??= []).push("3.3.3");
var ct = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new nt(t.insertBefore(N(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
lt = globalThis, H = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ct(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return R;
	}
};
H._$litElement$ = !0, H.finalized = !0, lt.litElementHydrateSupport?.({ LitElement: H }), (0, lt.litElementPolyfillSupport)?.({ LitElement: H }), (lt.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var ut = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, 
// node_modules/@lit/reactive-element/decorators/property.js
dt = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: x
}, en = (e = dt, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function tn(e) {
	return (t, n) => typeof n == "object" ? en(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function U(e) {
	return tn({
		...e,
		state: !0,
		attribute: !1
	});
}
// dashboard/src/ambient-chrome.ts
var nn = "smarthome-tv-kiosk-css", rn = "\n  app-header,\n  ha-top-app-bar-fixed,\n  .header,\n  sl-tab-group,\n  hui-sections-view::part(header),\n  notification-manager,\n  ha-toast,\n  mwc-snackbar,\n  ha-connection-status,\n  ha-notification-manager {\n    display: none !important;\n    height: 0 !important;\n    min-height: 0 !important;\n    max-height: 0 !important;\n    opacity: 0 !important;\n    visibility: hidden !important;\n    pointer-events: none !important;\n  }\n  body,\n  home-assistant {\n    background: oklch(0.11 0.02 260) !important;\n  }\n", an = "\n  :host {\n    --header-height: 0px !important;\n    --mdc-top-app-bar-height: 0px !important;\n  }\n  app-header,\n  ha-top-app-bar-fixed,\n  .header,\n  sl-tab-group,\n  hui-sections-view::part(header),\n  notification-manager,\n  ha-toast,\n  mwc-snackbar,\n  ha-connection-status,\n  ha-notification-manager {\n    display: none !important;\n    height: 0 !important;\n    min-height: 0 !important;\n    max-height: 0 !important;\n    opacity: 0 !important;\n    visibility: hidden !important;\n    pointer-events: none !important;\n  }\n  #view,\n  .view-container {\n    min-height: 100vh !important;\n    height: 100vh !important;\n    padding-top: 0 !important;\n    margin-top: 0 !important;\n  }\n  home-assistant,\n  home-assistant-main,\n  ha-panel-lovelace,\n  hui-root {\n    background: oklch(0.11 0.02 260) !important;\n  }\n", on = [
	"home-assistant",
	"home-assistant-main",
	"ha-panel-lovelace",
	"hui-root",
	"notification-manager",
	"ha-notification-manager"
], sn = /* @__PURE__ */ new Map(), cn = 0;
function W(e = typeof window < "u" ? window.location?.search ?? "" : "") {
	if (!e) return !1;
	try {
		let t = new URLSearchParams(e);
		return t.has("edit") ? t.get("edit") !== "0" : !1;
	} catch {
		return e.includes("edit=1");
	}
}
function ln(e) {
	return e.nodeType === 9;
}
function un(e) {
	return !!(e && e.nodeType === 11 && "host" in e);
}
function dn(e, t) {
	try {
		let n = e.querySelector(`#${nn}`);
		if (n && n.tagName.toLowerCase() === "style") {
			sn.set(e, n);
			return;
		}
		let r = ln(e), i = (r ? e : e.ownerDocument ?? document).createElement("style");
		i.id = nn, i.textContent = t;
		let a = r ? e.head ?? e.documentElement : e;
		if (!a) return;
		a.appendChild(i), sn.set(e, i);
	} catch {}
}
function er(e, t, n) {
	if (!(n > 8 || t.has(e))) {
		t.add(e), ln(e) ? dn(e, rn) : dn(e, an);
		for (let r of on) {
			let i;
			try {
				i = e.querySelectorAll(r);
			} catch {
				continue;
			}
			for (let e of Array.from(i)) e.shadowRoot && er(e.shadowRoot, t, n + 1);
		}
		for (let r of [
			"partial-panel-resolver",
			"ha-drawer",
			"hui-view"
		]) {
			let i;
			try {
				i = e.querySelectorAll(r);
			} catch {
				continue;
			}
			for (let e of Array.from(i)) e.shadowRoot && er(e.shadowRoot, t, n + 1);
		}
	}
}
function tr(e = document) {
	return W(e.defaultView?.location?.search ?? "") ? (rr(), !1) : (er(e, /* @__PURE__ */ new Set(), 0), !0);
}
function nr(e = document) {
	if (W(e.defaultView?.location?.search ?? "")) return () => {};
	cn += 1, tr(e);
	let t = 0, n = window.setInterval(() => {
		t += 1, W(e.defaultView?.location?.search ?? "") ? (rr(), window.clearInterval(n)) : (tr(e), t >= 12 && window.clearInterval(n));
	}, 500), r;
	typeof MutationObserver < "u" && e.body && ((r = new MutationObserver(() => {
		W(e.defaultView?.location?.search ?? "") || tr(e);
	})).observe(e.body, {
		childList: !0,
		subtree: !0
	}), window.setTimeout(() => r?.disconnect(), 1e4));
	let i = !1;
	return () => {
		i || (i = !0, window.clearInterval(n), r?.disconnect(), (cn = Math.max(0, cn - 1)) === 0 && rr());
	};
}
function rr() {
	for (let [, e] of sn) try {
		e.remove();
	} catch {}
	sn.clear();
	try {
		document.getElementById(nn)?.remove();
	} catch {}
}
// dashboard/src/ambient-live.ts
function ir(e) {
	if (!e) return !1;
	if (e.media_type === "video") return !0;
	let t = e.url.toLowerCase().split("?")[0];
	return t.endsWith(".mp4") || t.endsWith(".webm");
}
function ar(e, t, n, r = !1) {
	let i = Math.min(.95, Math.max(.08, e));
	if (r) return i;
	if (n) return Math.max(i, .62);
	if (t < 10) return i;
	let a = Math.max(i, .58), o = Math.min(1, (t - 10) / 20);
	return Number((i + (a - i) * o).toFixed(2));
}
// dashboard/src/ambient-privacy.ts
var or = /* @__PURE__ */ new Set(/* @__PURE__ */ "finance.banking.bank.money.payment.payments.wallet.crypto.depot.portfolio.moneymanager.trade_republic.traderepublic.finanz.finanzen.konto.rechnung.budget.transaction.transactions.transaktion.transaktionen.steuer.tax.salary.gehalt.payday".split(".")), sr = /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b/, cr = /\b(?:iban|bic|swift|sepa|giro(?:konto)?|tagesgeld|festgeld|sparkasse|volksbank|raiffeisenbank|commerzbank|deutsche\s+bank|postbank|dkb|n26|revolut|ing-?diba|consorsbank|comdirect|trade\s?republic|scalable\s?capital|moneymanager|paypal|klarna|visa|mastercard|amex|kreditkarte|ec-?karte|debitkarte|bankkarte|kontostand|saldo|depotwert|depot|aktien?|etfs?|dividende|umsatz|umsätze|umsaetze|abbuchung|lastschrift|überweisung|ueberweisung|gutschrift|einzahlung|auszahlung|gehalt|lohnabrechnung|kontoauszug|bankdaten|bankverbindung|banktermin|bankkonto|bank\s+account|credit\s+card|bank\s+transfer|tan-?code|finanz\w*|bank(?:ing|en|s)?|payment|transaction|transaktion|wealth_portfolio_hub|finance_banking_hub|finance_hub)\b/i, lr = /(?:€|\beur\b|\busd\b|\$).{0,24}\b(?:abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance)\b|\b(?:abgebucht|eingegangen|bezahlt|umsatz|saldo|kontostand|restbudget|überwiesen|ueberwiesen|transaction|spent|received|charged|paid|balance)\b.{0,24}(?:€|\beur\b|\busd\b|\$)/i, ur = /\b(?:fenster\s+offen|window\s+open|fensterkontakt|window\s+contact|lüftung\s+aktiv|lueftung\s+aktiv|offenes?\s+fenster|open\s+window)\b/i, dr = /\b(?:window|fenster)\b/i;
function ei(e, t) {
	for (let e of [
		t?.topic,
		t?.badge,
		t?.category,
		t?.source
	]) {
		let t = String(e ?? "").trim().toLowerCase();
		if (t) {
			if (or.has(t)) return !0;
			for (let e of or) if (e.length >= 4 && t.includes(e)) return !0;
		}
	}
	let n = String(e ?? "").trim();
	return n ? sr.test(n.toUpperCase()) || cr.test(n) ? !0 : lr.test(n) : !1;
}
function ti(e) {
	return ei([
		e.id,
		e.title,
		e.subtitle,
		e.message,
		e.qr_url
	].filter(Boolean).join(" "), {
		badge: e.badge,
		category: e.category,
		source: e.source
	}) ? !0 : function(e) {
		let t = String(e.title ?? "").trim();
		if (t.length > 0 && dr.test(t.replace(/_/g, " "))) return !0;
		let n = `${t} ${e.subtitle ?? ""} ${e.message ?? ""}`.trim();
		return n.length > 0 && ur.test(n);
	}(e);
}
// dashboard/src/ambient-icons.ts
var ni = {
	energy: L`<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />`,
	light: L`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" />`,
	transit: L`<rect width="16" height="16" x="4" y="3" rx="2" /><path d="M4 11h16" /><path d="M12 3v8" /><path d="m8 19-2 3" /><path d="m18 22-2-3" /><circle cx="8" cy="15" r=".7" /><circle cx="16" cy="15" r=".7" />`,
	media: L`<path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />`,
	warning: L`<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4" /><path d="M12 17h.01" />`,
	calendar: L`<path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />`,
	news: L`<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" /><path d="M18 14h-8" /><path d="M15 18h-5" /><path d="M10 6h8v4h-8V6Z" />`,
	timer: L`<line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" />`,
	camera: L`<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" /><circle cx="12" cy="13" r="3" />`,
	bot: L`<path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" />`,
	check: L`<circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />`,
	bell: L`<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />`,
	droplet: L`<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />`,
	sparkles: L`<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />`,
	sun: L`<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />`,
	moon: L`<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />`,
	"cloud-sun": L`<path d="M12 2v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="M20 12h2" /><path d="m19.07 4.93-1.41 1.41" /><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" /><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" />`,
	cloud: L`<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />`,
	fog: L`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 17H7" /><path d="M17 21H9" />`,
	rain: L`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 14v6" /><path d="M8 14v6" /><path d="M12 16v6" />`,
	pouring: L`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="m9.2 22 3-7" /><path d="m9 13-3 7" /><path d="m17 13-3 7" />`,
	snow: L`<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M8 15h.01" /><path d="M8 19h.01" /><path d="M12 17h.01" /><path d="M12 21h.01" /><path d="M16 15h.01" /><path d="M16 19h.01" />`,
	thunder: L`<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" /><path d="m13 12-3 5h4l-3 5" />`,
	wind: L`<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" /><path d="M9.6 4.6A2 2 0 1 1 11 8H2" /><path d="M12.6 19.4A2 2 0 1 0 14 16H2" />`,
	"arrow-right": L`<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />`
};
function G(e, t = "") {
	return L`<svg class=${t ? `ico ico-${e} ${t}` : `ico ico-${e}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ni[e]}</svg>`;
}
function ri(e) {
	let t = (e ?? "").trim().toLowerCase();
	return t ? t.includes("clear-night") || t.includes("🌙") ? "moon" : t.includes("lightning") || t.includes("thunder") || t.includes("⛈") ? "thunder" : t.includes("pouring") || t.includes("heavy rain") ? "pouring" : t.includes("snow") || t.includes("hail") || t.includes("sleet") || t.includes("🌨") ? "snow" : t.includes("rain") || t.includes("🌧") ? "rain" : t.includes("fog") || t.includes("mist") || t.includes("🌫") ? "fog" : t.includes("wind") || t.includes("💨") ? "wind" : t.includes("partly") || t.includes("⛅") || t.includes("🌤") ? "cloud-sun" : t.includes("cloud") || t.includes("☁") ? "cloud" : t.includes("sun") || t.includes("clear") || t.includes("☀") ? "sun" : "cloud-sun" : "cloud-sun";
}
var ii = /^(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]+)\s*/u;
function ai(e) {
	let t = (e ?? "").trim(), n = "default", r = "sparkles";
	t.startsWith("⚡") ? r = n = "energy" : t.startsWith("💡") ? r = n = "light" : t.startsWith("🚆") || t.startsWith("→") ? r = n = "transit" : t.startsWith("🎵") || t.startsWith("🎬") ? r = n = "media" : t.startsWith("🤖") ? r = n = "bot" : t.startsWith("✅") ? r = n = "check" : (t.startsWith("⏱") || t.startsWith("🍳")) && (r = n = "timer");
	let i = t.replace(ii, "").trim().replace(/^→\s*/, "").trim();
	if (n === "default" && (/^\d+(?:[.,]\d+)?\s*(?:W|kW)$/i.test(i) ? r = n = "energy" : /\b(?:licht|lichter|light|lights)\b/i.test(i) ? r = n = "light" : /\b(?:min|ausfall|cancelled)\b/i.test(i) && (i.includes(":") || i.includes("·")) ? r = n = "transit" : /^AGY\b/i.test(i) && (r = n = "check")), n === "transit") {
		let e = /\b(?:ausfall|cancelled)\b/i.test(i), t = i.match(/\(\+(\d+)\)/), a = t ? `+${t[1]}` : void 0, o = i.replace(/\s*\(\+\d+\)/, "").replace(/\s*·\s*(?:Ausfall|Cancelled)/i, "").trim(), s = o.split(/\s*(?:·|:)\s*/).map((e) => e.trim()).filter(Boolean);
		return s.length >= 2 ? {
			kind: n,
			icon: r,
			label: `${s[0]} · ${s.slice(1).join(" · ")}`,
			target: s[0],
			eta: s.slice(1).join(" · "),
			delayBadge: a,
			cancelled: e
		} : {
			kind: n,
			icon: r,
			label: o,
			delayBadge: a,
			cancelled: e
		};
	}
	return {
		kind: n,
		icon: r,
		label: i || t
	};
}
// dashboard/src/ambient-live-icons.ts
function oi(e, t) {
	return "";
}
// dashboard/src/qr-encoder.ts
var si = {
	1: {
		size: 21,
		totalData: 16,
		ecPerBlock: 10,
		blocks: [16],
		align: []
	},
	2: {
		size: 25,
		totalData: 28,
		ecPerBlock: 16,
		blocks: [28],
		align: [6, 18]
	},
	3: {
		size: 29,
		totalData: 44,
		ecPerBlock: 26,
		blocks: [44],
		align: [6, 22]
	},
	4: {
		size: 33,
		totalData: 64,
		ecPerBlock: 18,
		blocks: [32, 32],
		align: [6, 26]
	},
	5: {
		size: 37,
		totalData: 86,
		ecPerBlock: 24,
		blocks: [43, 43],
		align: [6, 30]
	},
	6: {
		size: 41,
		totalData: 108,
		ecPerBlock: 16,
		blocks: [
			27,
			27,
			27,
			27
		],
		align: [6, 34]
	},
	7: {
		size: 45,
		totalData: 124,
		ecPerBlock: 18,
		blocks: [
			31,
			31,
			31,
			31
		],
		align: [
			6,
			22,
			38
		]
	},
	8: {
		size: 49,
		totalData: 154,
		ecPerBlock: 22,
		blocks: [
			38,
			38,
			39,
			39
		],
		align: [
			6,
			24,
			42
		]
	},
	9: {
		size: 53,
		totalData: 182,
		ecPerBlock: 22,
		blocks: [
			36,
			36,
			36,
			37,
			37
		],
		align: [
			6,
			26,
			46
		]
	},
	10: {
		size: 57,
		totalData: 216,
		ecPerBlock: 26,
		blocks: [
			43,
			43,
			43,
			43,
			44
		],
		align: [
			6,
			28,
			50
		]
	}
}, ci = [
	21522,
	20773,
	24188,
	23371,
	17913,
	16590,
	20375,
	19104
], li = {
	7: 31892,
	8: 34236,
	9: 39577,
	10: 42195
}, K = /* @__PURE__ */ new Uint8Array(512), ui = /* @__PURE__ */ new Uint8Array(256);
{
	let e = 1;
	for (let t = 0; t < 255; t++) K[t] = e, ui[e] = t, (e <<= 1) & 256 && (e ^= 285);
	for (let e = 255; e < 512; e++) K[e] = K[e - 255];
}
function di(e, t) {
	return e === 0 || t === 0 ? 0 : K[ui[e] + ui[t]];
}
function ea(e, t) {
	let n = function(e) {
		let t = new Uint8Array([1]);
		for (let n = 0; n < e; n++) {
			let e = new Uint8Array(t.length + 1), r = K[n];
			for (let n = 0; n < t.length; n++) e[n] ^= t[n], e[n + 1] ^= di(t[n], r);
			t = e;
		}
		return t;
	}(t), r = new Uint8Array(t);
	for (let i of e) {
		let e = i ^ r[0];
		r.copyWithin(0, 1), r[t - 1] = 0;
		for (let i = 0; i < t; i++) r[i] ^= di(n[i + 1], e);
	}
	return r;
}
function ta(e, t) {
	let n = e.length, r = ci[t];
	for (let t = 0; t <= 5; t++) e[8][t] = r >>> t & 1;
	e[8][7] = r >>> 6 & 1, e[8][8] = r >>> 7 & 1, e[7][8] = r >>> 8 & 1;
	for (let t = 9; t < 15; t++) e[14 - t][8] = r >>> t & 1;
	for (let t = 0; t < 7; t++) e[n - 1 - t][8] = r >>> t & 1;
	for (let t = 7; t < 15; t++) e[8][n - 15 + t] = r >>> t & 1;
}
function na(e, t, n) {
	switch (e) {
		case 0: return (t + n) % 2 == 0;
		case 1: return t % 2 == 0;
		case 2: return n % 3 == 0;
		case 3: return (t + n) % 3 == 0;
		case 4: return (Math.floor(t / 2) + Math.floor(n / 3)) % 2 == 0;
		case 5: return t * n % 2 + t * n % 3 == 0;
		case 6: return (t * n % 2 + t * n % 3) % 2 == 0;
		default: return ((t + n) % 2 + t * n % 3) % 2 == 0;
	}
}
function ra(e) {
	let t = e.length, n = 0;
	for (let r = 0; r < t; r++) {
		let i = 1;
		for (let a = 1; a < t; a++) e[r][a] === e[r][a - 1] ? i++ : (i >= 5 && (n += 3 + (i - 5)), i = 1);
		i >= 5 && (n += 3 + (i - 5));
	}
	for (let r = 0; r < t; r++) {
		let i = 1;
		for (let a = 1; a < t; a++) e[a][r] === e[a - 1][r] ? i++ : (i >= 5 && (n += 3 + (i - 5)), i = 1);
		i >= 5 && (n += 3 + (i - 5));
	}
	return n;
}
function ia(e) {
	let t = new TextEncoder().encode(e), n = function(e) {
		for (let t = 1; t <= 10; t++) {
			let n = t >= 10 ? 20 : 12;
			if (e <= Math.floor((si[t].totalData * 8 - n) / 8)) return t;
		}
		return 0;
	}(t.length);
	if (n === 0) return "";
	let r = function(e, t) {
		let n = si[t], r = [], i = (e, t) => {
			for (let n = t - 1; n >= 0; n--) r.push(e >>> n & 1);
		};
		i(4, 4), i(e.length, t >= 10 ? 16 : 8);
		for (let t of e) i(t, 8);
		let a = n.totalData * 8;
		for (let e = 0; e < 4 && r.length < a; e++) r.push(0);
		for (; r.length % 8 != 0;) r.push(0);
		let o = new Uint8Array(n.totalData), s = r.length / 8;
		for (let e = 0; e < s; e++) {
			let t = 0;
			for (let n = 0; n < 8; n++) t = t << 1 | r[e * 8 + n];
			o[e] = t;
		}
		let c = [236, 17];
		for (let e = s, t = 0; e < n.totalData; e++, t = t + 1 & 1) o[e] = c[t];
		let l = [], u = [], d = 0;
		for (let e of n.blocks) {
			let t = o.subarray(d, d + e);
			l.push(t), u.push(ea(t, n.ecPerBlock)), d += e;
		}
		let f = [], p = Math.max(...n.blocks);
		for (let e = 0; e < p; e++) for (let t of l) e < t.length && f.push(t[e]);
		for (let e = 0; e < n.ecPerBlock; e++) for (let t of u) f.push(t[e]);
		return new Uint8Array(f);
	}(t, n), { grid: i, reserved: a } = function(e) {
		let { size: t, align: n } = si[e], r = Array.from({ length: t }, () => new Int8Array(t)), i = Array.from({ length: t }, () => Array(t).fill(!1)), a = (e, n, a) => {
			e < 0 || n < 0 || e >= t || n >= t || (r[e][n] = +!!a, i[e][n] = !0);
		}, o = (e, n) => {
			for (let r = -1; r <= 7; r++) for (let i = -1; i <= 7; i++) {
				let o = e + r, s = n + i;
				o < 0 || s < 0 || o >= t || s >= t || a(o, s, r >= 0 && r <= 6 && i >= 0 && i <= 6 && (r === 0 || r === 6 || i === 0 || i === 6 || r >= 2 && r <= 4 && i >= 2 && i <= 4));
			}
		};
		o(0, 0), o(0, t - 7), o(t - 7, 0);
		for (let e = 8; e < t - 8; e++) a(6, e, e % 2 == 0), a(e, 6, e % 2 == 0);
		for (let e of n) for (let r of n) if (!(e <= 8 && r <= 8 || e <= 8 && r >= t - 9 || e >= t - 9 && r <= 8)) for (let t = -2; t <= 2; t++) for (let n = -2; n <= 2; n++) {
			let i = Math.max(Math.abs(t), Math.abs(n)) !== 1;
			a(e + t, r + n, i);
		}
		a(t - 8, 8, !0);
		for (let e = 0; e <= 8; e++) e !== 6 && (i[8][e] = !0, i[e][8] = !0);
		for (let e = 0; e < 8; e++) i[8][t - 1 - e] = !0;
		for (let e = 0; e < 7; e++) i[t - 1 - e][8] = !0;
		if (e >= 7) {
			let n = li[e];
			for (let e = 0; e < 18; e++) {
				let r = (n >>> e & 1) == 1, i = Math.floor(e / 3), o = e % 3;
				a(i, t - 11 + o, r), a(t - 11 + o, i, r);
			}
		}
		return {
			grid: r,
			reserved: i
		};
	}(n);
	{
		let e = i, t = a, n = e.length, o = 0, s = r.length * 8, c = !0;
		for (let i = n - 1; i >= 1; i -= 2) {
			i === 6 && (i = 5);
			for (let a = 0; a < n; a++) {
				let l = c ? n - 1 - a : a;
				for (let n = 0; n < 2; n++) {
					let a = i - n;
					if (t[l][a]) continue;
					let c = !1;
					o < s && (c = (r[o >>> 3] >>> 7 - (o & 7) & 1) == 1, o++), e[l][a] = +!!c;
				}
			}
			c = !c;
		}
	}
	let o = i.length, s = 1e400, c = i;
	for (let e = 0; e < 8; e++) {
		let t = i.map((e) => Int8Array.from(e));
		for (let n = 0; n < o; n++) for (let r = 0; r < o; r++) !a[n][r] && na(e, n, r) && (t[n][r] ^= 1);
		ta(t, e);
		let n = ra(t);
		n < s && (s = n, c = t);
	}
	let l = o + 4, u = [];
	for (let e = 0; e < o; e++) for (let t = 0; t < o; t++) c[e][t] && u.push(`M${t + 2},${e + 2}h1v1h-1z`);
	let d = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${l}" shape-rendering="crispEdges"><rect width="${l}" height="${l}" fill="#fff"/><path d="${u.join("")}" fill="#000"/></svg>`;
	return `data:image/svg+xml;utf8,${encodeURIComponent(d)}`;
}
// dashboard/src/ambient-scenarios.ts
var q = [
	"ambient",
	"media",
	"morning",
	"night-clock",
	"energy",
	"news"
], aa = {
	ambient: "AMBIENT",
	media: "MEDIA PLAYBACK",
	morning: "MORNING",
	"night-clock": "NIGHT CLOCK",
	energy: "ENERGY",
	news: "NEWS & BRIEFING"
}, oa = {
	ambient: "AMBIENT",
	media: "MEDIA PLAYBACK",
	morning: "MORGEN & PENDELN",
	"night-clock": "NACHTUHR",
	energy: "ENERGIE & HAUS",
	news: "NEWS & BRIEFING"
}, sa = 3e5;
function ca(e) {
	let t = Math.max(0, Math.floor(e || 0)), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = (e) => String(e).padStart(2, "0");
	return n > 0 ? `${n}:${a(r)}:${a(i)}` : `${a(r)}:${a(i)}`;
}
var la = /* @__PURE__ */ new Map();
function ua(e, t) {
	let n = e.attributes ?? {}, r = typeof n.paused_at == "string" && n.paused_at || typeof n.media_position_updated_at == "string" && n.media_position_updated_at || e.last_changed || e.last_updated;
	if (!r) return !0;
	let i = Date.parse(r);
	return Number.isNaN(i) ? !0 : t - i <= sa;
}
function da(e, t) {
	let n = t.attributes ?? {}, r = String(n.media_title ?? n.friendly_name ?? e), i = typeof n.media_artist == "string" ? n.media_artist.trim() : "", a = [
		typeof n.media_series_title == "string" ? n.media_series_title.trim() : typeof n.series_title == "string" ? n.series_title.trim() : "",
		i,
		n.media_album_name
	].filter((e) => typeof e == "string" && e.trim().length > 0), o = Math.max(0, Math.floor(Number(n.media_duration ?? 0) || 0)), s = Math.max(0, Math.floor(Number(n.media_position ?? 0) || 0)), c = o > 0 ? Math.min(100, Math.max(0, s / o * 100)) : 0, l = typeof n.entity_picture == "string" && n.entity_picture.trim() ? n.entity_picture.trim() : typeof n.entity_picture_local == "string" && n.entity_picture_local.trim() ? n.entity_picture_local.trim() : void 0, u = typeof n.entity_picture_local == "string" && n.entity_picture_local.trim() ? n.entity_picture_local.trim() : l;
	return {
		entity_id: e,
		title: r,
		artist: i,
		subtitle: a.join(" • ") || String(n.app_name ?? n.friendly_name ?? ""),
		source: String(n.app_name ?? n.source ?? n.friendly_name ?? e.replace("media_player.", "")),
		state: t.state,
		picture: l,
		backdrop: u,
		progressPct: c,
		positionSec: s,
		durationSec: o
	};
}
function eo(e, t, n = [], r = Date.now()) {
	let i = /* @__PURE__ */ new Set(), a = [];
	for (let e of [...n, ...t]) {
		let t = typeof e == "string" ? e.trim() : "";
		t && !i.has(t) && (i.add(t), a.push(t));
	}
	if (!e?.states || !a.length) return null;
	let o = null;
	for (let t of a) {
		let n = e.states[t];
		if (n) {
			if (n.state === "playing") return da(t, n);
			n.state === "paused" && !o && ua(n, r) && (o = {
				id: t,
				st: n
			});
		}
	}
	return o ? da(o.id, o.st) : null;
}
function to(e, t = []) {
	if (!e?.states) return [];
	let n = new Set(t.map((e) => e.toLowerCase()));
	return Object.entries(e.states).filter(([t, r]) => !(!t.startsWith("light.") || r.state !== "on" || n.has(t.toLowerCase()) || function(e, t) {
		let n = e?.entities?.[t];
		return !!(n?.hidden || n?.hidden_by);
	}(e, t) || t.endsWith("_all") || t.includes("_segment_"))).map(([e, t]) => typeof t.attributes?.friendly_name == "string" ? t.attributes.friendly_name : e.replace("light.", ""));
}
var no = [
	"restmüll",
	"restmuell",
	"gelber sack",
	"gelbe tonne",
	"papier",
	"papiertonne",
	"biomüll",
	"biomuell",
	"biotonne",
	"müll",
	"muell",
	"abfuhr",
	"sperrmüll",
	"tonne",
	"trash",
	"waste",
	"recycling"
];
function ro(e) {
	let t = e.trim().toLowerCase();
	return no.some((e) => t.includes(e));
}
function J(e, t) {
	let n = new Date(e);
	return n.getFullYear() === t.getFullYear() && n.getMonth() === t.getMonth() && n.getDate() === t.getDate();
}
function io(e, t = !1, n = !1) {
	let r = e.trim();
	if (!r) return {
		label: "",
		isAllDay: t,
		sortMs: 2 ** 53 - 1
	};
	let i = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r), a = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/.exec(r);
	if (i) {
		let [, e, t, r] = i, a = new Date(Number(e), Number(t) - 1, Number(r)).getTime();
		return {
			label: n ? `${r}.${t}.${e}` : `${e}-${t}-${r}`,
			isAllDay: !0,
			sortMs: a
		};
	}
	if (a) {
		let [, e, r, i, o, s] = a, c = t || o === "00" && s === "00", l = new Date(Number(e), Number(r) - 1, Number(i), Number(o), Number(s)).getTime(), u = n ? `${i}.${r}.${e}` : `${e}-${r}-${i}`, d = n ? `${o}:${s} Uhr` : `${o}:${s}`;
		return {
			label: c ? u : `${u} · ${d}`,
			isAllDay: c,
			sortMs: l
		};
	}
	return {
		label: r,
		isAllDay: t,
		sortMs: 2 ** 53 - 1
	};
}
function ao(e, t, n = /* @__PURE__ */ new Date(), r = !1) {
	if (!e?.states || !t.length) return [];
	let i = new Date(n);
	i.setDate(n.getDate() + 1);
	let a = n.getHours(), o = [];
	for (let s of t) {
		let t = e.states[s], c = t?.attributes?.message;
		if (!t || t.state === "unknown" || t.state === "unavailable" || typeof c != "string" || !c.trim()) continue;
		let l = c.trim(), { label: u, isAllDay: d, sortMs: f } = io(typeof t.attributes?.start_time == "string" ? t.attributes.start_time : "", !!t.attributes?.all_day, r), p = ro(l);
		if (p && f !== 2 ** 53 - 1 && J(f, n) && a >= 9) continue;
		let m = typeof t.attributes?.description == "string" ? t.attributes.description.trim() : "", h = [typeof t.attributes?.location == "string" ? t.attributes.location.trim() : "", m].filter(Boolean).join(" · "), g = new Date(n.getFullYear(), n.getMonth(), n.getDate()), _ = new Date(g);
		_.setDate(g.getDate() + 1);
		let v = d && f !== 2 ** 53 - 1 ? J(f, g) ? r ? "Heute" : "Today" : J(f, _) ? r ? "Morgen" : "Tomorrow" : u : u, y = d ? r ? "KALENDER • GANZTÄGIG" : "CALENDAR • ALL DAY" : r ? "KALENDER" : "CALENDAR", b = [d ? `${v || (r ? "Heute" : "Today")} · ${r ? "Ganztägig" : "All day"}` : v || s.replace("calendar.", ""), h].filter(Boolean).join(" · "), x = "oklch(0.76 0.14 295)";
		p && f !== 2 ** 53 - 1 && J(f, n) && a < 9 ? (y = r ? "HEUTE FRÜH • ABFUHR" : "TODAY MORNING • PICKUP", b = r ? `Abholung heute Morgen · ${u}` : `Pickup this morning · ${u}`, x = "oklch(0.72 0.18 45)") : p && f !== 2 ** 53 - 1 && J(f, i) && a >= 17 && (y = r ? "MORGEN FRÜH • ABFUHR" : "TOMORROW • PICKUP", b = r ? `Tonne rausstellen · ${u}` : `Put bin out · ${u}`, x = "oklch(0.76 0.16 55)"), o.push({
			category: y,
			icon: "📅",
			title: l,
			subtitle: b,
			accent_hex: x,
			isAllDay: d,
			sortMs: f
		});
	}
	return o.sort((e, t) => e.isAllDay === t.isAllDay ? e.sortMs - t.sortMs : e.isAllDay ? 1 : -1), o;
}
// dashboard/src/ambient-warning.ts
var oo = [
	"So",
	"Mo",
	"Di",
	"Mi",
	"Do",
	"Fr",
	"Sa"
], so = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
], co = /* @__PURE__ */ new Set([
	"0",
	"none",
	"off",
	"level 0",
	"unknown",
	"unavailable",
	""
]);
function lo(e) {
	let t = Number(String(e ?? "").trim());
	return Number.isFinite(t) ? Math.max(0, Math.round(t)) : 0;
}
function uo(e) {
	if (!e) return null;
	let t = e instanceof Date ? e : new Date(String(e).trim());
	return Number.isNaN(t.getTime()) ? null : t;
}
function es(e) {
	return String(e).padStart(2, "0");
}
function Y(e) {
	return `${es(e.getHours())}:${es(e.getMinutes())}`;
}
function ts(e, t) {
	return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
}
function ns(e, t = 148) {
	let n = String(e ?? "").replace(/\s+/g, " ").trim();
	if (!n) return "";
	let r = n.indexOf(". ");
	if (r >= 28 && r <= t) return n.slice(0, r + 1);
	if (n.length <= t) return n;
	let i = n.slice(0, t - 1), a = i.lastIndexOf(" ");
	return `${(a > 40 ? i.slice(0, a) : i).replace(/[\s,;:-]+$/, "")}…`;
}
function rs(e) {
	return e >= 3 ? "#F87171" : e === 2 ? "#FB923C" : "#FBBF24";
}
function is(e, t, n, r = /* @__PURE__ */ new Date()) {
	if (!t || !e?.states) return { hasWarning: !1 };
	let i = e.states[t];
	if (!i || i.state === "unknown" || i.state === "unavailable") return { hasWarning: !1 };
	let a = i.attributes ?? {}, o = lo(a.warning_count), s = Math.max(o, 5), c = [];
	for (let e = 1; e <= s; e++) {
		let t = `warning_${e}_`, n = a[`warning_${e}`], r = n && typeof n == "object" ? n : {}, i = String(a[`${t}name`] ?? r.event ?? "").trim(), o = String(a[`${t}headline`] ?? r.headline ?? "").trim();
		if (!i && !o) continue;
		let s = a[`${t}level`] ?? r.level;
		c.push({
			name: i || o,
			headline: o || i,
			level: lo(s),
			start: a[`${t}start`] ?? r.start_time,
			end: a[`${t}end`] ?? r.end_time,
			description: a[`${t}description`] ?? r.description,
			color: String(a[`${t}color`] ?? "").trim(),
			params: a[`${t}parameters`]
		});
	}
	if (c.length > 0) {
		c.sort((e, t) => t.level === e.level ? (uo(e.start)?.getTime() ?? 2 ** 53 - 1) - (uo(t.start)?.getTime() ?? 2 ** 53 - 1) : t.level - e.level);
		let e = c[0], t = Math.max(c.length, o), i = function(e, t, n, r) {
			let i = uo(e), a = uo(t);
			if (!i && !a) return "";
			let o = r ? oo : so;
			if (i && a) return ts(i, n) && ts(a, n) ? `${Y(i)}–${Y(a)}` : ts(i, a) ? `${o[i.getDay()]} ${Y(i)}–${Y(a)}` : `${o[i.getDay()]} ${Y(i)}–${o[a.getDay()]} ${Y(a)}`;
			if (i) {
				let e = ts(i, n) ? "" : `${o[i.getDay()]} `;
				return `${r ? "ab" : "from"} ${e}${Y(i)}`;
			}
			let s = ts(a, n) ? "" : `${o[a.getDay()]} `;
			return `${r ? "bis" : "until"} ${s}${Y(a)}`;
		}(e.start, e.end, r, n), a = function(e) {
			if (!e || typeof e != "object") return "";
			let t = String(e.gusts ?? e.wind_gusts ?? "").trim();
			if (!t) return "";
			let n = t.match(/(\d+)\s*-\s*(\d+)\s*\[?\s*(km\/h|m\/s|kn)\s*\]?/i);
			return n ? `${n[1]}–${n[2]} ${n[3]}` : t.replace(/[[\]]/g, "").trim();
		}(e.params), s = ns(e.description), l = rs(e.level), u = [
			a,
			i,
			s
		].filter(Boolean).join(" · ");
		return {
			warning: e.name,
			hasWarning: !0,
			detail: {
				name: e.name,
				headline: e.headline,
				level: e.level,
				timeframe: i,
				gusts: a,
				description: s,
				color: e.color || l,
				accent_hex: l,
				count: t,
				extra_count: Math.max(0, t - 1),
				summary_line: u
			}
		};
	}
	let l = i.state.trim();
	if (co.has(l.toLowerCase())) return { hasWarning: !1 };
	let u = String(a.headline ?? "").trim(), d = ns(a.description), f = lo(a.level), p = l;
	if (/^\d+$/.test(l)) {
		let e = Number(l);
		if (e <= 0) return { hasWarning: !1 };
		f = Math.max(f, e), p = u || (n ? `Wetterwarnung (Stufe ${e})` : `Weather warning (Level ${e})`);
	}
	let m = Math.max(1, o), h = rs(f);
	return {
		warning: p,
		hasWarning: !0,
		detail: {
			name: p,
			headline: u || p,
			level: f,
			timeframe: "",
			gusts: "",
			description: d,
			color: h,
			accent_hex: h,
			count: m,
			extra_count: Math.max(0, m - 1),
			summary_line: d
		}
	};
}
// dashboard/src/ambient-snapshot.ts
var as = "faserf-ha-offline-change", os = "HA restarting / unreachable (last state)", X = [
	{
		url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=85",
		title: "Yosemite Valley Mist",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=85",
		title: "Alpine Peaks",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1511497584788-87676104235f?auto=format&fit=crop&w=1920&q=85",
		title: "Forest Morning Fog",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=85",
		title: "Highland Valley Glow",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85",
		title: "Tropical Sunset Horizon",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=85",
		title: "Orbital Earth Night",
		source: "NASA / Curated",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=85",
		title: "Starry Snow Peaks",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=85",
		title: "Metropolitan Twilight",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=85",
		title: "Mountain Lake Reflection",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=85",
		title: "Sunlit Deep Forest",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1920&q=85",
		title: "Rain Drops on Glass",
		source: "Curated 4K",
		media_type: "image"
	},
	{
		url: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1920&q=85",
		title: "Dramatic Storm Clouds",
		source: "Curated 4K",
		media_type: "image"
	}
], ss = {
	sunny: [
		"☀️",
		"Sonnig",
		"Sunny"
	],
	"clear-night": [
		"🌙",
		"Sternenklar",
		"Clear night"
	],
	clear: [
		"☀️",
		"Klar",
		"Clear"
	],
	partlycloudy: [
		"⛅",
		"Teilw. bewölkt",
		"Partly cloudy"
	],
	cloudy: [
		"☁️",
		"Bewölkt",
		"Cloudy"
	],
	fog: [
		"🌫️",
		"Nebel",
		"Fog"
	],
	rainy: [
		"🌧️",
		"Regen",
		"Rain"
	],
	pouring: [
		"🌧️",
		"Starkregen",
		"Heavy rain"
	],
	snowy: [
		"🌨️",
		"Schnee",
		"Snow"
	],
	"snowy-rainy": [
		"🌨️",
		"Schneeregen",
		"Sleet"
	],
	hail: [
		"🌨️",
		"Hagel",
		"Hail"
	],
	lightning: [
		"⛈️",
		"Gewitter",
		"Thunderstorm"
	],
	"lightning-rainy": [
		"⛈️",
		"Gewitter",
		"Thunderstorm"
	],
	windy: [
		"💨",
		"Windig",
		"Windy"
	],
	"windy-variant": [
		"💨",
		"Windig",
		"Windy"
	]
};
function cs(e) {
	let t = (e ?? "").trim().toLowerCase();
	return !t || t.startsWith("de");
}
function Z(e, t) {
	if (!t || !e?.states) return;
	let n = e.states[t];
	return n && n.state !== "unknown" && n.state !== "unavailable" ? n.state : void 0;
}
function ls(e, t) {
	let n = Z(e, t)?.toLowerCase();
	return n === "on" || n === "true" || n === "yes";
}
function us(e, t) {
	return e?.connected === !1 || t?.__faserfHaOffline === !0;
}
function ds(e = "") {
	if (!e) return !1;
	try {
		return new URLSearchParams(e).has("kiosk");
	} catch {
		return e.includes("kiosk");
	}
}
function ec(e) {
	return e?.length ? e.map((e) => typeof e == "string" ? {
		url: e,
		title: "",
		source: ""
	} : e).filter((e) => !!e.url) : [];
}
function tc(e) {
	if (e == null || typeof e == "boolean") return;
	let t = typeof e == "number" ? e : Number(String(e).trim().replace(",", "."));
	return Number.isFinite(t) ? Math.round(t) : void 0;
}
function nc(e, t, n, r, i = []) {
	var a;
	let o = typeof navigator < "u" ? navigator.language : void 0, s = cs(e.locale ?? t?.language ?? o), c = eo(t, e.media_entities ?? [], i, n.getTime()), { warning: l, hasWarning: u, detail: d } = function(e, t, n, r) {
		return is(e, t, n, r);
	}(t, e.warning_entity, s, n), f = e.power_entity ?? e.energy_entity, p = Z(t, f), m = f ? String(t?.states[f]?.attributes?.unit_of_measurement ?? "W") : "W", h = p !== void 0 && !Number.isNaN(Number(p)) ? Math.round(Number(p)) : null, { scenario: g, isAuto: _ } = (a = {
		manual: function(e, t, n) {
			if (n && n !== "auto") return n;
			let r = Z(t, e.mode_helper_entity);
			if (r && r !== "auto") return r;
			if (e.mode && e.mode !== "auto") return e.mode;
		}(e, t, r),
		hasMedia: c !== null,
		hasWarning: u,
		hour: n.getHours(),
		powerWatts: h ?? 0,
		layoutMode: e.layout_mode
	}).manual && a.manual !== "auto" && q.includes(a.manual) ? {
		scenario: a.manual,
		isAuto: !1
	} : a.layoutMode !== "auto_scenarios" || a.hasWarning ? {
		scenario: "ambient",
		isAuto: !0
	} : a.hasMedia ? {
		scenario: "media",
		isAuto: !0
	} : a.hour >= 23 || a.hour < 6 ? {
		scenario: "night-clock",
		isAuto: !0
	} : (a.appliancesCount ?? 0) > 0 || (a.powerWatts ?? 0) >= 1800 ? {
		scenario: "energy",
		isAuto: !0
	} : a.hour >= 6 && a.hour < 10 ? {
		scenario: "morning",
		isAuto: !0
	} : {
		scenario: "ambient",
		isAuto: !0
	}, v = e.weather_entity ? t?.states[e.weather_entity] : void 0, y;
	if (v && v.state !== "unknown" && v.state !== "unavailable") {
		let [t, n] = function(e, t) {
			let n = e ? ss[e] : void 0;
			return n ? [n[0], t ? n[1] : n[2]] : ["🌤️", e ?? ""];
		}(v.state, s), r = e.location_label ?? (typeof v.attributes?.friendly_name == "string" ? v.attributes.friendly_name : "");
		y = {
			temp: typeof v.attributes?.temperature == "number" || typeof v.attributes?.temperature == "string" ? v.attributes.temperature : void 0,
			state: v.state,
			condition: typeof v.attributes?.condition == "string" ? v.attributes.condition : void 0,
			icon: t,
			label: n,
			locationLabel: r
		};
	}
	let b = e.rain_entity ?? e.precipitation_entity, x = Z(t, b), S = b ? String(t?.states[b]?.attributes?.unit_of_measurement ?? "%") : "%", C = e.commute_entity ?? e.transit_entities?.[0], w = Z(t, C)?.trim(), T = C ? String(t?.states[C]?.attributes?.unit_of_measurement ?? "").trim() : "", E = function(e, t, n, r) {
		let i = tc(Z(e, n));
		if (i !== void 0) return Math.max(0, i);
		for (let n of [t, r]) {
			if (!n || !e?.states) continue;
			let t = e.states[n]?.attributes;
			if (!t) continue;
			for (let e of [
				"delay_minutes",
				"delayDeparture",
				"delay"
			]) {
				let n = tc(t[e]);
				if (n !== void 0) return Math.max(0, n);
			}
			let r = t.next_departures;
			if (Array.isArray(r) && r.length > 0 && r[0] && typeof r[0] == "object") {
				let e = r[0];
				for (let t of [
					"delay",
					"delayDeparture",
					"dep_delay"
				]) {
					let n = tc(e[t]);
					if (n !== void 0) return Math.max(0, n);
				}
			}
		}
		return 0;
	}(t, C, e.commute_delay_minutes_entity, e.commute_departures_entity), D = ls(t, e.commute_delay_entity) || E > 2, O = ls(t, e.commute_cancel_entity), k = (e.commute_target_label ?? e.commute_label ?? "").trim() || (s ? "Pendeln" : "Commute"), A;
	if (w !== void 0 || D || O) {
		let e = tc(w), t = e === void 0 ? w ? `${k} · ${w}${T ? ` ${T}` : ""}` : k : `${k} · ${e} min`, n = O ? `${t} · ${s ? "Ausfall" : "Cancelled"}` : E > 2 ? `${t} (+${E})` : t;
		A = {
			value: w ?? (O ? "Cancelled" : "Delayed"),
			unit: T,
			formatted: n,
			delayed: D,
			cancelled: O,
			delayMinutes: E
		};
	}
	let j = ao(t, e.calendar_entities ?? [], n, s), M = j[0], N = to(t, e.excluded_lights ?? []);
	return {
		weather: y,
		rain: x === void 0 ? void 0 : {
			value: x,
			unit: S
		},
		warning: l,
		warningDetail: d,
		hasWarning: u,
		commute: A,
		energy: p === void 0 ? void 0 : {
			value: p,
			unit: m,
			watts: h
		},
		media: c,
		calendar: M ? {
			title: M.title,
			startTime: M.subtitle
		} : void 0,
		calendarEvents: j,
		activeLights: N,
		lightsCount: N.length,
		scenario: g,
		isAuto: _,
		updatedAt: n.getTime()
	};
}
// dashboard/src/ambient-render.ts
function rc(e, t = !1, n = !1) {
	let r = e.state === "paused", i = r ? t ? "Pausiert" : "Paused" : t ? "Wiedergabe" : "Playing", a = e.durationSec > 0 || e.progressPct > 0, o = oi("media", n && !r);
	return I`
    <div class="media-hero ${r ? "is-paused" : "is-playing"}">
      ${e.picture ? I`<img class="media-art" src=${e.picture} alt=${e.title} />` : z}
      <div class="media-meta">
        <div class="media-badges">
          <span class="media-src"><span class=${o}>${G("media")}</span> ${e.source}</span>
          <span class="media-status ${r ? "paused" : "playing"}">
            <span class="status-dot"></span>${i}
          </span>
        </div>
        <div class="media-title">${e.title}</div>
        ${e.subtitle ? I`<div class="media-sub">${e.subtitle}</div>` : z}
        ${a ? I`
              <div class="media-progress">
                <div class="progress-wrap">
                  <div class="progress-fill" style=${`width:${e.progressPct}%`}></div>
                </div>
                ${e.durationSec > 0 ? I`
                      <div class="progress-times">
                        <span>${ca(e.positionSec)}</span>
                        <span>${ca(e.durationSec)}</span>
                      </div>
                    ` : z}
              </div>
            ` : z}
      </div>
    </div>
  `;
}
function ic(e, t, n = !1) {
	let r = e.energy ? e.energy.watts !== null && e.energy.unit === "W" ? `${e.energy.watts} W` : `${e.energy.value} ${e.energy.unit}`.trim() : "—", i = t ? e.lightsCount === 1 ? "aktive Lampe" : "aktive Lampen" : e.lightsCount === 1 ? "active light" : "active lights";
	return I`
    <div class="energy-grid">
      <div class="card" style="border-color:rgba(52,211,153,.45)">
        <div class="cat cat-row" style="color:var(--ambient-ok)"><span class=${oi("energy", n)}>${G("energy")}</span> ${t ? "ENERGIE LIVE" : "ENERGY LIVE"}</div>
        <div class="power-big">${r}</div>
        <div class="csub">${e.lightsCount} ${i}</div>
      </div>
      <div class="card" style="border-color:rgba(251,191,36,.4)">
        <div class="cat cat-row" style="color:var(--ambient-warn)">
          <span class=${oi("light", n)}>${G("light")}</span> ${t ? "AKTIVE LICHTER & GERÄTE" : "ACTIVE LIGHTS & DEVICES"}
        </div>
        <div class="list-pills">
          ${e.activeLights.length ? e.activeLights.slice(0, 10).map((e) => I`<span class="chip">${e}</span>`) : I`<span class="csub">
                ${t ? "Alle Lichter sind ausgeschaltet." : "All lights are turned off."}
              </span>`}
        </div>
      </div>
    </div>
  `;
}
// dashboard/src/ambient-spatial.ts
var ac = "faserf-spatial-depth-change", 
// dashboard/src/ambient-spatial-styles.ts
oc = e`
  .stage[data-spatial="subtle"] {
    --sp-amp: var(--spatial-intensity, 1);
    --sp-sway: calc(1.5deg * var(--sp-amp));
    --sp-cover: calc(2.5deg * var(--sp-amp));
    --sp-drift: calc(10px * var(--sp-amp));
    --sp-shadow-card: var(
      --faserf-shadow-spatial-card,
      0 2px 6px oklch(0 0 0 / 0.2),
      0 14px 34px oklch(0 0 0 / 0.34),
      inset 0 1px 0 oklch(1 0 0 / 0.16)
    );
    --sp-shadow-hero: var(
      --faserf-shadow-spatial-hero,
      0 4px 12px oklch(0 0 0 / 0.28),
      0 24px 60px oklch(0 0 0 / 0.46),
      inset 0 1px 0 oklch(1 0 0 / 0.2)
    );
    perspective: var(--faserf-spatial-perspective, 1200px);
  }
  .stage[data-spatial="cinema"] {
    --sp-amp: var(--spatial-intensity, 1);
    --sp-sway: calc(2.4deg * var(--sp-amp));
    --sp-cover: calc(4.5deg * var(--sp-amp));
    --sp-drift: calc(18px * var(--sp-amp));
    --sp-shadow-card: 0 3px 10px oklch(0 0 0 / 0.28), 0 20px 48px oklch(0 0 0 / 0.46), inset 0 1px 0 oklch(1 0 0 / 0.22);
    --sp-shadow-hero: 0 6px 18px oklch(0 0 0 / 0.36), 0 30px 72px oklch(0 0 0 / 0.56), inset 0 1px 0 oklch(1 0 0 / 0.26);
    perspective: var(--faserf-spatial-perspective, 1200px);
  }
  .stage[data-spatial="off"] {
    --sp-amp: 0;
    --sp-sway: 0deg;
    --sp-cover: 0deg;
    --sp-drift: 0px;
  }

  /* Layer 0: Subtle opposing backdrop drift paired harmoniously with Ken Burns */
  .stage[data-spatial="subtle"] .bg.kb,
  .stage[data-spatial="cinema"] .bg.kb {
    animation: sp-bg-kb-drift var(--faserf-spatial-drift-duration, 34s) ease-in-out infinite alternate;
  }
  @keyframes sp-bg-kb-drift {
    0% { transform: scale(1.03) translate3d(calc(var(--sp-drift) * -1), calc(var(--sp-drift) * -0.45), 0); }
    50% { transform: scale(1.06) translate3d(0, calc(var(--sp-drift) * 0.35), 0); }
    100% { transform: scale(1.08) translate3d(var(--sp-drift), calc(var(--sp-drift) * -0.25), 0); }
  }

  /* Layer 1: Atmospheric depth halo & floating typography dual shadows */
  .stage[data-spatial="subtle"] .vignette::after,
  .stage[data-spatial="cinema"] .vignette::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 78% 58% at 50% 18%,
      oklch(0.75 0.08 235 / calc(0.11 * var(--sp-amp))),
      transparent 70%
    );
    pointer-events: none;
  }
  .stage[data-spatial="subtle"] .clock,
  .stage[data-spatial="cinema"] .clock {
    text-shadow: 0 3px 10px oklch(0 0 0 / 0.42), 0 14px 36px oklch(0 0 0 / 0.62);
  }
  .stage[data-spatial="subtle"] .w-main,
  .stage[data-spatial="cinema"] .w-main {
    text-shadow: 0 2px 8px oklch(0 0 0 / 0.42), 0 10px 26px oklch(0 0 0 / 0.56);
  }

  /* Layer 2: Crisp, flat floating glass cards & KPI pills (no 3D card wobble) */
  .stage[data-spatial="subtle"] .card,
  .stage[data-spatial="cinema"] .card {
    position: relative;
    overflow: hidden;
    box-shadow: var(--sp-shadow-card);
  }
  .stage[data-spatial="subtle"] .card::before,
  .stage[data-spatial="cinema"] .card::before,
  .stage[data-spatial="subtle"] .media-hero::before,
  .stage[data-spatial="cinema"] .media-hero::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: linear-gradient(165deg, oklch(1 0 0 / 0.12) 0%, oklch(1 0 0 / 0.02) 26%, transparent 52%);
    pointer-events: none;
  }
  .stage[data-spatial="subtle"] .kpi,
  .stage[data-spatial="cinema"] .kpi,
  .stage[data-spatial="subtle"] .chip,
  .stage[data-spatial="cinema"] .chip,
  .stage[data-spatial="subtle"] .pill,
  .stage[data-spatial="cinema"] .pill {
    box-shadow: 0 2px 6px oklch(0 0 0 / 0.18), 0 8px 20px oklch(0 0 0 / 0.24), inset 0 1px 0 oklch(1 0 0 / 0.12);
  }

  /* Layer 3: Media-Hero stage (level, crisp, subtle depth shadow) */
  .stage[data-spatial="subtle"] .media-hero,
  .stage[data-spatial="cinema"] .media-hero {
    position: relative;
    box-shadow: var(--sp-shadow-hero);
  }
  .stage[data-spatial="subtle"] .media-art,
  .stage[data-spatial="cinema"] .media-art {
    box-shadow:
      0 8px 20px oklch(0 0 0 / 0.45),
      0 22px 48px oklch(0 0 0 / 0.62),
      0 12px 32px oklch(0.68 0.16 285 / calc(0.28 * var(--sp-amp)));
  }

  @media (prefers-reduced-motion: reduce) {
    .stage[data-spatial] .bg.kb,
    .stage[data-spatial] .card,
    .stage[data-spatial] .media-hero,
    .stage[data-spatial] .media-art {
      animation: none !important;
      transform: none !important;
    }
  }
`, 
// dashboard/src/ambient-styles.ts
sc = e`
  :host {
    display: block;
    color: var(--ambient-fg, oklch(0.985 0.005 250));
    font-family: var(--faserf-font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
    overflow: hidden;
    background: var(--ambient-bg, oklch(0.11 0.02 260));
    --ambient-bg: oklch(0.11 0.02 260);
    --ambient-fg: oklch(0.985 0.005 250);
    --ambient-fg-muted: oklch(0.86 0.015 255);
    --ambient-surface: oklch(0.17 0.025 260 / 0.46);
    --ambient-border: oklch(1 0 0 / 0.14);
    --ambient-accent: var(--faserf-info, oklch(0.75 0.14 235));
    --ambient-ok: var(--faserf-ok, oklch(0.76 0.15 160));
    --ambient-warn: var(--faserf-warn, oklch(0.82 0.15 80));
    --ambient-media: oklch(0.76 0.14 295);
    --ambient-pure-white: oklch(1 0 0);
    --ambient-pure-black: oklch(0 0 0);
  }
  :host([panel]),
  :host(.kiosk) {
    position: fixed;
    inset: 0;
    z-index: 9;
    width: 100vw;
    height: 100vh;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 360px;
    overflow: hidden;
    background: var(--ambient-bg);
  }
  :host([panel]) .stage,
  :host(.kiosk) .stage {
    min-height: 100vh;
  }
  .bg {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0;
    transition: opacity 1.4s ease-in-out;
    will-change: transform, opacity;
  }
  .bg.show { opacity: 1; }
  .bg-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; transition: opacity 1.2s ease-in-out; }
  .bg.kb { animation: kb 34s linear infinite alternate; }
  .live-icon { display: inline-block; }
  .bg.dim-art {
    filter: blur(8px) brightness(0.58) saturate(1.15);
    transform: scale(1.06);
  }
  @keyframes kb {
    from { transform: scale(1); }
    to { transform: scale(1.06); }
  }
  .vignette {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(2, 6, 23, 0.44) 0%, rgba(2, 6, 23, 0.14) 42%, rgba(2, 6, 23, 0.66) 100%);
    pointer-events: none;
  }
  .vignette.night {
    background: radial-gradient(circle at 50% 45%, rgba(2, 6, 23, 0.55) 0%, rgba(2, 6, 23, 0.92) 85%);
  }
  .dim {
    position: absolute;
    inset: 0;
    background: var(--ambient-pure-black);
    pointer-events: none;
    transition: opacity 1s ease;
  }
  .content {
    position: relative;
    z-index: 2;
    height: 100%;
    box-sizing: border-box;
    padding: 2.6rem 3.4rem 1.8rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1rem;
    transition: transform 2s ease-in-out;
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 2rem;
  }
  .badge-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-bottom: 0.55rem;
  }
  .mode-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.72rem;
    letter-spacing: 0.1em;
    font-weight: 700;
    text-transform: uppercase;
    color: rgba(226, 232, 240, 0.85);
    background: rgba(15, 23, 42, 0.17);
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 999px;
    padding: 0.22rem 0.7rem;
    backdrop-filter: blur(10px);
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .offline-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.22rem 0.75rem;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.74);
    border: 1px solid rgba(251, 191, 36, 0.45);
    color: var(--ambient-warn);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    backdrop-filter: blur(10px);
  }
  .offline-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: var(--ambient-warn);
    box-shadow: 0 0 8px rgba(251, 191, 36, 0.8);
    animation: pulse-dot 2s ease-in-out infinite;
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; }
  }
  .clock-wrap {
    display: flex;
    align-items: baseline;
    gap: 0.25rem;
    line-height: 0.94;
    font-variant-numeric: tabular-nums;
  }
  .clock {
    font-size: clamp(4.2rem, 8.2vw, 7.2rem);
    font-weight: 700;
    letter-spacing: -0.04em;
    text-shadow: 0 4px 22px rgba(0, 0, 0, 0.55);
  }
  .clock.hero {
    font-size: clamp(6rem, 13vw, 11rem);
    font-weight: 300;
    letter-spacing: -0.05em;
  }
  .sec {
    font-size: clamp(1.8rem, 3vw, 2.8rem);
    font-weight: 500;
    color: rgba(203, 213, 225, 0.85);
  }
  .date {
    font-size: clamp(1.15rem, 1.9vw, 1.65rem);
    color: rgba(226, 232, 240, 0.92);
    margin-top: 0.4rem;
    font-weight: 500;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  }
  .weather { text-align: right; max-width: 46%; }
  .w-main {
    font-size: clamp(2rem, 3.6vw, 3.1rem);
    font-weight: 700;
    text-shadow: 0 4px 18px rgba(0, 0, 0, 0.55);
  }
  .w-sub {
    font-size: clamp(0.96rem, 1.35vw, 1.2rem);
    color: rgba(226, 232, 240, 0.9);
    margin-top: 0.2rem;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.45rem;
    margin-top: 0.55rem;
  }
  .chip {
    background: rgba(24, 28, 36, 0.50);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 0.34rem 0.78rem;
    border-radius: 999px;
    font-size: 0.94rem;
    color: var(--ambient-fg);
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.45);
  }
  .warn {
    background: rgba(185, 28, 28, 0.76);
    border-color: rgba(248, 113, 113, 0.78);
    color: var(--ambient-pure-white);
    font-weight: 700;
  }
  .mid {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    align-items: center;
    margin: auto 0 0.25rem;
  }
  .pill {
    background: rgba(11, 17, 32, 0.18);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(56, 189, 248, 0.26);
    border-radius: 14px;
    padding: 0.7rem 1.25rem;
    font-size: clamp(1rem, 1.45vw, 1.22rem);
    font-weight: 600;
    color: var(--ambient-fg);
    max-width: 48vw;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .pill.media { border-color: rgba(167, 139, 250, 0.55); }
  .pill.energy { border-color: rgba(52, 211, 153, 0.5); }
  .pill.alert {
    border-color: rgba(251, 191, 36, 0.65);
    background: rgba(120, 53, 15, 0.52);
  }
  .pill.alert.critical {
    border-color: rgba(248, 113, 113, 0.78);
    background: rgba(127, 29, 29, 0.62);
  }
  .mid + .insights { margin-top: 0; }
  .card {
    position: relative;
    overflow: hidden;
    background: linear-gradient(155deg, rgba(24, 28, 36, 0.56), rgba(18, 21, 28, 0.44));
    backdrop-filter: blur(18px) saturate(1.12);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 24px;
    padding: 1.1rem 1.4rem;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }
  .card.urgent { background: linear-gradient(155deg, rgba(69, 10, 10, 0.42), rgba(28, 12, 18, 0.30)); border-color: rgba(248, 113, 113, 0.45); }
  .snap-thumb { width: 92px; height: 68px; border-radius: 10px; object-fit: cover; flex-shrink: 0; border: 1px solid rgba(255, 255, 255, 0.18); }
  .live-track { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgba(255, 255, 255, 0.1); }
  .live-fill { height: 100%; background: var(--ambient-accent); transition: width 0.6s ease; }
  .rot-dots { display: flex; gap: 5px; margin-top: 0.45rem; align-items: center; }
  .rot-dot { width: 5px; height: 4px; border-radius: 999px; background: rgba(255, 255, 255, 0.28); }
  .rot-dot.active { width: 14px; background: var(--ambient-accent); }
  .card-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .card-body { flex: 1; min-width: 0; }
  .qr-box {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
  }
  .qr-img {
    width: 68px;
    height: 68px;
    border-radius: 8px;
    background: var(--ambient-pure-white);
    padding: 2px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    image-rendering: pixelated;
  }
  .qr-lbl {
    font-size: 0.62rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: rgba(226, 232, 240, 0.72);
    font-weight: 700;
  }
  .cat {
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    font-weight: 800;
    text-transform: uppercase;
    font-family: inherit;
  }
  .ctitle {
    font-size: clamp(1.12rem, 1.65vw, 1.5rem);
    font-weight: 700;
    margin: 0.35rem 0 0.3rem;
    color: var(--ambient-pure-white);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .csub {
    font-size: clamp(0.9rem, 1.15vw, 1.06rem);
    color: rgba(226, 232, 240, 0.88);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .media-hero {
    display: flex;
    align-items: center;
    gap: 2.4rem;
    margin: auto 0;
    background: rgba(11, 17, 32, 0.34);
    backdrop-filter: blur(18px);
    border: 1.2px solid rgba(167, 139, 250, 0.48);
    border-radius: 26px;
    padding: 2rem 2.4rem;
    max-width: 82vw;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
  }
  .media-hero.is-paused {
    border-color: rgba(251, 191, 36, 0.45);
  }
  .media-art {
    width: clamp(150px, 16vw, 230px);
    height: clamp(150px, 21vw, 290px);
    border-radius: 18px;
    object-fit: cover;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.62);
    flex-shrink: 0;
  }
  .media-meta { flex: 1; min-width: 0; }
  .media-badges {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: 0.6rem;
  }
  .media-src {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--ambient-media);
    background: rgba(167, 139, 250, 0.16);
    border: 1px solid rgba(167, 139, 250, 0.35);
    border-radius: 999px;
    padding: 0.24rem 0.78rem;
    font-weight: 700;
  }
  .media-status {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-weight: 700;
    border-radius: 999px;
    padding: 0.24rem 0.78rem;
    border: 1px solid rgba(255, 255, 255, 0.16);
  }
  .media-status.playing {
    color: var(--ambient-ok);
    background: rgba(52, 211, 153, 0.16);
    border-color: rgba(52, 211, 153, 0.4);
  }
  .media-status.paused {
    color: var(--ambient-warn);
    background: rgba(251, 191, 36, 0.16);
    border-color: rgba(251, 191, 36, 0.42);
  }
  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: currentColor;
  }
  .media-title {
    font-size: clamp(1.7rem, 3vw, 2.7rem);
    font-weight: 800;
    color: var(--ambient-pure-white);
    line-height: 1.12;
  }
  .media-sub {
    font-size: clamp(1.05rem, 1.5vw, 1.38rem);
    color: var(--ambient-fg-muted);
    margin-top: 0.45rem;
  }
  .media-progress { margin-top: 1.2rem; }
  .progress-wrap {
    height: 7px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--ambient-accent), var(--ambient-media));
    border-radius: 999px;
    transition: width 1s linear;
  }
  .progress-times {
    display: flex;
    justify-content: space-between;
    margin-top: 0.42rem;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
    color: var(--ambient-fg-muted);
    font-weight: 600;
  }
  .night-center { margin: auto; text-align: center; }
  .energy-grid {
    display: grid;
    grid-template-columns: 1.1fr 1.6fr;
    gap: 1.4rem;
    margin: auto 0;
  }
  .power-big {
    font-size: clamp(3rem, 5.8vw, 5rem);
    font-weight: 800;
    color: var(--ambient-ok);
    line-height: 1;
    margin: 0.5rem 0;
  }
  .list-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.7rem;
  }
  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .kpi-groups {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
  }
  .kpis {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    align-items: center;
  }
  .kpi {
    background: rgba(11, 17, 32, 0.16);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 11px;
    padding: 0.4rem 0.85rem;
    font-size: 0.98rem;
    font-weight: 600;
    color: var(--ambient-fg);
    white-space: nowrap;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
  }
  .kpi.pinned {
    border-color: rgba(56, 189, 248, 0.26);
    background: rgba(11, 17, 32, 0.20);
  }
  .credit {
    font-size: 0.8rem;
    color: rgba(226, 232, 240, 0.72);
    white-space: nowrap;
    text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
  }
  @media (max-width: 900px) {
    .content { padding: 1.4rem; }
    .energy-grid { grid-template-columns: 1fr; }
    .weather { max-width: 100%; text-align: left; }
    .chips { justify-content: flex-start; }
    .top, .media-hero { flex-direction: column; max-width: 100%; }
  }
`, 
// dashboard/src/ambient-ui-styles.ts
cc = e`
  .insights {
    display: flex;
    flex-wrap: nowrap;
    align-items: stretch;
    justify-content: flex-start;
    gap: 1rem;
    margin-top: auto;
    margin-bottom: 0.45rem;
  }
  .insights:not(.split) > .card {
    width: fit-content;
    min-width: 340px;
    max-width: min(52%, 680px);
  }
  .insights.split {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }
  .ico {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
    vertical-align: -0.14em;
    display: inline-block;
  }
  .ico-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.36rem;
  }
  .w-main {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.42rem;
  }
  .w-main .ico {
    width: 0.88em;
    height: 0.88em;
    color: rgba(254, 240, 138, 0.94);
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.45));
  }
  .w-main .ico-cloud,
  .w-main .ico-cloud-sun,
  .w-main .ico-fog,
  .w-main .ico-wind { color: rgba(226, 232, 240, 0.94); }
  .w-main .ico-rain,
  .w-main .ico-pouring,
  .w-main .ico-snow { color: rgba(125, 211, 252, 0.95); }
  .w-main .ico-thunder { color: rgba(253, 224, 71, 0.95); }
  .w-main .ico-moon { color: rgba(199, 210, 254, 0.95); }
  .w-sub {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.3rem;
    flex-wrap: wrap;
  }
  .w-rain {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }
  .w-rain .ico {
    width: 0.95em;
    height: 0.95em;
    color: rgba(125, 211, 252, 0.92);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 0.32rem;
  }
  .chip.warn .ico {
    width: 0.98em;
    height: 0.98em;
    color: #fecaca;
  }
  .cat-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem;
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    font-weight: 800;
    text-transform: uppercase;
  }
  .cat-row .ico {
    width: 1.05em;
    height: 1.05em;
  }
  .meta-tag {
    display: inline-flex;
    align-items: center;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 0.14rem 0.48rem;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.10);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: rgba(248, 250, 252, 0.92);
  }
  .meta-tag.lvl-high {
    background: rgba(239, 68, 68, 0.26);
    border-color: rgba(248, 113, 113, 0.55);
    color: #fee2e2;
  }
  .kpi {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    font-variant-numeric: tabular-nums;
  }
  .kpi .ico {
    width: 1.02em;
    height: 1.02em;
    opacity: 0.94;
  }
  .kpi-energy .ico { color: #34d399; }
  .kpi-light .ico { color: #fbbf24; }
  .kpi-transit .ico { color: #38bdf8; }
  .kpi-media .ico { color: #a78bfa; }
  .kpi-check .ico { color: #34d399; }
  .kpi-bot .ico { color: #60a5fa; }
  .kpi-sep { opacity: 0.5; margin: 0 0.06rem; }
  .kpi-delay {
    font-size: 0.78em;
    font-weight: 700;
    padding: 0.08rem 0.36rem;
    border-radius: 6px;
    background: rgba(245, 158, 11, 0.22);
    border: 1px solid rgba(251, 191, 36, 0.45);
    color: #fde68a;
  }
  .kpi-delay.cancelled {
    background: rgba(239, 68, 68, 0.25);
    border-color: rgba(248, 113, 113, 0.55);
    color: #fecaca;
  }
  .media-src .ico {
    width: 1em;
    height: 1em;
  }
  .pill .ico {
    width: 1em;
    height: 1em;
  }
  @media (max-width: 900px) {
    .insights,
    .insights.split {
      display: grid;
      grid-template-columns: 1fr;
    }
    .insights:not(.split) > .card {
      width: auto;
      min-width: 0;
      max-width: 100%;
    }
  }
`;
// \0@oxc-project+runtime@0.164.0/helpers/esm/decorate.js
function Q(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// dashboard/src/ambient-card.ts
var lc, uc = "smarthome_tv_ambient_v1", dc = "faserf-ambient-ready", $ = (lc = class extends H {
	constructor(...e) {
		super(...e), this.panel = !1, this._cfg = {}, this._settings = {}, this._now = /* @__PURE__ */ new Date(), this._offline = !1, this._bgIdx = 0, this._showingA = !0, this._urlA = X[0].url, this._urlB = "", this._deckIdx = 0, this._shift = {
			x: 0,
			y: 0
		}, this._integrationMediaEntities = [], this._snapshotWallpapers = [], this._manualPauseUntilMs = 0, this._timers = [], this._loadedOnce = !1, this._legacyPayloadUnsupported = !1, this._loadedWallpapers = /* @__PURE__ */ new Set(), this._failedVideoUrls = /* @__PURE__ */ new Set(), this._sessionStartedMs = Date.now(), this._wallpaperReady = !1, this._readyDispatched = !1, this._onOfflineChange = (e) => {
			this._offline = e.detail?.offline ?? us(this.hass, window);
		}, this._onSpatialChange = (e) => {
			this._spatialBridge = e.detail ?? window.__faserfSpatialDepth;
		}, this._onStepEvent = (e) => {
			this._stepSpotlight(e.detail?.dir ?? 1);
		}, this._onKeyDown = (e) => {
			if (e.key === "ArrowRight") e.preventDefault(), this._stepSpotlight(1);
			else if (e.key === "ArrowLeft") e.preventDefault(), this._stepSpotlight(-1);
			else if (e.key === "Enter") {
				let t = this._serverSnapshot?.spotlight_stage?.primary_card;
				t?.id && (t.kind === "notification" || t.kind === "camera_alert") && (e.preventDefault(), this.hass?.callWS({
					type: "cevlon/ambient_action",
					action: "dismiss",
					id: t.id
				}));
			}
		}, this._onCycle = (e) => {
			let t = e.detail?.dir ?? 1, n = this._manualScenario && q.includes(this._manualScenario) ? q.indexOf(this._manualScenario) : -1;
			this._manualScenario = q[(n + t + q.length) % q.length];
		};
	}
	_stepSpotlight(e) {
		this._deckIdx = Math.max(0, this._deckIdx + e), this._manualPauseUntilMs = Date.now() + 2e4;
	}
	setConfig(e) {
		this._cfg = { ...e ?? {} }, this._bgIdx = 0;
		let t = this._pool();
		t[0]?.url && (this._urlA = t[0].url, this._showingA = !0, this._ensureWallpaperLoaded(this._urlA)), this._resetDynamicTimers();
	}
	getCardSize() {
		return this._isKiosk() ? 10 : 6;
	}
	connectedCallback() {
		super.connectedCallback(), this._offline = us(this.hass, window), this._hydrateCache(), this._syncKioskClass(), this._shouldHideChrome() && (this._releaseChrome = nr(document)), window.addEventListener(as, this._onOfflineChange), window.addEventListener(ac, this._onSpatialChange), window.__faserfSpatialDepth && (this._spatialBridge = window.__faserfSpatialDepth), window.addEventListener("smarthome-tv-cycle-scenario", this._onCycle), window.addEventListener("hermes-tv-cycle-scenario", this._onCycle), window.addEventListener("faserf-ambient-step", this._onStepEvent), window.addEventListener("keydown", this._onKeyDown), this._timers.push(window.setInterval(() => {
			this._now = /* @__PURE__ */ new Date();
		}, 1e3), window.setInterval(() => {
			Date.now() < this._manualPauseUntilMs || (this._deckIdx += 1);
		}, 18e3), window.setInterval(() => {
			(this._payload?.settings?.oled_shift ?? !0) && (this._shift = {
				x: Math.round((Math.random() - .5) * 10),
				y: Math.round((Math.random() - .5) * 6)
			});
		}, 6e4)), this._resetDynamicTimers(), this._ensureWallpaperLoaded(this._urlA), this.hass && !this._loadedOnce && this._fetchPayload();
	}
	disconnectedCallback() {
		super.disconnectedCallback(), window.removeEventListener(as, this._onOfflineChange), window.removeEventListener(ac, this._onSpatialChange), window.removeEventListener("smarthome-tv-cycle-scenario", this._onCycle), window.removeEventListener("hermes-tv-cycle-scenario", this._onCycle), window.removeEventListener("faserf-ambient-step", this._onStepEvent), window.removeEventListener("keydown", this._onKeyDown), this._timers.forEach((e) => window.clearInterval(e)), this._timers = [], this._clearDynamicTimers(), this._releaseChrome?.(), this._releaseChrome = void 0;
	}
	updated(e) {
		super.updated(e), this._syncKioskClass(), e.has("hass") && this.hass && !this._loadedOnce && !this._isOffline() && this._fetchPayload(), e.has("panel") && (this._shouldHideChrome() && !this._releaseChrome ? this._releaseChrome = nr(document) : !this._shouldHideChrome() && this._releaseChrome && (this._releaseChrome(), this._releaseChrome = void 0));
		let t = this._showingA ? this._urlA : this._urlB;
		t && this._ensureWallpaperLoaded(t), this._maybeMarkReady();
	}
	willUpdate(e) {
		super.willUpdate(e);
		let t = !this._isOffline() && this.hass ? this.hass : void 0;
		(t || !this._lastSnapshot) && (this._lastSnapshot = nc(this._cfg, t, this._now, this._manualScenario, this._integrationMediaEntities), t && this._persistCache());
	}
	_isKiosk() {
		let e = typeof window < "u" ? window.location?.search ?? "" : "";
		return this.panel || ds(e) || function(e) {
			let t = e, n = 0;
			for (; t && n < 16;) {
				if (t.nodeType === 1) {
					let e = t.tagName.toLowerCase();
					if (e === "hui-panel-view") return !0;
					if (e === "hui-sections-view" || e === "hui-masonry-view") return !1;
				}
				let e = t.getRootNode?.();
				t = un(e) ? e.host : t.parentNode, n += 1;
			}
			return !1;
		}(this);
	}
	_shouldHideChrome() {
		return !W(typeof window < "u" ? window.location?.search ?? "" : "") && this._isKiosk();
	}
	_syncKioskClass() {
		let e = this._isKiosk() && !W(window.location?.search ?? "");
		this.classList.toggle("kiosk", e);
	}
	_isOffline() {
		return this._offline || us(this.hass, window);
	}
	_dimOpacity() {
		if (this._cfg.dim_level !== void 0) {
			let e = Number(this._cfg.dim_level);
			if (!Number.isNaN(e)) return Math.min(.95, Math.max(0, e > 1 ? e / 100 : e));
		}
		return this._settings.dim_level === void 0 ? this._payload?.settings?.dim_percent === void 0 ? .14 : Math.min(.65, Math.max(.08, this._payload.settings.dim_percent / 100)) * .42 : Math.min(.95, Math.max(0, Number(this._settings.dim_level) || 0));
	}
	_pool() {
		let e = function(e, t, n, r) {
			let i = /* @__PURE__ */ new Set(), a = [], o = (e) => {
				let t = e?.url?.trim();
				t && !i.has(t) && (i.add(t), a.push({
					...e,
					url: t
				}));
			};
			for (let t of ec(e)) o(t);
			t && o({
				url: t,
				title: "",
				source: "Custom"
			});
			for (let e of n ?? []) o(e);
			for (let e of r ?? []) o(e);
			if (a.length < 2) for (let e of X) o(e);
			return a.length > 0 ? a : X;
		}(this._cfg.wallpapers, this._settings.custom_url, this._snapshotWallpapers, this._payload?.wallpapers);
		return this._isLiveTimedOut() || this._settings.wallpaper_type !== "live" ? function(e) {
			let t = e.filter((e) => !ir(e));
			return t.length ? t : e;
		}(e) : e;
	}
	_isLiveTimedOut() {
		let e = Number(this._settings.live_wallpaper_timeout_minutes ?? 15);
		return e > 0 && Date.now() - this._sessionStartedMs >= e * 6e4;
	}
	_clearDynamicTimers() {
		this._refreshTimer !== void 0 && window.clearInterval(this._refreshTimer), this._wallpaperTimer !== void 0 && window.clearInterval(this._wallpaperTimer), this._refreshTimer = this._wallpaperTimer = void 0, this._activeRefreshSec = this._activeWpSec = void 0;
	}
	_resetDynamicTimers() {
		if (!this.isConnected) return this._clearDynamicTimers();
		let e = Math.max(10, Number(this._cfg.refresh_sec ?? 45) || 45);
		(this._refreshTimer === void 0 || e !== this._activeRefreshSec) && (this._refreshTimer !== void 0 && window.clearInterval(this._refreshTimer), this._activeRefreshSec = e, this._refreshTimer = window.setInterval(() => !this._isOffline() && void this._fetchPayload(), e * 1e3));
		let t = Math.max(10, Number(this._cfg.wallpaper_interval_sec ?? this._settings.interval_seconds ?? this._payload?.settings?.interval_seconds ?? 60) || 60);
		(this._wallpaperTimer === void 0 || t !== this._activeWpSec) && (this._wallpaperTimer !== void 0 && window.clearInterval(this._wallpaperTimer), this._activeWpSec = t, this._wallpaperTimer = window.setInterval(() => this._rotateWallpaper(), t * 1e3));
	}
	_preload(e) {
		if (!e || typeof Image > "u") return;
		let t = new Image();
		t.onload = () => {
			this._loadedWallpapers.add(e);
		}, t.src = e;
	}
	_ensureWallpaperLoaded(e) {
		if (!e) return;
		if (this._loadedWallpapers.has(e) || typeof Image > "u") {
			this._wallpaperReady = !0, this._maybeMarkReady();
			return;
		}
		let t = new Image(), n = () => {
			this._loadedWallpapers.add(e), this._wallpaperReady = !0, this._maybeMarkReady();
		};
		t.onload = n, t.onerror = n, t.src = e, t.complete && n();
	}
	_maybeMarkReady() {
		!this._readyDispatched && this._wallpaperReady && this._lastSnapshot && (this._readyDispatched = !0, typeof window < "u" && (window.__faserfAmbientReady = !0, window.dispatchEvent(new CustomEvent(dc, { detail: {
			scenario: this._lastSnapshot.scenario,
			hasMedia: !!this._lastSnapshot.media
		} }))));
	}
	_rotateWallpaper() {
		let e = this._pool();
		if (e.length <= 1) return;
		this._bgIdx = (this._bgIdx + 1) % e.length;
		let t = e[this._bgIdx].url;
		this._preload(e[(this._bgIdx + 1) % e.length].url), this._showingA ? this._urlB = t : this._urlA = t, this._showingA = !this._showingA;
	}
	_hydrateCache() {
		try {
			let e = window.localStorage.getItem(uc);
			if (!e) return;
			let t = JSON.parse(e);
			t.settings && (this._settings = t.settings), t.payload?.ok && (this._payload = t.payload, t.payload.wallpapers?.[0]?.url && (this._urlA = t.payload.wallpapers[0].url), t.payload.wallpapers?.[1]?.url && this._preload(t.payload.wallpapers[1].url)), t.snapshot && !this._lastSnapshot && (this._lastSnapshot = t.snapshot), t.snapshotWallpapers?.length && (this._snapshotWallpapers = t.snapshotWallpapers), Array.isArray(t.mediaEntities) && (this._integrationMediaEntities = t.mediaEntities);
		} catch {}
	}
	_persistCache() {
		try {
			window.localStorage.setItem(uc, JSON.stringify({
				payload: this._payload,
				settings: this._settings,
				snapshot: this._lastSnapshot,
				snapshotWallpapers: this._snapshotWallpapers,
				mediaEntities: this._integrationMediaEntities
			}));
		} catch {}
	}
	async _fetchPayload() {
		if (!this.hass || this._isOffline()) return;
		this._loadedOnce = !0;
		let e = !1;
		try {
			let t = await this.hass.callWS({ type: "cevlon/ambient_snapshot" });
			t?.ok && (e = !0, this._serverSnapshot = t, t.settings && (this._settings = t.settings, this._integrationMediaEntities = [...t.settings.primary_media_player ? [t.settings.primary_media_player] : [], ...t.settings.linked_media_players ?? []], this._resetDynamicTimers()), t.wallpapers?.length && (this._snapshotWallpapers = t.wallpapers, this._urlA && this._urlA !== X[0].url || (this._urlA = t.wallpapers[0].url, this._ensureWallpaperLoaded(this._urlA))));
		} catch {}
		if (!e) try {
			let e = await this.hass.callWS({ type: "cevlon/ambient_config" });
			e?.settings && (this._settings = e.settings, this._resetDynamicTimers());
		} catch {}
		if (!this._legacyPayloadUnsupported) try {
			let e = await this.hass.callWS({ type: "hermes_agent/tv_screensaver" });
			if (e?.ok) {
				this._payload = e;
				let t = e.wallpapers?.[0]?.url;
				t && (!this._urlA || this._urlA === X[0].url) && (this._urlA = t), e.wallpapers?.[1]?.url && this._preload(e.wallpapers[1].url);
			}
		} catch (e) {
			e?.code === "unknown_command" && (this._legacyPayloadUnsupported = !0);
		}
		this._persistCache();
	}
	render() {
		let e = this._cfg.force_locale || this._settings.force_locale, t = e === "de" || e === "en" ? e : this._cfg.locale || this.hass?.language || (typeof navigator < "u" ? navigator.language : "") || "en", n = cs(t), r = (this._cfg.time_format ?? this._settings.time_format) === "12h", i = this._lastSnapshot ?? nc(this._cfg, this.hass, this._now, this._manualScenario, this._integrationMediaEntities), a = this._cfg.show_seconds ?? this._settings.show_seconds ?? this._payload?.settings?.show_seconds ?? !1, o = this._settings.show_weather ?? this._payload?.settings?.show_weather ?? !0, s = this._settings.show_energy ?? this._payload?.settings?.show_smarthome ?? !0, c = this._settings.show_media ?? this._payload?.settings?.show_media ?? !0, l = this._cfg.wallpaper_motion ?? this._settings.wallpaper_motion ?? !0, u = this._pool(), d = u[this._bgIdx % u.length], f = (Date.now() - this._sessionStartedMs) / 6e4, p = typeof document < "u" && document.hidden, m = function(e, t, n, r, i) {
			return !e || !t || n || i || !ir(e) ? !1 : !r.has(e.url);
		}(d, this._settings.wallpaper_type === "live", this._isLiveTimedOut(), this._failedVideoUrls, p), h = typeof window < "u" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches, g = l && !m && !h && i.scenario !== "night-clock", _ = i.media?.backdrop || i.media?.picture, v = i.scenario === "media" && !!_, y = this._serverSnapshot?.spotlight_stage, b = (y?.items?.length ? y.items : function(e, t, n, r) {
			let i = [];
			if (e.hasWarning && e.warning) {
				let t = e.warningDetail, r = t?.summary_line || (n ? "Aktuelle Warnlage aktiv · QR für Details" : "Active weather warning · Scan QR for details");
				i.push({
					category: n ? "WETTERWARNUNG" : "WEATHER WARNING",
					icon: "warning",
					title: t?.name || e.warning,
					subtitle: r,
					accent_hex: t?.accent_hex || "#F87171",
					warning_level: t?.level ?? 0,
					extra_count: t?.extra_count ?? 0,
					qr_url: "https://www.wettergefahren.de/"
				});
			}
			for (let e of t?.insights ?? []) {
				let t = e.qr_url ?? (e.category?.toUpperCase().includes("NEWS") ? n ? "https://news.google.com/?hl=de&gl=DE&ceid=DE:de" : "https://news.google.com/" : void 0);
				i.push(t ? {
					...e,
					qr_url: t
				} : e);
			}
			let a = e.calendarEvents.filter((e) => !e.isAllDay), o = e.calendarEvents.filter((e) => e.isAllDay);
			return i.splice(Math.min(i.length, 1), 0, ...a), i.push(...o), i.filter((e) => !ti(e));
		}(i, this._payload, n, this._cfg.commute_label)).filter((e) => {
			let t = (e.category ?? e.badge ?? "").toUpperCase();
			return !ti(e) && !t.includes("COMMUTE") && !t.includes("PENDEL") && !t.includes("TRANSIT");
		}), x = !!y?.has_pinned_alert, S = x ? y?.primary_card ?? b[0] : void 0, C = S ? b.filter((e) => e.id !== S.id && e.title !== S.title) : b, w = C.length > 0 ? this._deckIdx % C.length : 0, T = S ? C.length > 0 ? [S, C[w]] : [S] : C.length > 0 ? [C[w]] : [], E = T.some((e) => e.kind === "weather_warning" || (e.category ?? e.badge ?? "").toUpperCase().includes("WARN")), { pinned: D, secondary: O } = function(e, t, n) {
			let r = [];
			if (n.showSmarthome) {
				if (e.energy) {
					let t = e.energy.watts !== null && e.energy.unit === "W" ? `${e.energy.watts} W` : `${e.energy.value} ${e.energy.unit}`.trim();
					r.push(`⚡ ${t}`);
				}
				let t = n.isDe ? e.lightsCount === 1 ? "Licht" : "Lichter" : e.lightsCount === 1 ? "Light" : "Lights";
				r.push(`💡 ${e.lightsCount} ${t}`);
			}
			e.commute?.formatted && r.push(`🚆 ${e.commute.formatted}`), n.showMedia && e.media && r.push(`🎵 ${e.media.title.slice(0, 26)}`);
			let i = [], a = [
				"⚡",
				"💡",
				"🚆",
				"🎵"
			];
			for (let e of t?.kpis ?? []) !a.some((t) => e.startsWith(t)) && !i.includes(e) && i.push(e);
			return {
				pinned: r,
				secondary: i
			};
		}(i, this._payload, {
			showSmarthome: s,
			showMedia: c,
			isDe: n
		}), k = (y?.status_pills?.length ? y.status_pills : [...D, ...O].slice(0, 3)).filter((e) => !ei(e)), A = ar(this._dimOpacity(), f, i.scenario === "night-clock", !!this._spatialBridge), j = function(e) {
			let t = function(e) {
				let t = typeof e == "string" ? e.trim().toLowerCase() : "";
				return t === "off" || t === "none" || t === "false" || t === "0" ? "off" : t === "cinema" || t === "cinematic" || t === "high" || t === "strong" ? "cinema" : "subtle";
			}(e.bridge?.mode ?? e.configuredMode);
			if (t === "off" || e.reducedMotion) return {
				mode: "off",
				intensity: 0
			};
			let n = Math.max(0, Math.min(1, 1 - Math.max(0, Math.min(1, e.dimOpacity)))), r = typeof e.bridge?.dimFactor == "number" && Number.isFinite(e.bridge.dimFactor) ? Math.max(0, Math.min(1, e.bridge.dimFactor)) : 1, i = Math.min(n, r), a = e.scenario === "night-clock" || e.bridge?.nightFlat ? .18 : .25;
			return {
				mode: t,
				intensity: Number(Math.max(a, Math.min(1, i)).toFixed(3))
			};
		}({
			configuredMode: this._cfg.spatial_depth_mode ?? this._settings.spatial_depth_mode ?? this._payload?.settings?.spatial_depth_mode,
			bridge: this._spatialBridge,
			scenario: i.scenario,
			dimOpacity: A,
			reducedMotion: h
		});
		return function(e) {
			let { snap: t, isDe: n, offline: r, hhmm: i, sec: a, showSeconds: o, dateStr: s, showWeather: c, hourly: l, payload: u } = e, d = t.isAuto ? "AUTO" : n ? "MANUELL" : "MANUAL", f = e.spatialMode ?? "subtle";
			return I`
    <div class="stage" data-spatial=${f} style=${f === "off" ? "" : `--spatial-intensity:${e.spatialIntensity ?? 1}`}>
      <div
        class="bg ${e.showingA ? "show" : ""} ${e.kb ? "kb" : ""} ${e.useMediaBg ? "dim-art" : ""}"
        style=${`background-image:url('${e.bgA}')`}
      ></div>
      <div
        class="bg ${e.showingA ? "" : "show"} ${e.kb ? "kb" : ""} ${e.useMediaBg ? "dim-art" : ""}"
        style=${`background-image:url('${e.bgB}')`}
      ></div>
      ${e.liveVideoUrl && !e.useMediaBg ? I`<video
            class="bg-video"
            src=${e.liveVideoUrl}
            poster=${e.livePosterUrl || e.bgA || ""}
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            @error=${() => e.onVideoError?.()}
          ></video>` : z}
      <div class="vignette ${t.scenario === "night-clock" ? "night" : ""}"></div>
      <div class="dim" style=${`opacity:${e.dimOpacity}`}></div>

      <div class="content" style=${`transform:translate(${e.shift.x}px, ${e.shift.y}px)`}>
        <div class="top">
          <div>
            <div class="badge-row">
              <span class="mode-badge">
                ${d} • ${function(e, t) {
				return (t ? oa : aa)[e];
			}(t.scenario, n)}
              </span>
              ${r ? I`<span class="offline-pill" role="status" aria-live="polite">
                    <span class="offline-dot"></span>${n ? "HA startet neu / nicht erreichbar (letzter Stand)" : os}
                  </span>` : z}
            </div>
            ${t.scenario === "night-clock" ? z : I`
                  <div class="clock-wrap">
                    <span class="clock">${i}</span>
                    ${o ? I`<span class="sec">${a}</span>` : z}
                  </div>
                  <div class="date">${s}</div>
                `}
          </div>

          ${c && t.weather ? I`
                <div class="weather">
                  <div class="w-main">
                    ${G(ri(t.weather.condition ?? t.weather.state))}
                    <span>${t.weather.temp === void 0 ? u?.weather_formatted || t.weather.label || "—" : `${t.weather.temp}°C`}</span>
                  </div>
                  <div class="w-sub">
                    ${[t.weather.label, t.weather.locationLabel].filter(Boolean).join(" · ")}
                    ${t.rain ? I`<span class="w-rain"><span class="kpi-sep">·</span>${G("droplet")}<span>${t.rain.value}${t.rain.unit}</span></span>` : z}
                  </div>
                  <div class="chips">
                    ${l.map((e) => I`<span class="chip">${e.time} ${G(ri(e.icon))} ${e.temp}</span>`)}
                    ${t.hasWarning && t.warning && !e.hasPinnedWarningCard ? I`<span class="chip warn">${G("warning")} <span>${t.warningDetail?.level ? `${n ? "Stufe" : "Level"} ${t.warningDetail.level}` : t.warning}${t.warningDetail?.extra_count ? ` · +${t.warningDetail.extra_count}` : ""}</span></span>` : z}
                  </div>
                </div>
              ` : z}
        </div>

        ${t.scenario === "night-clock" ? I`
              <div class="night-center">
                <div class="clock hero">${i}</div>
                <div class="date">${s}</div>
              </div>
            ` : t.scenario === "media" && t.media ? rc(t.media, n, !!e.liveVideoUrl) : t.scenario === "energy" ? ic(t, n, !!e.liveVideoUrl) : function(e) {
				let { snap: t, showMedia: n, cards: r } = e, i = t.alerts?.[0], a = !!i || n && !!t.media;
				return !a && r.length === 0 ? z : I`
    ${a ? I`
          <div class="mid">
            ${i ? I`<div class="pill alert ico-inline ${i.severity === "critical" ? "critical" : ""}">
                  ${G("warning")} ${i.title}${i.detail ? ` — ${i.detail}` : ""}
                </div>` : z}
            ${n && t.media ? I`<div class="pill media ico-inline">${G("media")} ${t.media.title}</div>` : z}
          </div>
        ` : z}
    ${r.length > 0 ? I`<div class="insights ${e.hasPinnedAlert && r.length > 1 ? "split" : ""}">
      ${r.map((t, n) => {
					let i = function(e) {
						if (!e || !/^https?:\/\//i.test(e)) return "";
						let t = la.get(e);
						if (t) return t;
						try {
							let t = ia(e);
							return t ? (la.size > 40 && la.clear(), la.set(e, t), t) : "";
						} catch {
							return "";
						}
					}(t.qr_url), a = t.triage_tier === "urgent" || t.triage_tier === "critical" || t.kind === "camera_alert", o = typeof t.live_card?.progress == "number" ? Math.max(0, Math.min(100, t.live_card.progress)) : null, s = (t.category || t.badge || "").trim(), c = Number(t.warning_level ?? 0), l = Number(t.extra_count ?? 0), u = function(e, t, n) {
						let r = (e ?? "").toLowerCase(), i = (t ?? "").toLowerCase(), a = (n ?? "").trim().toLowerCase();
						return a && a in ni ? a : r === "camera_alert" || a === "📷" ? "camera" : r === "weather_warning" || i.includes("warn") || i.includes("wetter") || i.includes("alert") || a.includes("⚠") ? "warning" : r === "live_appliance" || i.includes("timer") || i.includes("küche") || a.includes("⏱") ? "timer" : r === "calendar" || i.includes("calendar") || i.includes("termin") || a === "📅" ? "calendar" : r === "news" || i.includes("news") || a === "📰" ? "news" : r === "commute" || i.includes("commute") || i.includes("transit") || a === "🚆" ? "transit" : a === "🤖" ? "bot" : a === "🔔" ? "bell" : a === "🎵" || a === "🎬" ? "media" : a === "⚡" ? "energy" : a === "💡" ? "light" : "sparkles";
					}(t.kind, s, t.icon);
					return I`
          <div class="card ${a ? "urgent" : ""}" style=${`border-color:${t.accent_hex || "rgba(255,255,255,0.16)"}`}>
            <div class="card-row">
              ${t.image_url ? I`<img class="snap-thumb" src=${t.image_url} alt=${t.title} />` : z}
              <div class="card-body">
                <div class="cat cat-row" style=${`color:${t.accent_hex || "var(--ambient-accent)"}`}>
                  ${G(u)}
                  <span>${s}${t.live_card?.eta_text ? ` · ${t.live_card.eta_text}` : ""}</span>
                  ${c > 0 ? I`<span class="meta-tag ${c >= 3 ? "lvl-high" : ""}">${e.isDe ? `Stufe ${c}` : `Level ${c}`}</span>` : z}
                  ${l > 0 ? I`<span class="meta-tag">+${l} ${e.isDe ? "weitere" : "more"}</span>` : z}
                </div>
                <div class="ctitle">${t.title}</div>
                <div class="csub">${t.subtitle}</div>
                ${n === r.length - 1 && (e.rotationCount ?? 0) > 1 ? I`<div class="rot-dots">${Array.from({ length: Math.min(7, e.rotationCount) }, (t, n) => I`<span class="rot-dot ${n === (e.rotationIndex ?? 0) % Math.min(7, e.rotationCount) ? "active" : ""}"></span>`)}</div>` : z}
              </div>
              ${i ? I`<div class="qr-box">
                    <img class="qr-img" src=${i} alt="QR" />
                    <span class="qr-lbl">${t.qr_caption || "Scan"}</span>
                  </div>` : z}
            </div>
            ${o === null ? z : I`<div class="live-track"><div class="live-fill" style=${`width:${o}%;background:${t.accent_hex || "var(--ambient-accent)"}`}></div></div>`}
          </div>
        `;
				})}
    </div>` : z}
  `;
			}(e)}

        <div class="bottom">
          <div class="kpi-groups">
            <div class="kpis">${e.pinned.map((e) => {
				let t = ai(e);
				return I`<span class="kpi pinned kpi-${t.kind}">
                ${G(t.icon)}
                ${t.target && t.eta ? I`<span>${t.target}</span><span class="kpi-sep">·</span><span>${t.eta}</span>` : I`<span>${t.label}</span>`}
                ${t.cancelled ? I`<span class="kpi-delay cancelled">${n ? "Ausfall" : "Cancelled"}</span>` : t.delayBadge ? I`<span class="kpi-delay">${t.delayBadge}</span>` : z}
              </span>`;
			})}</div>
            ${e.secSlice.length && t.scenario !== "night-clock" ? I`<div class="kpis">${e.secSlice.map((e) => {
				let t = ai(e);
				return I`<span class="kpi kpi-${t.kind}">${G(t.icon)}<span>${t.label}</span></span>`;
			})}</div>` : z}
          </div>
          <div class="credit">${e.creditText}</div>
        </div>
      </div>
    </div>
  `;
		}({
			snap: i,
			isDe: n,
			offline: this._isOffline(),
			hhmm: this._now.toLocaleTimeString(t, r ? {
				hour: "2-digit",
				minute: "2-digit",
				hour12: !0
			} : {
				hour: "2-digit",
				minute: "2-digit",
				hour12: !1,
				hourCycle: "h23"
			}),
			sec: `:${String(this._now.getSeconds()).padStart(2, "0")}`,
			showSeconds: a,
			dateStr: this._now.toLocaleDateString(t, {
				weekday: "long",
				day: "numeric",
				month: "long"
			}),
			showWeather: o,
			showMedia: c,
			bgA: v ? _ : ir(d) ? d.poster_url || X[0].url : this._urlA,
			bgB: v ? _ : this._urlB,
			showingA: this._showingA,
			liveVideoUrl: m ? d?.url : void 0,
			livePosterUrl: m ? d?.poster_url || X[0].url : void 0,
			onVideoError: () => {
				d?.url && (this._failedVideoUrls.add(d.url), this._rotateWallpaper());
			},
			kb: g,
			useMediaBg: v,
			dimOpacity: A,
			shift: this._shift,
			payload: this._payload,
			cards: T,
			hasPinnedAlert: x,
			hasPinnedWarningCard: E,
			rotationCount: C.length,
			rotationIndex: w,
			pinned: k.slice(0, 3),
			secSlice: [],
			creditText: [
				d?.reason,
				d?.title,
				d?.source
			].filter(Boolean).join(" • "),
			hourly: (this._payload?.hourly_forecast ?? []).slice(0, i.scenario === "morning" ? 5 : 4),
			spatialMode: j.mode,
			spatialIntensity: j.intensity
		});
	}
}, lc.styles = [
	sc,
	oc,
	cc
], lc);
Q([tn({ attribute: !1 })], $.prototype, "hass", void 0), Q([tn({
	type: Boolean,
	reflect: !0
})], $.prototype, "panel", void 0), Q([U()], $.prototype, "_cfg", void 0), Q([U()], $.prototype, "_settings", void 0), Q([U()], $.prototype, "_payload", void 0), Q([U()], $.prototype, "_now", void 0), Q([U()], $.prototype, "_offline", void 0), Q([U()], $.prototype, "_bgIdx", void 0), Q([U()], $.prototype, "_showingA", void 0), Q([U()], $.prototype, "_urlA", void 0), Q([U()], $.prototype, "_urlB", void 0), Q([U()], $.prototype, "_deckIdx", void 0), Q([U()], $.prototype, "_shift", void 0), Q([U()], $.prototype, "_manualScenario", void 0), Q([U()], $.prototype, "_integrationMediaEntities", void 0), Q([U()], $.prototype, "_snapshotWallpapers", void 0), Q([U()], $.prototype, "_serverSnapshot", void 0), Q([U()], $.prototype, "_spatialBridge", void 0), Q([U()], $.prototype, "_manualPauseUntilMs", void 0), $ = Q([ut("smarthome-launcher-ambient-card")], $);
var el = class extends $ {};
typeof customElements < "u" && !customElements.get("hermes-tv-ambient-card") && customElements.define("hermes-tv-ambient-card", el);
// dashboard/src/remote-card.ts
var tl = class extends H {
	constructor(...e) {
		super(...e), this._cfg = { remote_entity: "" };
	}
	setConfig(e) {
		if (!e.remote_entity) throw Error("remote_entity is required");
		this._cfg = { ...e };
	}
	async _send(e) {
		this.hass && this._cfg.remote_entity && await this.hass.callService("remote", "send_command", {
			entity_id: this._cfg.remote_entity,
			command: e
		});
	}
	async _launch(e) {
		this.hass && (this._cfg.media_player_entity ? await this.hass.callService("media_player", "select_source", {
			entity_id: this._cfg.media_player_entity,
			source: e
		}) : await this.hass.callService("remote", "turn_on", {
			entity_id: this._cfg.remote_entity,
			activity: e
		}));
	}
	render() {
		return I`
      <div class="card">
        ${this._cfg.title ? I`<div class="title">${this._cfg.title}</div>` : ""}
        <div class="row">
          <button @click=${() => this._send("POWER")}>Power</button>
          <button @click=${() => this._send("HOME")}>Home</button>
          <button @click=${() => this._send("BACK")}>Back</button>
        </div>
        <div class="dpad">
          <div></div>
          <button @click=${() => this._send("DPAD_UP")}>▲</button>
          <div></div>
          <button @click=${() => this._send("DPAD_LEFT")}>◀</button>
          <button class="ok" @click=${() => this._send("DPAD_CENTER")}>OK</button>
          <button @click=${() => this._send("DPAD_RIGHT")}>▶</button>
          <div></div>
          <button @click=${() => this._send("DPAD_DOWN")}>▼</button>
          <div></div>
        </div>
        <div class="row">
          <button @click=${() => this._send("VOLUME_DOWN")}>Vol -</button>
          <button @click=${() => this._send("MUTE")}>Mute</button>
          <button @click=${() => this._send("VOLUME_UP")}>Vol +</button>
        </div>
        <div class="row">
          <button @click=${() => this._send("MEDIA_PREVIOUS")}>Prev</button>
          <button @click=${() => this._send("MEDIA_PLAY_PAUSE")}>Play/Pause</button>
          <button @click=${() => this._send("MEDIA_NEXT")}>Next</button>
        </div>
        ${this._cfg.apps?.length ? I`<div class="row">
              ${this._cfg.apps.map((e) => I`<button @click=${() => this._launch(e.package)}>${e.label}</button>`)}
            </div>` : ""}
      </div>
    `;
	}
}, nl = (tl.styles = e`
    :host {
      display: block;
    }
    .card {
      background: var(--ha-card-background, var(--faserf-surface));
      color: var(--faserf-text);
      border: 1px solid var(--faserf-border);
      border-radius: var(--faserf-radius-lg, 16px);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .title {
      font-weight: 600;
      font-size: 1rem;
    }
    .dpad {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      max-width: 240px;
      margin: 0 auto;
    }
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }
    button {
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.06);
      color: inherit;
      padding: 10px 14px;
      cursor: pointer;
      font-weight: 500;
    }
    button:hover {
      background: rgba(255, 255, 255, 0.14);
    }
    .ok {
      background: var(--faserf-accent, var(--primary-color));
      color: var(--faserf-on-accent);
      border-color: transparent;
      font-weight: 700;
    }
  `, tl);
Q([tn({ attribute: !1 })], nl.prototype, "hass", void 0), Q([U()], nl.prototype, "_cfg", void 0), nl = Q([ut("smarthome-launcher-remote-card")], nl), window.customCards = window.customCards || [], window.customCards.push({
	type: "smarthome-launcher-ambient-card",
	name: "Smart Home Launcher Ambient Card",
	description: "Generic 10-foot ambient kiosk card with configurable entities and scenarios."
}, {
	type: "smarthome-launcher-remote-card",
	name: "Smart Home Launcher Remote Card",
	description: "Responsive D-Pad, media, volume, and app launcher remote card."
});
export { el as HermesTvAmbientCard, $ as SmartHomeLauncherAmbientCard, nl as SmartHomeLauncherRemoteCard };
