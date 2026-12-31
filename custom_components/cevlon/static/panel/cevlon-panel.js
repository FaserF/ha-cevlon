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
var w = globalThis, T = (e) => e, E = w.trustedTypes, D = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, O = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, ee = "?" + k, te = `<${ee}>`, A = document, ne = () => A.createComment(""), j = (e) => e === null || typeof e != "object" && typeof e != "function", re = Array.isArray, ie = "[ 	\n\f\r]", ae = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oe = /-->/g, se = />/g, ce = RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), le = /'/g, ue = /"/g, de = /^(?:script|style|textarea|title)$/i, fe = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), M = fe(1), pe = fe(2), me = Symbol.for("lit-noChange"), N = Symbol.for("lit-nothing"), he = /* @__PURE__ */ new WeakMap(), ge = A.createTreeWalker(A, 129);
function _e(e, t) {
	if (!re(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return D === void 0 ? t : D.createHTML(t);
}
var P = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ae;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === ae ? c[1] === "!--" ? o = oe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = ce) : (de.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = ce) : o = se : o === ce ? c[0] === ">" ? (o = i ?? ae, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? ce : c[3] === "\"" ? ue : le) : o === ue || o === le ? o = ce : o === oe || o === se ? o = ae : (o = ce, i = void 0);
		let d = o === ce && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ae ? n + te : l >= 0 ? (r.push(s), n.slice(0, l) + O + n.slice(l) + k + d) : n + k + (l === -2 ? t : d);
	}
	return [_e(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, et = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = P(t, n);
		if (this.el = e.createElement(l, r), ge.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = ge.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(O)) {
					let t = u[o++], n = i.getAttribute(e).split(k), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? at : r[1] === "?" ? ot : r[1] === "@" ? st : it
					}), i.removeAttribute(e);
				} else e.startsWith(k) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (de.test(i.tagName)) {
					let e = i.textContent.split(k), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], ne()), ge.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], ne());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ee) c.push({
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
		let n = A.createElement("template");
		return n.innerHTML = e, n;
	}
};
function tt(e, t, n = e, r) {
	if (t === me) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = j(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = tt(e, i._$AS(e, t.values), i, r)), t;
}
var nt = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? A).importNode(t, !0);
		ge.currentNode = r;
		let i = ge.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new rt(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ct(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = ge.nextNode(), a++);
		}
		return ge.currentNode = A, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, rt = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = N, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = tt(this, e, t), j(e) ? e === N || e == null || e === "" ? (this._$AH !== N && this._$AR(), this._$AH = N) : e !== this._$AH && e !== me && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ((e) => re(e) || typeof e?.[Symbol.iterator] == "function")(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== N && j(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = et.createElement(_e(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new nt(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = he.get(e.strings);
		return t === void 0 && he.set(e.strings, t = new et(e)), t;
	}
	k(t) {
		re(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(ne()), this.O(ne()), this, this.options)) : r = n[i], r._$AI(a), i++;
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
}, it = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = N, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = N;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = tt(this, e, t, 0), (a = !j(e) || e !== this._$AH && e !== me) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = tt(this, r[n + o], t, o)) === me && (s = this._$AH[o]), a ||= !j(s) || s !== this._$AH[o], s === N ? e = N : e !== N && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === N ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, at = class extends it {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === N ? void 0 : e;
	}
}, ot = class extends it {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== N);
	}
}, st = class extends it {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = tt(this, e, t, 0) ?? N) === me) return;
		let n = this._$AH, r = e === N && n !== N || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== N && (n === N || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ct = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		tt(this, e);
	}
};
(0, w.litHtmlPolyfillSupport)?.(et, rt), (w.litHtmlVersions ??= []).push("3.3.3");
var F = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new rt(t.insertBefore(ne(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// node_modules/lit-element/lit-element.js
lt = globalThis, I = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = F(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return me;
	}
};
I._$litElement$ = !0, I.finalized = !0, lt.litElementHydrateSupport?.({ LitElement: I }), (0, lt.litElementPolyfillSupport)?.({ LitElement: I }), (lt.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/property.js
var ut = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: x
}, dt = (e = ut, t, n) => {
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
function L(e) {
	return (t, n) => typeof n == "object" ? dt(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function R(e) {
	return L({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/@lit/reactive-element/decorators/base.js
var 
// node_modules/@faserf/ui-core/dist/theme.js
ft = "faserf-theme", pt = "faserf-oled", mt = "data-faserf-eco", ht = "data-faserf-brand", gt = "data-faserf-theme", _t = "data-faserf-oled", en = [
	"faserf_addon_theme",
	"faserf_theme",
	"faserf-theme-pref",
	"theme"
];
function tn(e) {
	if (!e) return null;
	let t = e.trim().toLowerCase();
	return t === "auto" ? { theme: "auto" } : t === "light" ? {
		theme: "light",
		oled: !1
	} : t === "dark" ? { theme: "dark" } : t === "glass" ? {
		theme: "dark",
		oled: !1
	} : t === "minimal" ? {
		theme: "light",
		oled: !1
	} : t === "oled" ? {
		theme: "dark",
		oled: !0
	} : null;
}
function nn(e) {
	try {
		return globalThis.localStorage?.getItem(e) ?? null;
	} catch {
		return null;
	}
}
function rn(e, t) {
	try {
		globalThis.localStorage?.setItem(e, t);
	} catch {}
}
function an(e, t, n) {
	if (e === "light") return "light";
	if (e === "dark") return "dark";
	let r = function(e, t) {
		if (typeof e?.themes?.darkMode == "boolean") return e.themes.darkMode;
		let n = t ?? globalThis.document?.documentElement;
		if (n && typeof globalThis.getComputedStyle == "function") {
			let e = function(e) {
				let t = e.trim().toLowerCase();
				if (!t) return null;
				let n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
				if (n) {
					let e = n[1], t = e.length === 3 ? e.split("").map((e) => e + e).join("") : e, r = Number.parseInt(t.slice(0, 2), 16) / 255, i = Number.parseInt(t.slice(2, 4), 16) / 255, a = Number.parseInt(t.slice(4, 6), 16) / 255;
					return .2126 * r + .7152 * i + .0722 * a;
				}
				let r = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/.exec(t);
				if (r) {
					let e = Number(r[1]) / 255, t = Number(r[2]) / 255, n = Number(r[3]) / 255;
					return .2126 * e + .7152 * t + .0722 * n;
				}
				let i = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/.exec(t);
				if (i) {
					let e = i[2] === "%" ? Number(i[1]) / 100 : Number(i[1]);
					return Math.max(0, Math.min(1, e * e));
				}
				let a = /^hsla?\(\s*[\d.]+(?:deg|rad|turn|grad)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(t);
				if (a) {
					let e = Number(a[2]) / 100;
					return Math.max(0, Math.min(1, e));
				}
				return null;
			}(globalThis.getComputedStyle(n).getPropertyValue("--primary-background-color"));
			if (e !== null) return e < .5;
		}
		return null;
	}(t, n);
	return r === null ? typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark" : r ? "dark" : "light";
}
function on(e = globalThis.document?.documentElement ?? null) {
	let t = nn(ft), n = nn(pt), r = tn(t);
	if (r) {
		let e = n === "1" || n !== "0" && !!r.oled;
		return t !== r.theme && rn(ft, r.theme), n === null && r.oled !== void 0 && rn(pt, e ? "1" : "0"), {
			theme: r.theme,
			oled: e
		};
	}
	for (let e of en) {
		let t = tn(nn(e));
		if (t) {
			let e = !!t.oled;
			return rn(ft, t.theme), rn(pt, e ? "1" : "0"), {
				theme: t.theme,
				oled: e
			};
		}
	}
	let i = tn(e?.getAttribute("data-theme"));
	if (i) {
		let e = !!i.oled;
		return rn(ft, i.theme), rn(pt, e ? "1" : "0"), {
			theme: i.theme,
			oled: e
		};
	}
	return {
		theme: "auto",
		oled: n === "1"
	};
}
function sn(e, t, n) {
	let r = n?.root ?? globalThis.document?.documentElement ?? null, i = an(e, n?.hass, r), a = i === "dark" && t;
	return n?.persist !== !1 && (rn(ft, e), rn(pt, t ? "1" : "0")), r && (r.setAttribute(gt, e), r.style.colorScheme = i, a ? r.setAttribute(_t, "") : r.removeAttribute(_t), n?.eco && r.setAttribute(mt, n.eco), n?.brand && r.setAttribute(ht, n.brand), r.dispatchEvent(new CustomEvent("faserf:theme-change", {
		bubbles: !0,
		detail: {
			theme: e,
			oled: t,
			resolved: i
		}
	}))), {
		theme: e,
		oled: t,
		resolved: i
	};
}
function cn(e) {
	if (e && typeof e == "string") try {
		return Intl.getCanonicalLocales(e.replace("_", "-"))[0];
	} catch {}
}
function ln(e) {
	if (typeof e == "string") return cn(e) ?? ln();
	let t = e ?? {}, n = t.hass ?? (t.locale && typeof t.locale == "object" ? t : void 0), r = [
		typeof t.locale == "string" ? t.locale : void 0,
		n?.locale && typeof n.locale == "object" ? n.locale.language : void 0,
		n?.language ?? (typeof t.language == "string" ? t.language : void 0),
		typeof document < "u" ? document.documentElement?.lang : void 0,
		typeof navigator < "u" ? navigator.language : void 0
	];
	for (let e of r) {
		let t = cn(e);
		if (t) return t;
	}
	return "en";
}
function un(e) {
	return e == null ? !0 : typeof e == "string" ? e.trim() === "" : typeof e == "number" ? !Number.isFinite(e) : e instanceof Date && Number.isNaN(e.getTime());
}
function dn(e) {
	let { locale: t, hass: n, fallback: r, ...i } = e ?? {};
	return {
		locale: ln({
			locale: t,
			hass: n
		}),
		fallback: r ?? "—",
		intl: i
	};
}
function fn(e, t) {
	let { locale: n, fallback: r, intl: i } = dn(t), a = function(e) {
		if (typeof e == "number") return Number.isFinite(e) ? e : null;
		if (typeof e == "bigint") return Number(e);
		if (typeof e == "string" && e.trim() !== "") {
			let t = Number(e);
			return Number.isFinite(t) ? t : null;
		}
		return null;
	}(e);
	if (a === null) return r;
	try {
		return new Intl.NumberFormat(n, {
			maximumFractionDigits: 2,
			...i
		}).format(a);
	} catch {
		return String(a);
	}
}
function pn(e, t) {
	return fn(e, {
		style: "percent",
		maximumFractionDigits: 1,
		...t
	});
}
function mn(e, t) {
	let n = t?.fallback ?? "—";
	if (un(e)) return n;
	if (typeof e == "string") {
		let t = e.trim();
		return t === "undefined" || t === "null" || t === "NaN" || t === "Invalid Date" || t === "[object Object]" ? n : e;
	}
	if (typeof e == "number" || typeof e == "bigint") return fn(e, t);
	if (typeof e == "boolean") return e ? "✓" : "✗";
	if (e instanceof Date) return function(e, t) {
		let { locale: n, fallback: r, intl: i } = dn(t), a = function(e) {
			if (e == null || e === "") return null;
			let t = e instanceof Date ? e : new Date(e);
			return Number.isNaN(t.getTime()) ? null : t;
		}(e);
		if (!a) return r;
		let o = Object.keys(i).some((e) => e !== "timeZone" && e !== "hour12");
		try {
			return new Intl.DateTimeFormat(n, o ? i : {
				dateStyle: "medium",
				...i
			}).format(a);
		} catch {
			return a.toISOString();
		}
	}(e, {
		dateStyle: "medium",
		timeStyle: "short",
		...t
	});
	if (Array.isArray(e)) {
		let r = e.map((e) => mn(e, {
			...t,
			fallback: ""
		})).filter(Boolean);
		return r.length ? r.join(", ") : n;
	}
	if (typeof e == "object") {
		for (let n of [
			"label",
			"name",
			"title",
			"value",
			"state"
		]) if (n in e && !un(e[n]) && typeof e[n] != "object") return mn(e[n], t);
		let r = e.toString;
		if (r && r !== Object.prototype.toString) {
			let t = String(e);
			return t && t !== "[object Object]" ? t : n;
		}
		return n;
	}
	return n;
}
function hn(e, t = "Unexpected error") {
	if (un(e)) return t;
	if (typeof e == "string") return e;
	if (e instanceof Error) return e.message || e.name || t;
	if (typeof e == "object") {
		for (let t of [
			"message",
			"error",
			"detail",
			"statusText",
			"reason"
		]) {
			let n = e[t];
			if (typeof n == "string" && n.trim()) return n;
			if (n && typeof n == "object") {
				let e = hn(n, "");
				if (e) return e;
			}
		}
		if (typeof e.status == "number") return `HTTP ${e.status}`;
	}
	return mn(e, { fallback: t });
}
// node_modules/@faserf/ui-core/dist/components/states.js
var gn, _n, er, tr = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, nr = class extends I {
	constructor() {
		super(...arguments), this.heading = "No data available", this.description = "", this.actionLabel = "";
	}
	render() {
		return M`
      <div class="wrap" role="status" data-faserf-empty>
        <h3>${this.heading}</h3>
        ${this.description ? M`<p>${this.description}</p>` : null}
        <slot></slot>
        ${this.actionLabel ? M`
              <button
                type="button"
                @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
              >
                ${this.actionLabel}
              </button>
            ` : null}
      </div>
    `;
	}
};
gn = nr, gn.styles = e`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-2xl, 2.5rem) var(--faserf-space-md, 1rem);
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 600;
      color: var(--faserf-text, #f3f6fb);
    }
    p {
      margin: 0;
      max-width: 44ch;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid transparent;
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, tr([L({ type: String })], nr.prototype, "heading", void 0), tr([L({ type: String })], nr.prototype, "description", void 0), tr([L({
	type: String,
	attribute: "action-label"
})], nr.prototype, "actionLabel", void 0);
var rr = class extends I {
	constructor() {
		super(...arguments), this.heading = "Something went wrong", this.message = "", this.retryLabel = "Retry", this.hideRetry = !1;
	}
	_onRetry() {
		this.dispatchEvent(new CustomEvent("retry", {
			bubbles: !0,
			composed: !0
		})), this.dispatchEvent(new CustomEvent("faserf-retry", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return M`
      <div class="wrap" role="alert" data-faserf-error>
        <h3>${this.heading}</h3>
        ${this.message ? M`<p>${this.message}</p>` : null}
        <slot></slot>
        ${this.hideRetry ? null : M`<button type="button" data-retry-btn @click=${this._onRetry}>${this.retryLabel}</button>`}
      </div>
    `;
	}
};
_n = rr, _n.styles = e`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-xl, 2rem) var(--faserf-space-md, 1rem);
      border: 1px solid color-mix(in oklch, var(--faserf-err, #ef4444) 40%, transparent);
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.08));
      color: var(--faserf-text, #f3f6fb);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      color: var(--faserf-err, #ef4444);
    }
    p {
      margin: 0;
      max-width: 48ch;
      font-size: var(--faserf-text-sm, 0.875rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, tr([L({ type: String })], rr.prototype, "heading", void 0), tr([L({ type: String })], rr.prototype, "message", void 0), tr([L({
	type: String,
	attribute: "retry-label"
})], rr.prototype, "retryLabel", void 0), tr([L({
	type: Boolean,
	attribute: "hide-retry"
})], rr.prototype, "hideRetry", void 0);
var ir = class extends I {
	constructor() {
		super(...arguments), this.count = 3, this.height = "1.25rem", this.label = "Loading…";
	}
	render() {
		let e = Array.from({ length: Math.max(1, this.count) });
		return M`
      <div class="stack" role="status" aria-busy="true" aria-label=${this.label} data-faserf-skeleton>
        ${e.map(() => M`<div class="bar" style=${`--skeleton-height:${this.height}`}></div>`)}
      </div>
    `;
	}
};
er = ir, er.styles = e`
    :host {
      display: block;
    }
    .stack {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .bar {
      position: relative;
      overflow: hidden;
      border-radius: var(--faserf-radius-sm, 10px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
      height: var(--skeleton-height, 1.25rem);
    }
    .bar::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent 0%,
        color-mix(in oklch, var(--faserf-text, #ffffff) 12%, transparent) 50%,
        transparent 100%
      );
      animation: shimmer 1.35s var(--faserf-ease-standard, ease) infinite;
    }
    @keyframes shimmer {
      from {
        transform: translate3d(-100%, 0, 0);
      }
      to {
        transform: translate3d(100%, 0, 0);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bar::after {
        animation: none;
      }
    }
  `, tr([L({ type: Number })], ir.prototype, "count", void 0), tr([L({ type: String })], ir.prototype, "height", void 0), tr([L({ type: String })], ir.prototype, "label", void 0), customElements.get("faserf-empty-state") || customElements.define("faserf-empty-state", nr), customElements.get("faserf-error-state") || customElements.define("faserf-error-state", rr), customElements.get("faserf-skeleton") || customElements.define("faserf-skeleton", ir);
// node_modules/@faserf/ui-core/dist/tokens.generated.js
var ar = {
	snappy: {
		cssVar: "--faserf-spring-snappy",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	fluid: {
		cssVar: "--faserf-spring-fluid",
		linear: "linear(0, 0.0194 2.5%, 0.0901 5.8%, 0.5185 19.2%, 0.6956 25.8%, 0.8229 32.5%, 0.9062 39.2%, 0.9407 43.3%, 0.965 47.5%, 0.9841 52.5%, 0.9967 58.3%, 1.005 71.7%, 1)",
		durationMs: 468
	},
	bouncy: {
		cssVar: "--faserf-spring-bouncy",
		linear: "linear(0, 0.0279 2.5%, 0.1319 5.8%, 0.6487 16.7%, 0.8779 22.5%, 1.0082 27.5%, 1.08 32.5%, 1.104 36.7%, 1.1031 41.7%, 1.0181 60%, 0.993 70%, 0.9889 80%, 1)",
		durationMs: 484
	},
	playerSheet: {
		cssVar: "--faserf-spring-player-sheet",
		linear: "linear(0, 0.0209 2.5%, 0.0726 5%, 0.4553 17.5%, 0.627 24.2%, 0.7536 30.8%, 0.85 38.3%, 0.8937 43.3%, 0.9252 48.3%, 0.9509 54.2%, 0.968 60%, 0.9896 75%, 1)",
		durationMs: 630
	},
	tabPill: {
		cssVar: "--faserf-spring-tab-pill",
		linear: "linear(0, 0.0076 1.7%, 0.0285 3.3%, 0.1005 6.7%, 0.5608 20.8%, 0.7464 27.5%, 0.8811 34.2%, 0.9673 40.8%, 0.995 44.2%, 1.0183 48.3%, 1.0316 52.5%, 1.038 57.5%, 1.0356 65%, 1)",
		durationMs: 426
	},
	spatialSnappy: {
		cssVar: "--faserf-spring-spatial-snappy",
		linear: "linear(0, 0.0034 0.8%, 0.0284 2.5%, 0.1332 5.8%, 0.6399 16.7%, 0.8329 21.7%, 0.9672 26.7%, 1.0452 31.7%, 1.0756 35.8%, 1.0831 40.8%, 1.0718 45.8%, 1.0183 60%, 0.9998 68.3%, 0.993 80%, 1)",
		durationMs: 380
	},
	spatialStandard: {
		cssVar: "--faserf-spring-spatial-standard",
		linear: "linear(0, 0.0085 1.7%, 0.0317 3.3%, 0.1099 6.7%, 0.526 19.2%, 0.7148 25.8%, 0.851 32.5%, 0.9383 39.2%, 0.9919 46.7%, 1.0095 51.7%, 1.0177 56.7%, 1.0191 65.8%, 1)",
		durationMs: 416
	},
	spatialGentle: {
		cssVar: "--faserf-spring-spatial-gentle",
		linear: "linear(0, 0.0186 2.5%, 0.0863 5.8%, 0.4997 19.2%, 0.6738 25.8%, 0.8013 32.5%, 0.8873 39.2%, 0.9241 43.3%, 0.9552 48.3%, 0.9756 53.3%, 0.99 59.2%, 1.0022 73.3%, 1)",
		durationMs: 508
	},
	pressScale: {
		cssVar: "--faserf-spring-press-scale",
		linear: "linear(0, 0.0052 0.8%, 0.0436 2.5%, 0.1547 5%, 0.694 13.3%, 0.9213 17.5%, 1.0727 21.7%, 1.1113 23.3%, 1.1478 25.8%, 1.1623 28.3%, 1.1555 31.7%, 1.1294 35%, 1.0187 45.8%, 0.9917 50%, 0.9773 54.2%, 0.9747 60.8%, 1.003 81.7%, 1)",
		durationMs: 322
	},
	transportPress: {
		cssVar: "--faserf-spring-transport-press",
		linear: "linear(0, 0.0034 0.8%, 0.0282 2.5%, 0.1329 5.8%, 0.6454 16.7%, 0.8425 21.7%, 0.9796 26.7%, 1.0587 31.7%, 1.0884 35.8%, 1.0945 40%, 1.0826 45%, 1.018 60%, 0.9977 68.3%, 0.991 79.2%, 1)",
		durationMs: 378
	},
	nextKick: {
		cssVar: "--faserf-spring-next-kick",
		linear: "linear(0, 0.0052 0.8%, 0.043 2.5%, 0.1522 5%, 0.6793 13.3%, 0.9017 17.5%, 1.0515 21.7%, 1.1285 25.8%, 1.1474 29.2%, 1.1395 32.5%, 1.0177 46.7%, 0.9943 50.8%, 0.9818 55%, 0.979 61.7%, 1.0023 83.3%, 1)",
		durationMs: 534
	},
	glyphSwap: {
		cssVar: "--faserf-spring-glyph-swap",
		linear: "linear(0, 0.0049 0.8%, 0.0411 2.5%, 0.1453 5%, 0.6958 14.2%, 0.8991 18.3%, 1.035 22.5%, 1.106 26.7%, 1.1255 30%, 1.1215 33.3%, 1.0178 48.3%, 0.9987 52.5%, 0.9867 57.5%, 0.9846 64.2%, 1.0011 85.8%, 1)",
		durationMs: 608
	},
	pauseShrink: {
		cssVar: "--faserf-spring-pause-shrink",
		linear: "linear(0, 0.008 1.7%, 0.0301 3.3%, 0.1052 6.7%, 0.5437 20%, 0.7307 26.7%, 0.866 33.3%, 0.9525 40%, 0.9807 43.3%, 1.0047 47.5%, 1.019 51.7%, 1.027 56.7%, 1.0268 65%, 1)",
		durationMs: 556
	},
	navRepulsion: {
		cssVar: "--faserf-spring-nav-repulsion",
		linear: "linear(0, 0.0415 1.7%, 0.1519 3.3%, 1.0837 12.5%, 1.2326 15%, 1.3018 17.5%, 1.3081 19.2%, 1.2885 20.8%, 0.9827 30.8%, 0.9331 33.3%, 0.9139 35%, 0.9052 36.7%, 0.9137 40%, 1.0026 49.2%, 1.019 51.7%, 1.029 55%, 1.0256 59.2%, 1.0001 67.5%, 0.9917 72.5%, 1.0025 90.8%, 1)",
		durationMs: 1036
	},
	containerMorph: {
		cssVar: "--faserf-spring-container-morph",
		linear: "linear(0, 0.0194 2.5%, 0.0905 5.8%, 0.5291 19.2%, 0.712 25.8%, 0.8289 31.7%, 0.9177 38.3%, 0.9537 42.5%, 0.9783 46.7%, 0.9965 51.7%, 1.0062 56.7%, 1.0109 68.3%, 1)",
		durationMs: 452
	},
	focusGlide: {
		cssVar: "--faserf-spring-focus-glide",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	dragSettle: {
		cssVar: "--faserf-spring-drag-settle",
		linear: "linear(0, 0.0079 1.7%, 0.0297 3.3%, 0.1042 6.7%, 0.5689 20.8%, 0.7513 27.5%, 0.8682 33.3%, 0.9559 40%, 0.9844 43.3%, 1.0086 47.5%, 1.0229 51.7%, 1.0305 56.7%, 1.0294 65%, 1)",
		durationMs: 364
	},
	predictiveBack: {
		cssVar: "--faserf-spring-predictive-back",
		linear: "linear(0, 0.0071 1.7%, 0.0264 3.3%, 0.0911 6.7%, 0.485 20.8%, 0.6612 28.3%, 0.7783 35%, 0.87 42.5%, 0.9059 46.7%, 0.9379 51.7%, 0.9635 57.5%, 0.98 63.3%, 0.9976 77.5%, 1)",
		durationMs: 362
	}
};
// node_modules/@faserf/ui-core/dist/motion.js
function or(e, t, n = 1) {
	return Number((2 * e * Math.sqrt(t * n)).toFixed(2));
}
function sr(e) {
	let t = globalThis.document;
	if (!t || typeof t.startViewTransition != "function" || typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) try {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	} catch (e) {
		return Promise.reject(e);
	}
	try {
		let n = t.startViewTransition(() => e());
		return Promise.resolve(n?.finished ?? n?.updateCallbackDone).then(() => void 0, () => void 0);
	} catch {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	}
}
or(.78, 520), or(.86, 320), or(.58, 420), or(.52, 560), or(.64, 540), or(.42, 780), or(.76, 420), [
	{
		name: "private_key",
		pattern: "-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\\s\\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----",
		replacement: "[REDACTED_PRIVATE_KEY]",
		ignore_case: !1
	},
	{
		name: "github_token",
		pattern: "\\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,255}\\b|\\bgithub_pat_[A-Za-z0-9_]{20,255}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "jwt",
		pattern: "\\beyJ[A-Za-z0-9_-]{8,}\\.eyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "known_api_token",
		pattern: "\\b(?:sk-[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|\\d{8,10}:[A-Za-z0-9_-]{35})\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "auth_header",
		pattern: "((?:Authorization|X-Api-Key|X-Auth-Token|Cookie|Set-Cookie)\\s*[:=]\\s*(?:(?:Bearer|Basic|Token)\\s+)?)([^\\s;\"']+)",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "bearer_inline",
		pattern: "(\\bBearer\\s+)([A-Za-z0-9._~+/=-]{8,})",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "url_credentials",
		pattern: "\\b([a-zA-Z][a-zA-Z0-9+.-]*://)([^:@/\\s]+):([^@/\\s]+)@",
		replacement: "$1[REDACTED_CRED]@",
		ignore_case: !1
	},
	{
		name: "kv_secret",
		pattern: "((?:password|passwd|pwd|secret|token|api[_-]?key|access_token|refresh_token|client_secret|pin|passphrase|session_id|session_token|cookie)\\s*[:=]\\s*['\"]?)([^\\s'\",;}\\]]+)",
		replacement: "$1[REDACTED_SECRET]",
		ignore_case: !0
	},
	{
		name: "private_domain",
		pattern: "\\b[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9-]+)*\\.(?:tailnet\\.[a-zA-Z0-9.-]+|ts\\.net|local|lan|home\\.arpa|internal|fritz\\.box)\\b",
		replacement: "[REDACTED_HOST]",
		ignore_case: !0
	},
	{
		name: "email",
		pattern: "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b",
		replacement: "[REDACTED_EMAIL]",
		ignore_case: !1
	},
	{
		name: "ipv4",
		pattern: "\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b",
		replacement: "[REDACTED_IP]",
		ignore_case: !1
	},
	{
		name: "mac",
		pattern: "\\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\\b",
		replacement: "[REDACTED_MAC]",
		ignore_case: !1
	},
	{
		name: "uuid",
		pattern: "\\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\b",
		replacement: "[REDACTED_UUID]",
		ignore_case: !1
	},
	{
		name: "unix_user_path",
		pattern: "(?:/home|/Users)/[^/\\s]+",
		replacement: "/home/[REDACTED_USER]",
		ignore_case: !1
	},
	{
		name: "win_user_path",
		pattern: "C:\\\\Users\\\\[^\\\\\\s]+",
		replacement: "C:\\Users\\[REDACTED_USER]",
		ignore_case: !0
	}
].map((e) => [new RegExp(e.pattern, e.ignore_case ? "gi" : "g"), e.replacement]);
// node_modules/@faserf/ui-core/dist/settings-pillars.js
var cr = [
	"media_cinema",
	"music_player",
	"video_hub",
	"streaming_hub",
	"hermes_agents",
	"remote_cast_handoff",
	"automations_messaging",
	"plugins_extensions"
];
(function(e = "web_pwa") {
	let t = [];
	return e !== "web_pwa" && t.push({
		id: "os_settings",
		label: "System Settings",
		iconKey: "android_settings",
		order: 0
	}), t.push({
		id: "general",
		label: "General",
		iconKey: "general",
		order: 1,
		legacySectionIds: ["launcher_settings"]
	}, {
		id: "appearance",
		label: "Appearance",
		iconKey: "appearance",
		order: 2,
		legacySectionIds: ["in_app_settings"]
	}, {
		id: "connections",
		label: "Connections",
		iconKey: "connections",
		order: 3,
		modules: cr
	}, {
		id: "plugins_updates",
		label: "Plugins & Updates",
		iconKey: "plugins_updates",
		order: 4,
		supportsBadge: !0,
		legacySectionIds: [
			"plugins",
			"updates",
			"store_plugins",
			"plugins_extensions"
		]
	}, {
		id: "advanced",
		label: "Advanced",
		iconKey: "advanced",
		order: 5,
		legacySectionIds: ["about", "updates_about"]
	}), t;
})("web_pwa"), function(e = "web_pwa") {
	let t = [];
	return e === "android_tv" || e === "android_phone" ? t.push({
		id: "os_settings",
		label: "Android Settings",
		iconKey: "android_settings",
		order: 0
	}) : e === "windows_desktop" && t.push({
		id: "os_settings",
		label: "Windows Settings",
		iconKey: "android_settings",
		order: 0
	}), t.push({
		id: "launcher_settings",
		label: "Launcher Settings",
		iconKey: "launcher",
		order: 1
	}, {
		id: "in_app_settings",
		label: "In-App Settings",
		iconKey: "apps",
		order: 2,
		modules: cr
	}, {
		id: "updates",
		label: "Updates",
		iconKey: "updates",
		order: 3,
		defaultHiddenInLauncher: !0
	}, {
		id: "about",
		label: "About",
		iconKey: "about",
		order: 4
	}), t;
}("web_pwa");
// node_modules/@faserf/ui-core/dist/plugin-settings.js
var lr = {
	allowedCommunityGroups: [
		"general",
		"appearance",
		"connections",
		"plugins_updates",
		"advanced"
	],
	forbiddenGroups: ["os_settings"],
	communityMinOrder: 100
};
new Set(lr.allowedCommunityGroups), new Set(lr.forbiddenGroups);
// node_modules/@faserf/ui-core/dist/components/connector-badge.js
var ur, dr = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, fr = {
	connected: {
		label: "Connected",
		icon: "●",
		tone: "ok"
	},
	degraded: {
		label: "Degraded",
		icon: "◐",
		tone: "warn"
	},
	auth_required: {
		label: "Auth Required",
		icon: "!",
		tone: "err"
	},
	discovering: {
		label: "Discovering…",
		icon: "○",
		tone: "info"
	},
	unconfigured: {
		label: "Not Linked",
		icon: "○",
		tone: "muted"
	}
}, pr = class extends I {
	constructor() {
		super(...arguments), this.service = "", this.label = "", this.status = "unconfigured", this.href = "", this.actionLabel = "";
	}
	_emit(e) {
		this.dispatchEvent(new CustomEvent(e, {
			bubbles: !0,
			composed: !0,
			detail: {
				service: this.service,
				status: this.status,
				href: this.href
			}
		}));
	}
	render() {
		let e = fr[this.status] ?? fr.unconfigured, t = this.label || this.service || "Service", n = typeof this.latencyMs == "number" && Number.isFinite(this.latencyMs) && this.latencyMs >= 0, r = this.status === "auth_required" ? "Re-auth" : this.status === "unconfigured" ? "Connect" : this.href ? "Open" : "", i = this.actionLabel || r, a = this.status === "auth_required" ? "reauth" : "connect";
		return M`
      <span
        class=${`badge ${e.tone}`}
        role="status"
        data-faserf-connector=${this.service || t}
        data-status=${this.status}
      >
        <span class="dot" aria-hidden="true">${e.icon}</span>
        <span class="label">${t}</span>
        <span class="meta">${e.label}${n ? ` · ${Math.round(this.latencyMs)}ms` : ""}</span>
        ${i && this.href && this.status === "connected" ? M`<a class="link" href=${this.href}>${i}</a>` : i ? M`
                <button type="button" class="action" @click=${() => this._emit(a)}>
                  ${i}
                </button>
              ` : null}
      </span>
    `;
	}
};
ur = pr, ur.styles = e`
    :host {
      display: inline-block;
      max-width: 100%;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      max-width: 100%;
      padding: 0.35rem 0.75rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      background: var(--faserf-surface, rgba(25, 32, 46, 0.92));
      color: var(--faserf-text, #f3f6fb);
      font-size: var(--faserf-text-xs, 0.78rem);
      line-height: 1.25;
      vertical-align: middle;
    }
    .badge.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 42%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .badge.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .badge.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 48%, transparent);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.12));
    }
    .badge.info {
      border-color: color-mix(in oklch, var(--faserf-info, #38bdf8) 45%, transparent);
      background: var(--faserf-info-soft, rgba(56, 189, 248, 0.12));
    }
    .dot {
      font-size: 0.7rem;
      font-weight: 800;
      flex: 0 0 auto;
    }
    .ok .dot {
      color: var(--faserf-ok, #22c55e);
    }
    .warn .dot {
      color: var(--faserf-warn, #f59e0b);
    }
    .err .dot {
      color: var(--faserf-err, #ef4444);
    }
    .info .dot {
      color: var(--faserf-info, #38bdf8);
    }
    .muted .dot {
      color: var(--faserf-text-muted, #94a3b8);
    }
    .label {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      color: var(--faserf-text-muted, #94a3b8);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .action,
    a.link {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      margin-block: -0.35rem;
      margin-inline-end: -0.5rem;
      padding: 0 0.7rem;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.76rem);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      white-space: nowrap;
    }
    .action:hover,
    a.link:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    .action:focus-visible,
    a.link:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, dr([L({ type: String })], pr.prototype, "service", void 0), dr([L({ type: String })], pr.prototype, "label", void 0), dr([L({ type: String })], pr.prototype, "status", void 0), dr([L({
	type: Number,
	attribute: "latency-ms"
})], pr.prototype, "latencyMs", void 0), dr([L({ type: String })], pr.prototype, "href", void 0), dr([L({
	type: String,
	attribute: "action-label"
})], pr.prototype, "actionLabel", void 0), customElements.get("faserf-connector-badge") || customElements.define("faserf-connector-badge", pr);
// node_modules/@faserf/ui-core/dist/components/peer-onboarding.js
var mr, hr = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, gr = class extends I {
	constructor() {
		super(...arguments), this.peers = [], this.scanning = !1, this.heading = "Connected FaserF Services", this.description = "Auto-discovered peers on your network via MQTT/mDNS.", this.allowManual = !0, this._manualUrl = "", this._manualError = "";
	}
	_onManualSubmit(e) {
		e.preventDefault();
		let t = this._manualUrl.trim();
		try {
			let e = new URL(t);
			if (e.protocol !== "http:" && e.protocol !== "https:") throw Error("URL must start with http:// or https://");
			this._manualError = "", this.dispatchEvent(new CustomEvent("manual-connect", {
				bubbles: !0,
				composed: !0,
				detail: { base_url: e.origin + e.pathname.replace(/\/$/, "") }
			})), this._manualUrl = "";
		} catch {
			this._manualError = "Enter a valid URL starting with http:// or https://";
		}
	}
	render() {
		return M`
      <section class="panel" aria-label=${this.heading} data-faserf-peer-onboarding>
        <div class="head">
          <div>
            <h3>${this.heading}</h3>
            <p class="sub">${this.description}</p>
          </div>
          <button
            type="button"
            @click=${() => this.dispatchEvent(new CustomEvent("refresh", {
			bubbles: !0,
			composed: !0
		}))}
          >
            ${this.scanning ? "Scanning…" : "Scan Again"}
          </button>
        </div>

        ${this.scanning && !this.peers.length ? M`<faserf-skeleton count="2" height="3.5rem" label="Scanning for peer services"></faserf-skeleton>` : this.peers.length ? M`
                <div class="peer-list">
                  ${this.peers.map((e) => M`
                      <article class="peer" data-peer=${e.service}>
                        <div class="peer-info">
                          <faserf-connector-badge
                            service=${e.service}
                            label=${`${e.service} (${e.instance_id})`}
                            status=${e.status ?? "unconfigured"}
                            .latencyMs=${e.latency_ms}
                            href=${e.base_url}
                            @connect=${() => this.dispatchEvent(new CustomEvent("pair", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                            @reauth=${() => this.dispatchEvent(new CustomEvent("reauth", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                          ></faserf-connector-badge>
                          <span class="peer-url">${e.base_url} · v${e.version}</span>
                          ${e.capabilities.length ? M`
                                <div class="chips">
                                  ${e.capabilities.map((e) => M`<span class="chip">${e.replace(/_/g, " ")}</span>`)}
                                </div>
                              ` : null}
                        </div>
                      </article>
                    `)}
                </div>
              ` : M`<div class="empty">No peers discovered yet. Start a peer service or add a URL manually below.</div>`}
        ${this.allowManual ? M`
              <form class="manual" novalidate @submit=${this._onManualSubmit}>
                <input
                  type="url"
                  required
                  placeholder="https://service.local:8080"
                  aria-label="Manual service URL"
                  .value=${this._manualUrl}
                  @input=${(e) => {
			this._manualUrl = e.target.value, this._manualError &&= "";
		}}
                />
                <button type="submit" class="primary">Add URL</button>
                ${this._manualError ? M`<p class="err-msg" role="alert">${this._manualError}</p>` : null}
              </form>
            ` : null}
      </section>
    `;
	}
};
mr = gr, mr.styles = e`
    :host {
      display: block;
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
    }
    .sub {
      margin: 0.25rem 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .peer-list {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
    }
    .peer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
      padding: 0.85rem 1rem;
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.24));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
    }
    .peer-info {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      min-width: 0;
      flex: 1 1 200px;
    }
    .peer-url {
      font-size: var(--faserf-text-xs, 0.76rem);
      color: var(--faserf-text-muted, #94a3b8);
      font-family: var(--faserf-font-mono, ui-monospace, monospace);
      word-break: break-all;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.3rem;
    }
    .chip {
      padding: 0.15rem 0.5rem;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      font-size: 0.72rem;
      color: var(--faserf-text-muted, #cbd5e1);
    }
    .empty {
      padding: 1.25rem;
      text-align: center;
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-md, 14px);
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    form.manual {
      display: flex;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
      align-items: flex-start;
      padding-top: var(--faserf-space-xs, 0.5rem);
      border-top: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.24));
    }
    input[type="url"] {
      flex: 1 1 220px;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 0.85rem;
      border-radius: var(--faserf-radius-md, 12px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    input[type="url"]:user-invalid {
      border-color: var(--faserf-err, #ef4444);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 1rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.85rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      border-color: transparent;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .err-msg {
      width: 100%;
      margin: 0;
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-err, #ef4444);
    }
  `, hr([L({ type: Array })], gr.prototype, "peers", void 0), hr([L({ type: Boolean })], gr.prototype, "scanning", void 0), hr([L({ type: String })], gr.prototype, "heading", void 0), hr([L({ type: String })], gr.prototype, "description", void 0), hr([L({
	type: Boolean,
	attribute: "allow-manual"
})], gr.prototype, "allowManual", void 0), hr([R()], gr.prototype, "_manualUrl", void 0), hr([R()], gr.prototype, "_manualError", void 0), customElements.get("faserf-peer-onboarding") || customElements.define("faserf-peer-onboarding", gr);
// node_modules/@faserf/ui-core/dist/components/app-shell.js
var _r, ei = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ti = class extends I {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.hasNav = !1, this.headingLevel = 1;
	}
	_renderHeading() {
		if (!this.heading) return null;
		switch (this.headingLevel) {
			case 2: return M`<h2 class="title">${this.heading}</h2>`;
			case 3: return M`<h3 class="title">${this.heading}</h3>`;
			case 4: return M`<h4 class="title">${this.heading}</h4>`;
			case 5: return M`<h5 class="title">${this.heading}</h5>`;
			case 6: return M`<h6 class="title">${this.heading}</h6>`;
			default: return M`<h1 class="title">${this.heading}</h1>`;
		}
	}
	render() {
		return M`
      <a class="skip-link" href="#main-content">Skip to content</a>
      <header>
        <div class="brand">
          <slot name="brand"></slot>
          ${this.heading || this.subtitle ? M`
                <div class="titles">
                  ${this._renderHeading()}
                  ${this.subtitle ? M`<p class="subtitle">${this.subtitle}</p>` : null}
                </div>
              ` : null}
        </div>
        <div class="actions"><slot name="actions"></slot></div>
      </header>
      <div class=${`layout ${this.hasNav ? "has-nav" : ""}`}>
        <aside aria-label="Sidebar navigation"><slot name="nav"></slot></aside>
        <main id="main-content">
          <slot name="banners"></slot>
          <slot></slot>
          <slot name="footer"></slot>
        </main>
      </div>
      <div class="dock"><slot name="dock"></slot></div>
    `;
	}
};
_r = ti, _r.styles = e`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      background: var(--faserf-bg, #0b0f17);
      color: var(--faserf-text, #f3f6fb);
    }
    header {
      position: sticky;
      top: 0;
      z-index: var(--faserf-z-sticky, 30);
      min-height: var(--faserf-nav-height, 3.75rem);
      padding: env(safe-area-inset-top, 0px) var(--faserf-space-md, 1rem) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      background: var(--faserf-glass-elevated, var(--faserf-surface, rgba(16, 22, 32, 0.85)));
      border-bottom: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
      -webkit-backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
    }
    .skip-link {
      position: absolute;
      inset-inline-start: 0.75rem;
      inset-block-start: -100%;
      z-index: var(--faserf-z-toast, 100);
      padding: 0.6rem 1rem;
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font-weight: 600;
      text-decoration: none;
    }
    .skip-link:focus {
      inset-block-start: 0.75rem;
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      header {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: var(--faserf-surface, #101620);
      }
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      min-width: 0;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .title {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .subtitle {
      margin: 0;
      font-size: var(--faserf-text-xs, 0.75rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .layout {
      flex: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      width: 100%;
      max-width: var(--faserf-container-max, 1200px);
      margin: 0 auto;
    }
    @media (min-width: 641px) {
      .layout.has-nav {
        grid-template-columns: 14rem minmax(0, 1fr);
      }
      .dock {
        display: none;
      }
    }
    aside {
      display: none;
      padding: var(--faserf-space-md, 1rem);
      border-inline-end: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    @media (min-width: 641px) {
      .layout.has-nav aside {
        display: block;
      }
    }
    main {
      padding: var(--faserf-space-md, 1rem);
      padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
      min-width: 0;
    }
    @media (min-width: 641px) {
      main {
        padding: var(--faserf-space-lg, 1.5rem);
      }
    }
    .dock {
      position: fixed;
      inset-inline: var(--faserf-space-sm, 0.75rem);
      bottom: max(var(--faserf-space-sm, 0.75rem), env(safe-area-inset-bottom, 0px));
      z-index: var(--faserf-z-sticky, 40);
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .dock ::slotted(*) {
      pointer-events: auto;
    }
  `, ei([L({ type: String })], ti.prototype, "heading", void 0), ei([L({ type: String })], ti.prototype, "subtitle", void 0), ei([L({
	type: Boolean,
	attribute: "has-nav"
})], ti.prototype, "hasNav", void 0), ei([L({
	type: Number,
	attribute: "heading-level"
})], ti.prototype, "headingLevel", void 0), customElements.get("faserf-app-shell") || customElements.define("faserf-app-shell", ti);
// node_modules/@faserf/ui-core/dist/components/footer.js
var z, ni = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ri = "https://github.com/FaserF", ii = "https://github.com/FaserF/repo-template", ai = "AI Transparency: Artificial intelligence assists in developing, reviewing, and maintaining FaserF open-source repositories under human oversight.", oi = class extends I {
	constructor() {
		super(...arguments), this.repoUrl = ii, this.profileUrl = ri, this.sponsorUrl = "", this.attributionUrl = ii, this.attributionLabel = "FaserF/repo-template", this.showAiNotice = !0, this.aiNotice = ai;
	}
	render() {
		return M`
      <footer data-faserf-footer>
        <div class="extra"><slot></slot></div>
        <div class="links">
          <a href=${this.repoUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-repo>
            GitHub Repository ↗
          </a>
          <a href=${this.profileUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>
            @FaserF ↗
          </a>
          ${this.sponsorUrl ? M`<a href=${this.sponsorUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-sponsor class="sponsor">♥ Support / Donate</a>` : null}
          <a href=${this.attributionUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>
            ${this.attributionLabel}
          </a>
        </div>
        ${this.showAiNotice ? M`<p class="ai" data-faserf-ai-notice>${this.aiNotice}</p>` : null}
      </footer>
    `;
	}
};
z = oi, z.styles = e`
    :host {
      display: block;
      margin-top: var(--faserf-space-xl, 2rem);
    }
    footer {
      border-top: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      padding: var(--faserf-space-lg, 1.5rem) var(--faserf-space-md, 1rem) calc(var(--faserf-space-lg, 1.5rem) + env(safe-area-inset-bottom, 0px));
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-xs, 0.8rem);
      text-align: center;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
    }
    a {
      color: var(--faserf-text-muted, #94a3b8);
      text-decoration: none;
      min-height: var(--faserf-tap-min, 44px);
      display: inline-flex;
      align-items: center;
      padding-inline: var(--faserf-space-2xs, 0.25rem);
      border-radius: var(--faserf-radius-sm, 8px);
    }
    a:hover {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      text-decoration: underline;
    }
    a:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .sponsor {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      font-weight: 600;
    }
    .ai {
      margin: var(--faserf-space-sm, 0.75rem) auto 0;
      max-width: 60ch;
      line-height: 1.5;
      color: var(--faserf-text-subtle, #94a3b8);
    }
    .extra {
      margin-bottom: var(--faserf-space-sm, 0.75rem);
    }
  `, ni([L({
	type: String,
	attribute: "repo-url"
})], oi.prototype, "repoUrl", void 0), ni([L({
	type: String,
	attribute: "profile-url"
})], oi.prototype, "profileUrl", void 0), ni([L({
	type: String,
	attribute: "sponsor-url"
})], oi.prototype, "sponsorUrl", void 0), ni([L({
	type: String,
	attribute: "attribution-url"
})], oi.prototype, "attributionUrl", void 0), ni([L({
	type: String,
	attribute: "attribution-label"
})], oi.prototype, "attributionLabel", void 0), ni([L({
	type: Boolean,
	attribute: "show-ai-notice"
})], oi.prototype, "showAiNotice", void 0), ni([L({
	type: String,
	attribute: "ai-notice"
})], oi.prototype, "aiNotice", void 0), customElements.get("faserf-footer") || customElements.define("faserf-footer", oi);
// node_modules/@faserf/ui-core/dist/components/theme-switch.js
var si, ci = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, li = a(ar.tabPill.linear), ui = a(`${ar.tabPill.durationMs}ms`), di = class extends I {
	constructor() {
		super(...arguments), this.theme = "auto", this.oled = !1, this.hideOled = !1, this._onExternalChange = (e) => {
			let t = e.detail;
			t && (this.theme = t.theme, this.oled = t.oled);
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = on();
		this.theme = e.theme, this.oled = e.oled, sn(this.theme, this.oled, { persist: !1 }), this._unwatch = function(e, t) {
			if (typeof globalThis.matchMedia != "function") return () => void 0;
			let n = globalThis.matchMedia("(prefers-color-scheme: light)"), r = () => {
				let t = on(void 0);
				t.theme === "auto" && e(sn("auto", t.oled, {
					root: void 0,
					hass: void 0,
					persist: !1
				}));
			};
			return n.addEventListener?.("change", r), () => n.removeEventListener?.("change", r);
		}((e) => {
			this.theme = e.theme, this.oled = e.oled;
		}), globalThis.document?.documentElement?.addEventListener("faserf:theme-change", this._onExternalChange);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unwatch?.(), globalThis.document?.documentElement?.removeEventListener("faserf:theme-change", this._onExternalChange);
	}
	updated() {
		this._syncThumb();
	}
	_syncThumb() {
		let e = this.renderRoot.querySelector(".group"), t = e?.querySelector("[role=\"radio\"][aria-checked=\"true\"]");
		if (!e || !t) return;
		let n = t.offsetWidth;
		n > 0 && (e.style.setProperty("--thumb-x", `${t.offsetLeft}px`), e.style.setProperty("--thumb-w", `${n}px`), e.dataset.thumbReady = "true");
	}
	_selectTheme(e) {
		sr(() => {
			this.theme = e;
			let t = sn(e, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: t
			}));
		});
	}
	_toggleOled() {
		sr(() => {
			this.oled = !this.oled;
			let e = sn(this.theme, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: e
			}));
		});
	}
	_onRadioKeyDown(e, t) {
		let n = [
			"auto",
			"light",
			"dark"
		], r = -1;
		if (e.key === "ArrowRight" || e.key === "ArrowDown") r = (t + 1) % n.length;
		else if (e.key === "ArrowLeft" || e.key === "ArrowUp") r = (t - 1 + n.length) % n.length;
		else if (e.key === "Home") r = 0;
		else if (e.key === "End") r = n.length - 1;
		else return;
		e.preventDefault();
		let i = n[r];
		this._selectTheme(i), this.renderRoot.querySelectorAll("[role=\"radio\"]")[r]?.focus();
	}
	render() {
		let e = [
			{
				id: "auto",
				label: "Auto"
			},
			{
				id: "light",
				label: "Light"
			},
			{
				id: "dark",
				label: "Dark"
			}
		], t = this.theme === "light";
		return M`
      <div class="group" role="radiogroup" aria-label="Color theme">
        <span class="thumb" aria-hidden="true"></span>
        ${e.map((e, t) => M`
            <button
              type="button"
              role="radio"
              data-theme-option=${e.id}
              aria-checked=${String(this.theme === e.id)}
              tabindex=${this.theme === e.id ? 0 : -1}
              @click=${() => this._selectTheme(e.id)}
              @keydown=${(e) => this._onRadioKeyDown(e, t)}
            >
              ${e.label}
            </button>
          `)}
      </div>
      ${this.hideOled ? null : M`
            <button
              type="button"
              class="oled"
              data-oled-toggle
              aria-pressed=${String(this.oled && !t)}
              ?disabled=${t}
              @click=${this._toggleOled}
            >
              OLED
            </button>
          `}
    `;
	}
};
si = di, si.styles = e`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
    }
    .group {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
      gap: 2px;
      isolation: isolate;
    }
    .thumb {
      position: absolute;
      top: 3px;
      bottom: 3px;
      left: 0;
      z-index: 0;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      pointer-events: none;
      opacity: 0;
      transform: translate3d(var(--thumb-x, 3px), 0, 0);
      width: var(--thumb-w, 0px);
      transition:
        transform var(--faserf-spring-tab-pill-dur, ${ui}) var(--faserf-spring-tab-pill, ${li}),
        width var(--faserf-spring-tab-pill-dur, ${ui}) var(--faserf-spring-tab-pill, ${li}),
        opacity var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease);
    }
    .group[data-thumb-ready="true"] .thumb {
      opacity: 1;
    }
    button {
      position: relative;
      z-index: 1;
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--faserf-text-muted, oklch(0.712 0.012 286));
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition:
        color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        border-color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        transform var(--faserf-duration-xs, 120ms) var(--faserf-ease-emphasized, ease-out);
    }
    button:hover:not(:disabled) {
      color: var(--faserf-text, oklch(0.985 0 0));
    }
    button:active:not(:disabled) {
      transform: scale(0.97);
    }
    button[aria-pressed="true"],
    button[aria-checked="true"] {
      color: var(--faserf-on-accent, oklch(0.99 0 0));
    }
    .group:not([data-thumb-ready="true"]) button[aria-checked="true"],
    .oled[aria-pressed="true"] {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent, oklch(0.58 0.17 265)));
      outline-offset: 2px;
    }
    .oled {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
    }
    .oled:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: reduce) {
      .thumb,
      button {
        transition: none;
      }
      button:active:not(:disabled) {
        transform: none;
      }
    }
  `, ci([L({ type: String })], di.prototype, "theme", void 0), ci([L({ type: Boolean })], di.prototype, "oled", void 0), ci([L({
	type: Boolean,
	attribute: "hide-oled"
})], di.prototype, "hideOled", void 0), customElements.get("faserf-theme-switch") || customElements.define("faserf-theme-switch", di);
// node_modules/@faserf/ui-core/dist/components/about-sheet.js
var fi, pi = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, mi = class extends I {
	constructor() {
		super(...arguments), this.open = !1, this.heading = "About", this.version = "", this.license = "MIT", this.githubRepo = "", this.credits = [], this._lastFocus = null;
	}
	_getDeepActiveElement() {
		let e = globalThis.document?.activeElement ?? null;
		for (; e && "shadowRoot" in e && e.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
		return e;
	}
	updated(e) {
		if (!e.has("open")) return;
		let t = this._dialog;
		t && (this.open ? (this._lastFocus = this._getDeepActiveElement(), t.open || (typeof t.showModal == "function" ? t.showModal() : t.setAttribute("open", ""))) : t.open && (typeof t.close == "function" ? t.close() : t.removeAttribute("open"), this._lastFocus?.focus?.(), this._lastFocus = null));
	}
	_requestClose() {
		this.open && (this.open = !1, this.dispatchEvent(new CustomEvent("close", {
			bubbles: !0,
			composed: !0
		})));
	}
	_onBackdropClick(e) {
		e.target === this._dialog && this._requestClose();
	}
	render() {
		let e = this.githubRepo ? `https://github.com/${this.githubRepo}` : "", t = e ? `${e}/issues/new/choose` : "";
		return M`
      <dialog
        aria-labelledby="about-sheet-title"
        @cancel=${(e) => {
			e.preventDefault(), this._requestClose();
		}}
        @click=${this._onBackdropClick}
      >
        <div class="panel">
          <header>
            <div>
              <h2 id="about-sheet-title">${this.heading}</h2>
              <p class="meta">
                ${this.version ? `v${this.version} · ` : ""}${this.license}
              </p>
            </div>
            <button type="button" class="close" aria-label="Close dialog" @click=${this._requestClose}>
              ✕
            </button>
          </header>
          <div class="body">
            <div class="actions">
              ${e ? M`<a class="action" href=${e} target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : null}
              ${t ? M`<a class="action primary" href=${t} target="_blank" rel="noopener noreferrer">Report Issue ↗</a>` : null}
            </div>
            ${this.credits.length > 0 ? M`
                  <div class="credits">
                    ${this.credits.map((e) => M`<span class="chip">${e}</span>`)}
                  </div>
                ` : null}
            <slot></slot>
          </div>
        </div>
      </dialog>
    `;
	}
};
fi = mi, fi.styles = e`
    dialog {
      padding: 0;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      border-radius: var(--faserf-radius-xl, 24px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-4, 0 24px 64px rgba(0, 0, 0, 0.45));
      width: min(34rem, calc(100vw - 2rem));
      max-height: min(86dvh, 42rem);
      overflow: hidden;
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      transition:
        opacity var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        transform var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
        transform: translate3d(0, 14px, 0) scale(0.97);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
    dialog::backdrop {
      background: var(--faserf-overlay, rgba(0, 0, 0, 0.6));
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 1;
      transition:
        opacity var(--faserf-duration-base, 220ms) ease,
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @media (prefers-reduced-motion: reduce) {
      dialog,
      dialog::backdrop {
        transition: none;
        transform: none;
      }
      dialog::backdrop {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
    }
    .panel {
      display: flex;
      flex-direction: column;
      max-height: min(86dvh, 42rem);
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.5rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    h2 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.125rem);
      font-weight: 700;
    }
    .meta {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .close {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    .close:focus-visible,
    .action:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .body {
      padding: var(--faserf-space-lg, 1.5rem);
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .action {
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      color: var(--faserf-text, #f3f6fb);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
    }
    .action.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    .credits {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-2xs, 0.35rem);
    }
    .chip {
      padding: 4px 10px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      font-size: var(--faserf-text-xs, 0.78rem);
    }
  `, pi([L({
	type: Boolean,
	reflect: !0
})], mi.prototype, "open", void 0), pi([L({ type: String })], mi.prototype, "heading", void 0), pi([L({ type: String })], mi.prototype, "version", void 0), pi([L({ type: String })], mi.prototype, "license", void 0), pi([L({
	type: String,
	attribute: "github-repo"
})], mi.prototype, "githubRepo", void 0), pi([L({ type: Array })], mi.prototype, "credits", void 0), pi([(
// node_modules/@lit/reactive-element/decorators/query.js
function(e, t) {
	return (t, n, r) => ((e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n))(t, n, { get() {
		return ((t) => t.renderRoot?.querySelector(e) ?? null)(this);
	} });
})("dialog")], mi.prototype, "_dialog", void 0), customElements.get("faserf-about-sheet") || customElements.define("faserf-about-sheet", mi);
// node_modules/@faserf/ui-core/dist/components/status-banner.js
var hi, gi = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, _i = class extends I {
	constructor() {
		super(...arguments), this.mode = "hidden", this.message = "", this.autoListen = !0, this._updateCallback = null, this._onNeedRefresh = (e) => {
			let t = e.detail;
			this._updateCallback = typeof t?.updateSW == "function" ? t.updateSW : null, this.mode = "update", this.message = t?.message ?? "A new version is available.";
		}, this._onOfflineReady = (e) => {
			let t = e.detail;
			this.mode = "offline-ready", this.message = t?.message ?? "App is ready to work offline.";
		}, this._onOffline = () => {
			this.mode = "offline", this.message = "You are offline. Changes will sync when reconnected.";
		}, this._onOnline = () => {
			this.mode === "offline" && (this.mode = "hidden");
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.autoListen && globalThis.window !== void 0 && (globalThis.window.addEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.addEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.addEventListener("offline", this._onOffline), globalThis.window.addEventListener("online", this._onOnline), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && this.mode === "hidden" && this._onOffline());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), globalThis.window !== void 0 && (globalThis.window.removeEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.removeEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.removeEventListener("offline", this._onOffline), globalThis.window.removeEventListener("online", this._onOnline));
	}
	_onReload() {
		this._updateCallback ? this._updateCallback() : globalThis.location?.reload(), this.dispatchEvent(new CustomEvent("reload", {
			bubbles: !0,
			composed: !0
		}));
	}
	_onDismiss() {
		this.mode = "hidden", this.dispatchEvent(new CustomEvent("dismiss", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (this.mode === "hidden") return null;
		let e = this.mode === "offline" ? "warn" : this.mode === "offline-ready" ? "ok" : "info", t = this.message || (this.mode === "offline" ? "You are currently offline." : this.mode === "update" ? "A new version is available." : "App is ready to work offline.");
		return M`
      <div class=${`banner ${e}`} role="status" aria-live="polite" data-faserf-status-banner=${this.mode}>
        <span>${t}</span>
        <div class="actions">
          ${this.mode === "update" ? M`<button type="button" class="primary" @click=${this._onReload}>Reload</button>` : null}
          <button type="button" aria-label="Dismiss status message" @click=${this._onDismiss}>Dismiss</button>
        </div>
      </div>
    `;
	}
};
hi = _i, hi.styles = e`
    :host {
      display: block;
    }
    .banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .banner.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .banner.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 45%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .banner.info {
      border-color: color-mix(in oklch, var(--faserf-info, var(--faserf-accent)) 45%, transparent);
      background: var(--faserf-info-soft, var(--faserf-accent-soft));
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.8rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, gi([L({ type: String })], _i.prototype, "mode", void 0), gi([L({ type: String })], _i.prototype, "message", void 0), gi([L({
	type: Boolean,
	attribute: "auto-listen"
})], _i.prototype, "autoListen", void 0), gi([R()], _i.prototype, "_updateCallback", void 0), customElements.get("faserf-status-banner") || customElements.define("faserf-status-banner", _i);
// node_modules/@faserf/ui-core/dist/components/toast.js
var ea, ta = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, na = class extends I {
	constructor() {
		super(...arguments), this.open = !1, this.message = "", this.tone = "info", this.actionLabel = "";
	}
	render() {
		return !this.open || !this.message ? null : M`
      <div class=${`toast ${this.tone}`} role="status" aria-live="polite" data-faserf-toast>
        <span>${this.message}</span>
        <div class="actions">
          ${this.actionLabel ? M`
                <button
                  type="button"
                  @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
                >
                  ${this.actionLabel}
                </button>
              ` : null}
          <button
            type="button"
            aria-label="Dismiss notification"
            @click=${() => {
			this.open = !1, this.dispatchEvent(new CustomEvent("dismiss", {
				bubbles: !0,
				composed: !0
			}));
		}}
          >
            ✕
          </button>
        </div>
      </div>
    `;
	}
};
ea = na, ea.styles = e`
    :host {
      display: block;
    }
    .toast {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-3, 0 18px 44px rgba(0, 0, 0, 0.35));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .toast.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent);
    }
    .toast.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent);
    }
    .toast.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 50%, transparent);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
    }
    button {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    button:hover {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.14));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, ta([L({
	type: Boolean,
	reflect: !0
})], na.prototype, "open", void 0), ta([L({ type: String })], na.prototype, "message", void 0), ta([L({ type: String })], na.prototype, "tone", void 0), ta([L({
	type: String,
	attribute: "action-label"
})], na.prototype, "actionLabel", void 0), customElements.get("faserf-toast") || customElements.define("faserf-toast", na);
// node_modules/@faserf/ui-core/dist/components/faserf-live-card.js
var ra, ia = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, B = class extends I {
	constructor() {
		super(...arguments), this.open = !0, this.variant = "card", this.tone = "info", this.heading = "", this.message = "", this.badge = "", this.occurrenceCount = 1, this.progress = null, this.eta = "", this.details = "", this.expanded = !1, this.checklist = [], this.silent = !1, this.actions = [], this.undoLabel = "", this.dismissible = !0;
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (!this.open) return N;
		let e = this.progress !== null && Number.isFinite(this.progress) ? Math.min(100, Math.max(0, this.progress)) : null, t = this.silent ? "off" : this.tone === "err" ? "assertive" : "polite";
		return M`
      <section class=${`shell ${this.tone}`} role=${this.silent ? "region" : "status"} aria-live=${t} data-faserf-live-card>
        <div class="top">
          <div class="pills">
            ${this.badge ? M`<span class="pill" data-live-badge>${this.badge}</span>` : N}
            ${this.occurrenceCount > 1 ? M`<span class="pill count" data-occurrence-count>×${this.occurrenceCount}</span>` : N}
            ${this.silent ? M`<span class="pill silent" data-silent-indicator>Silent</span>` : N}
            ${this.heading ? M`<h3>${this.heading}</h3>` : N}
          </div>
          ${this.dismissible ? M`<button type="button" class="link" aria-label="Dismiss notification" data-dismiss-btn @click=${() => {
			this.open = !1, this.emit("dismiss");
		}}>✕</button>` : N}
        </div>
        ${this.message ? M`<p class="msg">${this.message}</p>` : N}
        ${e !== null || this.eta ? M`
              <div class="progress-wrap">
                <div class="progress-meta">
                  ${e === null ? N : M`<span class="eta">${Math.round(e)}%</span>`}
                  ${this.eta ? M`<span class="eta" data-live-eta>${this.eta}</span>` : N}
                </div>
                ${e === null ? N : M`<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(e)}><div class="fill" style=${`width:${e}%`}></div></div>`}
              </div>
            ` : N}
        ${this.checklist.length > 0 ? M`
              <ul class="checklist" data-live-checklist>
                ${this.checklist.map((e) => M`
                  <li>
                    <label>
                      <input type="checkbox" .checked=${e.checked} @change=${(t) => this.emit("checklist-toggle", {
			id: e.id,
			checked: t.target.checked
		})} />
                      <span>${e.label}</span>
                    </label>
                  </li>
                `)}
              </ul>
            ` : N}
        ${this.details ? M`
              <div>
                <button type="button" class="link" aria-expanded=${String(this.expanded)} data-details-toggle @click=${() => {
			this.expanded = !this.expanded, this.emit("details-toggle", { expanded: this.expanded });
		}}>
                  ${this.expanded ? "Hide details" : "Show details"}
                </button>
                ${this.expanded ? M`<div class="details-box" data-details-panel>${this.details}</div>` : N}
              </div>
            ` : N}
        ${this.actions.length > 0 || this.undoLabel ? M`
              <div class="actions">
                ${this.undoLabel ? M`<button type="button" data-undo-btn @click=${() => this.emit("undo")}>${this.undoLabel}</button>` : N}
                ${this.actions.map((e) => M`
                  <button type="button" class=${e.tone ?? ""} data-action-id=${e.id} @click=${() => this.emit("live-action", { actionId: e.id })}>${e.label}</button>
                `)}
              </div>
            ` : N}
      </section>
    `;
	}
};
ra = B, ra.styles = e`
    :host {
      display: block;
      container-type: inline-size;
    }
    .shell {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      background: var(--faserf-glass-bg, var(--faserf-surface, #18202c));
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.24));
      font-family: var(--faserf-font-sans, system-ui, sans-serif);
    }
    :host([variant="toast"]) .shell {
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-xl, 24px);
    }
    .shell.ok { border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent); }
    .shell.warn { border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent); }
    .shell.err { border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 55%, transparent); }
    .top, .pills, .progress-meta, .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
      flex-wrap: wrap;
    }
    .top, .progress-meta { justify-content: space-between; }
    .pill {
      display: inline-flex;
      align-items: center;
      padding: 2px var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 600;
      background: var(--faserf-accent-soft, rgba(99, 102, 241, 0.16));
      color: var(--faserf-accent-text, var(--faserf-text, #f3f6fb));
    }
    .pill.count {
      font-family: var(--faserf-font-mono, monospace);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.16));
      color: var(--faserf-warn, #f59e0b);
    }
    .pill.silent {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 { margin: 0; font-size: var(--faserf-text-base, 0.95rem); font-weight: 700; }
    .msg { margin: 0; font-size: var(--faserf-text-sm, 0.875rem); color: var(--faserf-text-muted, #cbd5e1); }
    .track {
      width: 100%;
      height: 6px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.22));
      overflow: hidden;
    }
    .fill {
      height: 100%;
      border-radius: inherit;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      transition: width 180ms ease;
    }
    .eta { font-family: var(--faserf-font-mono, monospace); font-size: var(--faserf-text-xs, 0.75rem); color: var(--faserf-text-muted, #94a3b8); }
    .details-box {
      padding: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-surface-2, rgba(15, 23, 42, 0.5));
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: pre-wrap;
    }
    .checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    .checklist label { display: flex; align-items: center; gap: var(--faserf-space-xs, 0.5rem); font-size: var(--faserf-text-sm, 0.85rem); cursor: pointer; }
    button {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
    }
    button.primary { background: var(--faserf-accent, oklch(0.58 0.17 265)); color: var(--faserf-on-accent, #0b1220); border-color: transparent; }
    button.danger { background: var(--faserf-err-soft, rgba(239, 68, 68, 0.16)); color: var(--faserf-err, #ef4444); }
    button.link { border: none; background: transparent; min-height: 32px; padding-inline: var(--faserf-space-2xs, 0.25rem); color: var(--faserf-accent-text, #38bdf8); }
    button:focus-visible { outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent)); outline-offset: 2px; }
  `, ia([L({
	type: Boolean,
	reflect: !0
})], B.prototype, "open", void 0), ia([L({
	type: String,
	reflect: !0
})], B.prototype, "variant", void 0), ia([L({
	type: String,
	reflect: !0
})], B.prototype, "tone", void 0), ia([L({ type: String })], B.prototype, "heading", void 0), ia([L({ type: String })], B.prototype, "message", void 0), ia([L({ type: String })], B.prototype, "badge", void 0), ia([L({
	type: Number,
	attribute: "occurrence-count"
})], B.prototype, "occurrenceCount", void 0), ia([L({ type: Number })], B.prototype, "progress", void 0), ia([L({ type: String })], B.prototype, "eta", void 0), ia([L({ type: String })], B.prototype, "details", void 0), ia([L({ type: Boolean })], B.prototype, "expanded", void 0), ia([L({ attribute: !1 })], B.prototype, "checklist", void 0), ia([L({
	type: Boolean,
	reflect: !0
})], B.prototype, "silent", void 0), ia([L({ attribute: !1 })], B.prototype, "actions", void 0), ia([L({
	type: String,
	attribute: "undo-label"
})], B.prototype, "undoLabel", void 0), ia([L({ type: Boolean })], B.prototype, "dismissible", void 0), customElements.get("faserf-live-card") || customElements.define("faserf-live-card", B);
// node_modules/@faserf/ui-core/dist/components/card.js
var aa, oa = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, sa = class extends I {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.interactive = !1;
	}
	render() {
		return M`
      <article data-faserf-card>
        ${this.heading || this.subtitle ? M`
              <header>
                <div>
                  ${this.heading ? M`<h3>${this.heading}</h3>` : null}
                  ${this.subtitle ? M`<p class="sub">${this.subtitle}</p>` : null}
                </div>
                <slot name="actions"></slot>
              </header>
            ` : null}
        <div class="body"><slot></slot></div>
        <div class="footer"><slot name="footer"></slot></div>
      </article>
    `;
	}
};
aa = sa, aa.styles = e`
    :host {
      display: block;
      container-type: inline-size;
    }
    article {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      box-shadow: var(--faserf-shadow-1, 0 4px 16px rgba(0, 0, 0, 0.12));
      color: var(--faserf-text, #f3f6fb);
    }
    :host([interactive]) article:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.05rem);
      font-weight: 700;
    }
    .sub {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.82rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .footer:empty {
      display: none;
    }
  `, oa([L({ type: String })], sa.prototype, "heading", void 0), oa([L({ type: String })], sa.prototype, "subtitle", void 0), oa([L({
	type: Boolean,
	reflect: !0
})], sa.prototype, "interactive", void 0), customElements.get("faserf-card") || customElements.define("faserf-card", sa);
// node_modules/@faserf/ui-core/dist/components/stat.js
var ca, la = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ua = class extends I {
	constructor() {
		super(...arguments), this.label = "", this.value = "", this.delta = "", this.trend = "neutral", this.subtitle = "";
	}
	render() {
		return M`
      <div class="stat" data-faserf-stat>
        <div class="label">${this.label}</div>
        <div class="value">${mn(this.value)}</div>
        ${this.delta || this.subtitle ? M`
              <div class="meta">
                ${this.delta ? M`<span class=${`delta ${this.trend}`}>${this.delta}</span>` : null}
                ${this.subtitle ? M`<span>${this.subtitle}</span>` : null}
              </div>
            ` : null}
      </div>
    `;
	}
};
ca = ua, ca.styles = e`
    :host {
      display: block;
    }
    .stat {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-2xs, 0.25rem);
      padding: var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
    }
    .label {
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
    }
    .value {
      font-size: var(--faserf-text-3xl, clamp(1.5rem, 3vw, 2.1rem));
      font-weight: 800;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
      color: var(--faserf-text, #f3f6fb);
    }
    .meta {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .delta {
      font-weight: 700;
      padding: 2px 8px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
    }
    .delta.ok {
      color: var(--faserf-ok, #22c55e);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.14));
    }
    .delta.warn {
      color: var(--faserf-warn, #f59e0b);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.14));
    }
    .delta.err {
      color: var(--faserf-err, #ef4444);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.14));
    }
  `, la([L({ type: String })], ua.prototype, "label", void 0), la([L({ type: String })], ua.prototype, "value", void 0), la([L({ type: String })], ua.prototype, "delta", void 0), la([L({ type: String })], ua.prototype, "trend", void 0), la([L({ type: String })], ua.prototype, "subtitle", void 0), customElements.get("faserf-stat") || customElements.define("faserf-stat", ua);
// node_modules/@faserf/ui-core/dist/components/data-table.js
var da, fa = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, pa = class extends I {
	constructor() {
		super(...arguments), this.columns = [], this.rows = [], this.loading = !1, this.error = "", this.emptyTitle = "No records found", this.emptyDescription = "", this.caption = "";
	}
	render() {
		return this.loading ? M`<faserf-skeleton count="4" height="2.25rem"></faserf-skeleton>` : this.error ? M`
        <faserf-error-state
          heading="Failed to load data"
          .message=${hn(this.error)}
          @retry=${(e) => {
			e.stopPropagation(), this.dispatchEvent(new CustomEvent("retry", {
				bubbles: !0,
				composed: !0
			}));
		}}
        ></faserf-error-state>
      ` : this.rows.length ? M`
      <div class="table-wrap" data-faserf-data-table>
        <table role="table">
          ${this.caption ? M`<caption>${this.caption}</caption>` : null}
          <thead role="rowgroup">
            <tr role="row">
              ${this.columns.map((e) => M`<th scope="col" role="columnheader" class=${`align-${e.align ?? "left"}`}>${e.label}</th>`)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            ${this.rows.map((e) => M`
                <tr role="row">
                  ${this.columns.map((t) => M`
                      <td role="cell" data-label=${t.label} class=${`align-${t.align ?? "left"}`}>
                        ${mn(e[t.key])}
                      </td>
                    `)}
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    ` : M`
        <faserf-empty-state
          .heading=${this.emptyTitle}
          .description=${this.emptyDescription}
        ></faserf-empty-state>
      `;
	}
};
da = pa, da.styles = e`
    :host {
      display: block;
      container-type: inline-size;
    }
    .table-wrap {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    th,
    td {
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.16));
      text-align: start;
      font-variant-numeric: tabular-nums;
    }
    .align-left {
      text-align: start;
    }
    .align-right {
      text-align: end;
    }
    .align-center {
      text-align: center;
    }
    th {
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.06));
    }
    tr:last-child td {
      border-bottom: none;
    }
    @container (max-width: 34rem) {
      table,
      thead,
      tbody,
      tr,
      td {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }
      thead {
        display: none;
      }
      tr {
        border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
        padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-sm, 0.75rem);
      }
      td,
      td.align-left,
      td.align-right,
      td.align-center {
        display: flex;
        justify-content: space-between;
        gap: var(--faserf-space-sm, 0.75rem);
        border-bottom: none;
        padding: 4px 0;
        text-align: end;
      }
      td::before {
        content: attr(data-label);
        font-weight: 600;
        color: var(--faserf-text-muted, #94a3b8);
        text-align: start;
      }
    }
  `, fa([L({ type: Array })], pa.prototype, "columns", void 0), fa([L({ type: Array })], pa.prototype, "rows", void 0), fa([L({ type: Boolean })], pa.prototype, "loading", void 0), fa([L({ type: String })], pa.prototype, "error", void 0), fa([L({
	type: String,
	attribute: "empty-title"
})], pa.prototype, "emptyTitle", void 0), fa([L({
	type: String,
	attribute: "empty-description"
})], pa.prototype, "emptyDescription", void 0), fa([L({ type: String })], pa.prototype, "caption", void 0), customElements.get("faserf-data-table") || customElements.define("faserf-data-table", pa);
// node_modules/@faserf/ui-core/dist/components/charts.js
function ma(e, t = 64, n = 22, r = 2) {
	let i = e.filter((e) => typeof e == "number" && Number.isFinite(e));
	if (i.length < 2) return "";
	let a = Math.min(...i), o = Math.max(...i) - a || 1, s = Math.max(1, n - r * 2);
	return i.map((e, c) => {
		let l = c / (i.length - 1) * t, u = n - r - (e - a) / o * s;
		return `${l.toFixed(1)},${u.toFixed(1)}`;
	}).join(" ");
}
function ha(e, t = {}) {
	let n = t.width ?? 64, r = t.height ?? 22, i = ma(e, n, r);
	if (!i) return null;
	let a = t.color ?? "var(--faserf-accent)";
	return M`
    <svg
      role="img"
      aria-label=${t.label ?? "Trend sparkline"}
      viewBox="0 0 ${n} ${r}"
      preserveAspectRatio="none"
      style="width:${n}px;height:${r}px;overflow:visible;flex-shrink:0;"
    >
      <polyline
        fill="none"
        stroke=${a}
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        points=${i}
      />
    </svg>
  `;
}
function ga(e, t = {}) {
	if (!e.length) return M`<faserf-empty-state heading=${t.emptyHeading ?? "No breakdown data available"}></faserf-empty-state>`;
	let n = e.slice(0, t.maxItems ?? 12), r = Math.max(...n.map((e) => Math.max(0, e.pct ?? e.value)), 1);
	return M`
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${n.map((e) => {
		let n = Math.min(100, Math.max(0, (e.pct ?? e.value) / r * 100)), i = e.color ?? t.defaultColor ?? "var(--faserf-accent)", a = e.displayValue ?? fn(e.value), o = e.pct === void 0 ? null : `${e.pct.toFixed(1)}%`;
		return M`
          <div
            role=${t.onSelect ? "button" : "presentation"}
            tabindex=${t.onSelect ? "0" : "-1"}
            style="display:flex;flex-direction:column;gap:4px;cursor:${t.onSelect ? "pointer" : "default"};"
            @click=${() => t.onSelect?.(e.label)}
            @keydown=${(n) => {
			t.onSelect && (n.key === "Enter" || n.key === " ") && (n.preventDefault(), t.onSelect(e.label));
		}}
          >
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:var(--faserf-text-sm,0.875rem);">
              <span>${e.label}</span>
              <span class="faserf-num">
                <strong>${a}</strong>
                ${o ? M` <span style="color:var(--faserf-text-muted);">· ${o}</span>` : null}
              </span>
            </div>
            <div style="height:8px;border-radius:999px;background:var(--faserf-surface-2);overflow:hidden;">
              <div style="height:100%;width:${n.toFixed(1)}%;border-radius:999px;background:${i};transition:width 240ms var(--faserf-ease-emphasized);"></div>
            </div>
          </div>
        `;
	})}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-shell/styles.js
var _a = e`
  ${e`
  :host {
    position: relative;
    isolation: isolate;
    overflow-x: clip;
    display: block;
    min-height: 100dvh;
    background: var(--ha-panel-background, var(--primary-background-color, var(--faserf-bg)));
    color: var(--primary-text-color, var(--faserf-text));
    font-family: var(--ha-font-family-body, var(--faserf-font-sans));
    -webkit-font-smoothing: antialiased;
    --accent: var(--primary-color, var(--faserf-accent));
    --accent-fg: var(--text-primary-color, var(--faserf-on-accent));
    --surface: var(--ha-card-background, var(--card-background-color, var(--faserf-surface)));
    --surface-2: var(--secondary-background-color, var(--faserf-surface-2));
    --border: var(--divider-color, var(--faserf-border));
    --muted: var(--secondary-text-color, var(--faserf-text-muted));
    --pos: var(--success-color, var(--faserf-ok));
    --neg: var(--error-color, var(--faserf-err));
    --warn: var(--warning-color, var(--faserf-warn));
    --card-radius: var(--ha-card-border-radius, var(--faserf-radius-md));
    --ha-rail-width: 224px;
  }

  :host::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background: var(--ha-ui-ambient-mesh, none);
  }

  :host([data-faserf-oled])::before,
  :host([data-faserf-eco])::before {
    background: none;
  }

  .ha-topbar,
  .ha-content {
    position: relative;
    z-index: 1;
  }

  * {
    box-sizing: border-box;
  }

  .ha-topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    width: 100%;
    max-width: 100%;
    height: calc(56px + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px) max(10px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: var(--ha-panel-toolbar-background, var(--ha-ui-glass-elevated, var(--surface)));
    color: var(--app-header-text-color, var(--primary-text-color));
    border-bottom: 1px solid var(--ha-ui-glass-border, var(--border));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    transition:
      height 260ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      box-shadow 220ms ease,
      background 220ms ease;
  }

  :host([data-scroll-compact]) .ha-topbar {
    height: calc(46px + env(safe-area-inset-top, 0px));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
  }

  .ha-topbar-left,
  .ha-topbar-right {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .ha-topbar-left {
    flex: 1 1 auto;
    overflow: hidden;
  }

  .ha-topbar-right {
    flex: 0 0 auto;
  }

  @media (max-width: 519px) {
    .ha-topbar {
      gap: 4px;
      padding-left: max(4px, env(safe-area-inset-left, 0px));
      padding-right: max(6px, env(safe-area-inset-right, 0px));
    }
    .ha-topbar-left,
    .ha-topbar-right {
      gap: 2px;
    }
    .ha-topbar .ha-icon-btn {
      min-width: 38px;
      min-height: 38px;
      width: 38px;
      height: 38px;
    }
    .ha-topbar-title {
      font-size: 0.96rem;
    }
  }

  .ha-mobile-more-wrap {
    display: inline-flex;
    position: relative;
  }

  .ha-desktop-action {
    display: none !important;
  }

  @media (min-width: 520px) {
    .ha-mobile-more-wrap {
      display: none !important;
    }
    .ha-desktop-action {
      display: inline-flex !important;
    }
  }

  .ha-overflow-menu {
    position: absolute;
    top: 48px;
    right: 0;
    z-index: 60;
    min-width: 196px;
    max-width: calc(100vw - 24px);
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: 14px;
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-overflow-item {
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.84rem;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 10px;
    border-radius: 9px;
    text-align: left;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ha-overflow-item:hover {
    background: var(--surface-2);
  }

  .ha-topbar-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    margin-left: 2px;
  }

  .ha-topbar-icon {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: color-mix(in oklch, var(--accent) 16%, transparent);
    color: var(--accent);
  }

  .ha-topbar-title {
    margin: 0;
    font-size: 1.04rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-icon-btn {
    position: relative;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--app-header-text-color, var(--primary-text-color));
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.15s ease, transform 0.14s ease;
  }

  .ha-icon-btn:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-icon-btn:hover:not(:disabled) {
    background: var(--surface-2);
  }

  .ha-icon-btn:active:not(:disabled) {
    transform: scale(0.94);
  }

  .ha-icon-btn.active {
    color: var(--accent);
    background: color-mix(in oklch, var(--accent) 14%, transparent);
  }

  .ha-icon-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ha-badge-dot {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    border: 2px solid var(--app-header-background-color, var(--surface));
  }

  @keyframes ha-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .ha-spin {
    animation: ha-spin 0.9s linear infinite;
  }

  .ha-dock {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    z-index: 35;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    pointer-events: none;
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 1;
    will-change: transform, opacity;
    transition:
      transform 320ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      opacity 220ms ease;
  }

  :host([data-scroll-hidden]) .ha-dock {
    transform: translate3d(0, calc(100% + 28px), 0) scale(0.94);
    opacity: 0;
  }

  :host([data-scroll-hidden]) .ha-dock .ha-nav-strip,
  :host([data-scroll-hidden]) .ha-dock .ha-dock-action {
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-topbar,
    .ha-dock,
    .ha-icon-btn,
    .ha-nav-strip button,
    .ha-dock-action,
    .ha-skeleton {
      transition: none !important;
      animation: none !important;
    }
  }

  .ha-nav-strip {
    pointer-events: auto;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 480px;
    overflow: hidden;
    display: flex;
    align-items: stretch;
    justify-content: space-around;
    gap: 2px;
    padding: 4px;
    border-radius: 999px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
  }

  .ha-dock-action {
    pointer-events: auto;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    font: inherit;
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast, 200ms ease), color 160ms ease, border-color 160ms ease;
  }

  .ha-dock-action-label {
    display: none;
    font-size: 0.84rem;
    font-weight: 600;
  }
`}

  .ha-dock-action:hover {
    border-color: var(--accent);
  }

  .ha-dock-action:active {
    transform: scale(0.94);
  }

  .ha-dock-action.active {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 45%, var(--ha-ui-glass-border));
    background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
  }

  .ha-nav-strip button {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    min-height: var(--faserf-tap-min, 44px);
    border: none;
    border-radius: 999px;
    padding: 7px 8px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.69rem;
    font-weight: 600;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    cursor: pointer;
    transition: background 180ms ease, color 180ms ease, transform 140ms ease;
  }

  .ha-nav-strip button:focus-visible,
  .ha-dock-action:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-nav-strip button .ha-nav-label {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ha-nav-badge {
    font-size: 0.66rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    display: none;
  }

  .ha-nav-strip button:hover {
    color: var(--primary-text-color);
    background: var(--surface-2);
  }

  .ha-nav-strip button.active {
    background: color-mix(in oklch, var(--accent) 14%, transparent);
    color: var(--accent);
  }

  .ha-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 14px max(12px, env(safe-area-inset-right, 0px)) calc(104px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }

  .ha-kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }

  .ha-desktop-only {
    display: none;
  }

  .ha-mobile-only {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ha-mobile-row {
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  @keyframes ha-shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .ha-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      90deg,
      var(--surface-2) 25%,
      color-mix(in srgb, var(--muted) 18%, transparent) 50%,
      var(--surface-2) 75%
    );
    background-size: 200% 100%;
    animation: ha-shimmer 1.3s ease-in-out infinite;
  }

  .ha-toast {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(76px + env(safe-area-inset-bottom, 0px));
    z-index: 45;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-left: 4px solid var(--accent);
    backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    font-size: 0.85rem;
  }

  .ha-toast.ok {
    border-left-color: var(--pos);
  }

  .ha-toast.err {
    border-left-color: var(--neg);
  }

  @media (min-width: 641px) {
    .ha-kpi-grid {
      grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 12px;
    }
    .ha-desktop-only {
      display: block;
    }
    .ha-mobile-only {
      display: none;
    }
    .ha-dock {
      top: calc(56px + env(safe-area-inset-top, 0px) + 10px);
      bottom: auto;
    }
    .ha-content {
      padding-top: 76px;
      padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
    }
    .ha-toast {
      left: auto;
      right: max(20px, env(safe-area-inset-right, 0px));
      bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      max-width: 420px;
    }
  }

  @media (min-width: 960px) {
    .ha-topbar {
      padding-left: calc(var(--ha-rail-width) + 16px);
      padding-right: 18px;
    }
    .ha-dock {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: var(--ha-rail-width);
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      padding: calc(14px + env(safe-area-inset-top, 0px)) 10px calc(16px + env(safe-area-inset-bottom, 0px));
      background: var(--ha-ui-glass-elevated, var(--surface));
      border-right: 1px solid var(--ha-ui-glass-border, var(--border));
      backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      pointer-events: auto;
      gap: 12px;
      transform: none !important;
      opacity: 1 !important;
    }
    .ha-nav-strip {
      position: sticky;
      top: 14px;
      max-width: none;
      flex-direction: column;
      justify-content: flex-start;
      gap: 4px;
      padding: 0;
      border-radius: 0;
      background: transparent;
      border: none;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    .ha-nav-strip button {
      flex: 0 0 auto;
      flex-direction: row;
      justify-content: flex-start;
      gap: 10px;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 0.84rem;
    }
    .ha-nav-badge {
      display: inline-block;
      margin-left: auto;
    }
    .ha-dock-action {
      width: 100%;
      height: auto;
      border-radius: 12px;
      padding: 10px 12px;
      justify-content: flex-start;
      box-shadow: none;
      background: var(--surface-2);
    }
    .ha-dock-action-label {
      display: inline;
    }
    .ha-content {
      max-width: none;
      margin-left: var(--ha-rail-width);
      padding: 20px 24px 36px;
    }
  }
`;
function eo(e, t = !1) {
	let n = e || "/";
	try {
		let e = window.parent && window.parent !== window ? window.parent : window;
		if (e.history?.pushState) {
			t ? e.history.replaceState(e.history.state, "", n) : e.history.pushState(null, "", n), e.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } }));
			return;
		}
	} catch {}
	try {
		window.parent?.location?.assign(n);
	} catch {
		window.location.assign(n);
	}
}
function to(e, t) {
	let n = on(e), r = typeof t == "boolean" ? t : e.hass?.themes?.darkMode, i = n.theme === "auto" && typeof r == "boolean" ? r ? "dark" : "light" : n.theme;
	return sn(i, i === "dark" && n.oled, {
		root: e,
		persist: !1
	}), i;
}
function no(e, t, n, r = "Panel sections", i) {
	let a = M`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>
    </svg>
  `;
	return M`
    <div class="ha-dock">
      <nav class="ha-nav-strip" aria-label=${r}>
        ${e.map((e) => M`
            <button
              class=${t === e.id ? "active" : ""}
              aria-current=${t === e.id ? "page" : "false"}
              @click=${() => n(e.id)}
            >
              ${e.icon ?? N}
              <span class="ha-nav-label">${e.shortLabel ?? e.label}</span>
              ${e.badge === void 0 ? N : M`<span class="ha-nav-badge">${e.badge}</span>`}
            </button>
          `)}
      </nav>
      ${i ? M`
            <button
              class="ha-dock-action ${i.active ? "active" : ""}"
              title=${i.label ?? "Settings & About"}
              aria-label=${i.label ?? "Settings & About"}
              @click=${i.onClick}
            >
              ${i.icon ?? a}
              <span class="ha-dock-action-label">${i.label ?? "System"}</span>
            </button>
          ` : N}
    </div>
  `;
}
function ro(e, t = typeof window < "u" ? window.location.search : "", n = typeof window < "u" ? window.location.pathname : "", r = typeof window < "u" ? window.location.hash : "") {
	let i = new URLSearchParams(t), a = (
	// node_modules/@faserf/ha-ui/dist/ha-ui/panel-shell/routing.js
	function(e) {
		let t = (e || "").replace(/^#/, "").trim();
		return t ? t.includes("=") ? new URLSearchParams(t) : new URLSearchParams(`tab=${encodeURIComponent(t)}`) : new URLSearchParams();
	})(r), o = i.get("config_entry") || a.get("config_entry") || void 0, s = i.get("step") || a.get("step") || void 0, c = (i.get("tab") || i.get("view") || a.get("tab") || a.get("view") || "").toLowerCase(), l = (i.get("sub") || a.get("sub") || "").toLowerCase(), u = i.get("section") || a.get("section") || void 0, d = (n || "").replace(/\/+$/, "").toLowerCase();
	if (o || c === "settings" || c === "config" || d.endsWith("/settings") || d.endsWith("/config")) return {
		tab: "system",
		sysTab: "config",
		entryId: o,
		...s ? { stepId: s } : {}
	};
	if (c === "about" || d.endsWith("/about")) return {
		tab: "system",
		sysTab: "about",
		aboutSubTab: l === "readme" || l === "issues" || l === "overview" ? l : void 0,
		readmeSectionId: u
	};
	if (c === "custom" && e?.customSubpage?.enabled !== !1) return {
		tab: "custom",
		sysTab: "config"
	};
	if (c === "overview" && e?.overviewMode !== "disabled") return {
		tab: "overview",
		sysTab: "config"
	};
	let f = e?.startTab;
	return f === "settings" ? {
		tab: "system",
		sysTab: "config"
	} : f === "about" ? {
		tab: "system",
		sysTab: "about"
	} : f === "custom" && e?.customSubpage?.enabled !== !1 || e?.overviewMode === "disabled" && e?.customSubpage?.enabled !== !1 ? {
		tab: "custom",
		sysTab: "config"
	} : {
		tab: "overview",
		sysTab: "config"
	};
}
function io(e, t) {
	let n = `/config/integrations/integration/${encodeURIComponent(e)}`;
	return t ? `${n}#config_entry=${encodeURIComponent(t)}` : n;
}
e`
  .rf-card {
    background: var(--faserf-surface, var(--ha-card-background));
    border: 1px solid var(--faserf-border, var(--divider-color));
    border-radius: var(--faserf-radius-lg, 16px);
    padding: 0.875rem 1rem;
    color: var(--faserf-text, var(--primary-text-color));
  }
  .rf-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .rf-title-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
  }
  .rf-dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    flex: 0 0 auto;
    background: var(--faserf-text-subtle);
  }
  .rf-dot.is-online {
    background: var(--faserf-ok);
  }
  .rf-dot.is-offline {
    background: var(--faserf-err);
  }
  .rf-title {
    font-weight: 600;
    font-size: 0.95rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rf-sub {
    font-size: 0.8rem;
    color: var(--faserf-text-muted, var(--secondary-text-color));
  }
  .rf-actions {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
  .rf-btn {
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 0.75rem;
    border-radius: var(--faserf-radius-md, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: inherit;
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  .rf-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.5rem;
    margin-top: 0.75rem;
  }
  .rf-metric {
    background: var(--faserf-surface-2);
    border-radius: var(--faserf-radius-sm, 8px);
    padding: 0.5rem 0.65rem;
  }
  .rf-metric-label {
    font-size: 0.75rem;
    color: var(--faserf-text-muted);
  }
  .rf-metric-val {
    font-size: 0.95rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;
// node_modules/lit-html/directive.js
var ao = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, oo = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, 
// node_modules/lit-html/directives/unsafe-html.js
so = class extends oo {
	constructor(e) {
		if (super(e), this.it = N, e.type !== ao.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === N || e == null) return this._t = void 0, this.it = e;
		if (e === me) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
so.directiveName = "unsafeHTML", so.resultType = 1;
var co = ((e) => (...t) => ({
	_$litDirective$: e,
	values: t
}))(so), 
// node_modules/@faserf/ha-ui/dist/ha-ui/about-view-styles.js
lo = e`
  .ha-subtabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-subtab {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 8px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 180ms var(--ha-ui-spring);
  }
  .ha-subtab:focus-visible,
  .ha-link-tile:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-subtab.active {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, var(--accent-fg));
    border-color: transparent;
  }
  .ha-link-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-link-tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 13px 15px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg, var(--faserf-surface, var(--surface)));
    border: 1px solid var(--ha-ui-glass-border, var(--faserf-border, var(--border)));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast), border-color 180ms ease;
  }
  button.ha-link-tile {
    width: 100%;
  }
  .ha-link-tile:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }
  .ha-link-tile-sub {
    font-size: 0.74rem;
    color: var(--muted);
  }
  .ha-about-owner {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .ha-about-owner:hover {
    text-decoration: underline;
  }
  .ha-md h4 {
    margin: 14px 0 6px;
    font-size: 0.94rem;
    color: var(--primary-text-color);
  }
  .ha-md p,
  .ha-md li {
    font-size: 0.85rem;
    line-height: 1.55;
    color: var(--primary-text-color);
  }
  .ha-md code {
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
    font-size: 0.8em;
  }
  .ha-md pre {
    overflow-x: auto;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    font-size: 0.78rem;
  }
  .ha-md a {
    color: var(--accent);
  }
  .ha-issue-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 0;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    text-decoration: none;
    color: inherit;
  }
  .ha-issue-row:last-child {
    border-bottom: none;
  }
  .ha-issue-row:hover strong {
    color: var(--accent);
  }
  .ha-about-footer {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
    font-size: 0.75rem;
    color: var(--muted);
    text-align: center;
  }
  .ha-about-footer a {
    color: var(--accent);
    margin: 0 8px;
    text-decoration: none;
    font-weight: 500;
  }
  .ha-about-footer a:hover {
    text-decoration: underline;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-subtab,
    .ha-link-tile {
      transition: none !important;
    }
  }
`, 
// node_modules/@faserf/ha-ui/dist/ha-ui/primitives-styles.js
uo = e`
  .ha-glass-card,
  .ha-ui-card {
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: var(--card-radius, 14px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-card-box-shadow, 0 4px 18px rgba(0, 0, 0, 0.08));
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 16px;
    margin-bottom: 12px;
    contain: layout style;
    transition:
      transform var(--ha-ui-spring-fast),
      border-color 160ms ease,
      box-shadow 180ms ease;
  }

  .ha-glass-card.interactive:hover,
  .ha-ui-card.interactive:hover {
    border-color: color-mix(in srgb, var(--accent) 44%, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    transform: translate3d(0, -2px, 0);
  }

  .ha-glass-card.interactive:active,
  .ha-ui-card.interactive:active {
    transform: translate3d(0, 0, 0) scale(0.985);
  }

  .ha-hero-card {
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(
        120% 90% at 10% 0%,
        color-mix(in srgb, var(--accent) 16%, transparent) 0%,
        transparent 60%
      ),
      var(--ha-ui-glass-elevated);
    border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--ha-ui-glass-border));
    border-radius: calc(var(--card-radius, 14px) + 2px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    margin-bottom: 14px;
  }

  .ha-hero-eyebrow {
    font-size: 0.74rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
  }

  .ha-hero-value {
    font-size: clamp(1.7rem, 3.6vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    margin: 4px 0 6px;
    line-height: 1.1;
  }

  .ha-hero-sub {
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-ui-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--surface-2);
    color: var(--primary-text-color);
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .ha-ui-pill.pos {
    background: rgba(16, 185, 129, 0.14);
    border-color: rgba(16, 185, 129, 0.25);
    color: var(--pos);
  }

  .ha-ui-pill.neg {
    background: rgba(239, 68, 68, 0.14);
    border-color: rgba(239, 68, 68, 0.25);
    color: var(--neg);
  }

  .ha-ui-pill.warn {
    background: rgba(245, 158, 11, 0.14);
    border-color: rgba(245, 158, 11, 0.25);
    color: var(--warn);
  }

  .ha-ui-pill.accent {
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    border-color: color-mix(in srgb, var(--accent) 30%, transparent);
    color: color-mix(in srgb, var(--accent) 82%, var(--primary-text-color));
  }

  .ha-ui-btn {
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: 10px;
    padding: 8px 14px;
    cursor: pointer;
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    background: var(--surface);
    color: var(--primary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition:
      transform 120ms var(--ha-ui-spring),
      border-color 160ms ease,
      background-color 160ms ease;
  }

  .ha-ui-btn:hover:not(:disabled) {
    border-color: var(--accent);
  }

  .ha-ui-btn:active:not(:disabled) {
    transform: scale(0.97);
  }

  .ha-ui-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .ha-ui-btn.primary {
    background: var(--accent);
    color: var(--accent-fg, #ffffff);
    border-color: transparent;
  }

  .ha-ui-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgba(0, 0, 0, 0.56);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .ha-ui-modal {
    width: min(560px, 100%);
    max-height: 86vh;
    overflow-y: auto;
    border-radius: 16px;
    background: var(--ha-ui-glass-elevated);
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    animation: ha-modal-in 240ms var(--ha-ui-spring) both;
  }

  .ha-ui-empty {
    text-align: center;
    padding: 28px 16px;
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .ha-ui-empty-title {
    font-size: 0.96rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .ha-ui-skeleton {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    background: var(--surface-2);
    contain: strict;
  }

  .ha-ui-skeleton::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      color-mix(in srgb, var(--muted) 16%, transparent) 50%,
      transparent 100%
    );
    animation: ha-shimmer-gpu 1.35s var(--ha-ui-spring) infinite;
    will-change: transform;
  }

  @keyframes ha-shimmer-gpu {
    from {
      transform: translate3d(-100%, 0, 0);
    }
    to {
      transform: translate3d(100%, 0, 0);
    }
  }

  /* Shared layout, typography, and compact control utilities */
  .ha-stack { display: flex; flex-direction: column; gap: 12px; }
  .ha-stack-sm { display: flex; flex-direction: column; gap: 8px; }
  .ha-stack-xs { display: flex; flex-direction: column; gap: 4px; }
  .ha-row { display: flex; align-items: center; gap: 8px; }
  .ha-row-wrap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-between { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-around { display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 16px; }
  .ha-flex-1 { flex: 1; min-width: 0; }
  .ha-divider-top { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ha-ui-glass-border); }
  .ha-heading-sm { margin: 0; font-size: 0.96rem; font-weight: 600; }
  .ha-muted { color: var(--muted); font-size: 0.85rem; }
  .ha-caption { color: var(--muted); font-size: 0.76rem; }
  .ha-mono { font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace); }
  .ha-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .ha-text-pos { color: var(--pos); }
  .ha-text-warn { color: var(--warn); }
  .ha-text-neg { color: var(--neg); }
  .ha-text-accent { color: var(--accent); }
  .ha-check-label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.82rem; }
  .ha-card-danger { border-color: color-mix(in srgb, var(--neg) 45%, transparent); }
  .ha-ui-btn.sm { min-height: 28px; padding: 3px 9px; font-size: 0.74rem; border-radius: 8px; }
  .ha-ui-btn.danger { color: var(--neg); }
  .ha-ui-input-code {
    width: 100%; box-sizing: border-box; font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
    font-size: 0.78rem; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2); color: inherit;
  }
  a.ha-ui-btn { text-decoration: none; }
  .ha-card-warn { border-color: color-mix(in srgb, var(--warn) 45%, transparent); }
  .ha-kpi-value { font-size: 1.35rem; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .ha-kpi-value.lg { font-size: 1.45rem; }
  .ha-kpi-value.sm { font-size: 1.15rem; }
  .ha-kpi-label { font-size: 0.74rem; color: var(--muted); }
  .ha-code-block {
    margin: 0; padding: 10px; border-radius: 10px;
    background: var(--surface-2); overflow: auto; font-size: 0.76rem;
    font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
  }
  .ha-input {
    border: 1px solid var(--ha-ui-glass-border); border-radius: 10px;
    background: var(--surface-2); color: inherit; padding: 6px 10px;
    font-size: 0.82rem; font-weight: 400; text-align: left; box-sizing: border-box;
  }
  .ha-input.full { width: 100%; }
  .ha-btn-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .ha-btn-row.end { justify-content: flex-end; }
`;
// node_modules/@faserf/ha-ui/dist/ha-ui/primitives.js
function fo(e, t = "neutral") {
	return M`<span class="ha-ui-pill ${t === "neutral" ? "" : t}">${e}</span>`;
}
function po(e) {
	return M`
    <section class="ha-hero-card gpu-layer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div class="ha-hero-eyebrow">${e.eyebrow}</div>
          <div class="ha-hero-value">${e.value}</div>
          ${e.subtitle ? M`<div class="ha-hero-sub">${e.subtitle}</div>` : N}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${e.badge ?? N}
          ${e.actions ?? N}
        </div>
      </div>
    </section>
  `;
}
function mo(e = 4, t = 88) {
	return M`
    <div class="ha-kpi-grid" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: e }).map(() => M`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function ho(e = 4, t = 44) {
	return M`
    <div style="display:flex;flex-direction:column;gap:8px" aria-busy="true">
      ${Array.from({ length: e }).map(() => M`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function go(e) {
	return M`
    <div class="ha-ui-empty">
      <div class="ha-ui-empty-title">${e.title}</div>
      ${e.subtitle ? M`<div style="font-size:0.84rem;max-width:380px">${e.subtitle}</div>` : N}
      ${e.actionLabel && e.onAction ? M`<button class="ha-ui-btn primary" @click=${e.onAction}>${e.actionLabel}</button>` : N}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/about-view.js
var _o = 3e5, es = /* @__PURE__ */ new Map();
async function ts(e, t = !1, n) {
	if (!e) return [];
	let r = es.get(e);
	if (!t && r && Date.now() - r.at < _o) return r.items;
	let i = `/repos/${e}/issues?state=open&per_page=8`;
	if (n && typeof n.callWS == "function") try {
		let t = await n.callWS({
			type: "ha_sentinel/github_proxy",
			path: i
		});
		if (t?.status === 200 && Array.isArray(t.data)) {
			let n = t.data.filter((e) => !e.pull_request);
			return es.set(e, {
				at: Date.now(),
				items: n
			}), n;
		}
	} catch {}
	let a = typeof AbortController < "u" ? new AbortController() : void 0, o = a ? setTimeout(() => a.abort(), 5e3) : void 0;
	try {
		let t = await fetch(`https://api.github.com${i}`, {
			headers: { Accept: "application/vnd.github+json" },
			signal: a?.signal
		});
		if (!t.ok) throw Error(`GitHub API ${t.status}`);
		let n = (await t.json()).filter((e) => !e.pull_request);
		return es.set(e, {
			at: Date.now(),
			items: n
		}), n;
	} catch (e) {
		if (r) return r.items;
		throw e;
	} finally {
		o !== void 0 && clearTimeout(o);
	}
}
// node_modules/dompurify/dist/purify.es.mjs
function ns(e, t) {
	this.v = e, this.k = t;
}
function rs(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function is(e, t) {
	return function(e, t) {
		var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
		if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
		if (n != null) {
			var r, i, a, o, s = [], c = !0, l = !1;
			try {
				if (a = (n = n.call(e)).next, t === 0) {
					if (Object(n) !== n) return;
					c = !1;
				} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
			} catch (e) {
				l = !0, i = e;
			} finally {
				try {
					if (!c && (o = n.return) != null && (o = o.call(n), Object(o) !== o)) return;
				} finally {
					if (l) throw i;
				}
			}
			return s;
		}
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return rs(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? rs(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function as(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof ns;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
as.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, as.prototype.next = function(e) {
	return this._invoke("next", e);
}, as.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, as.prototype.return = function(e) {
	return this._invoke("return", e);
};
var os = Object.entries, ss = Object.keys, cs = Object.setPrototypeOf, ls = Object.getPrototypeOf, us = Object.getOwnPropertyDescriptor, ds = Object.freeze, V = Object.seal, fs = Object.create, ps = Reflect.apply, ms = Reflect.construct, H = W(Array.prototype.forEach), hs = W(Array.prototype.lastIndexOf), gs = W(Array.prototype.pop), _s = W(Array.prototype.push), ec = W(Array.prototype.slice), tc = W(Array.prototype.splice), nc = Array.isArray, rc = ol(Set), ic = W(Set.prototype.add), ac = W(Set.prototype.has), oc = W(Set.prototype.delete), sc = ol(Map), cc = W(Map.prototype.get), lc = W(Map.prototype.set), uc = W(String.prototype.toLowerCase), dc = W(String.prototype.toString), fc = W(String.prototype.match), pc = W(String.prototype.replace), mc = W(String.prototype.indexOf), hc = W(String.prototype.trim), gc = W(Number.prototype.toString), _c = W(Boolean.prototype.toString), el = typeof BigInt > "u" ? null : W(BigInt.prototype.toString), tl = typeof Symbol > "u" ? null : W(Symbol.prototype.toString), nl = W(Object.prototype.hasOwnProperty), rl = W(Object.prototype.toString), il = RegExp.prototype.test, U = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), ps(il, e, [t]);
}, al = ol(TypeError);
function W(e) {
	return function(t) {
		return ps(e, t, [...arguments].slice(1));
	};
}
function ol(e) {
	return function() {
		return ms(e, [...arguments]);
	};
}
function G(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : uc;
	if (cs(e, null), !nc(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		e[typeof i == "string" ? n(i) : i] = !0;
	}
	return e;
}
function sl(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t[n] = nl(e, n) ? e[n] : null;
	return t;
}
function cl(e) {
	let t = fs(null);
	for (let r of os(e)) {
		var n = is(r, 2);
		let e = n[0], i = n[1];
		t[e] = nc(i) ? sl(i) : i && typeof i == "object" && i.constructor === Object ? cl(i) : i;
	}
	return t;
}
function ll(e) {
	let t = fs(null), n = ss(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function ul(e, t) {
	for (; e !== null;) {
		let n = us(e, t);
		if (n) {
			if (n.get) return W(n.get);
			if (typeof n.value == "function") return W(n.value);
		}
		e = ls(e);
	}
	return function() {
		return null;
	};
}
var dl = ds(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), fl = ds(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), pl = ds([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), ml = ds([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), hl = ds(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), gl = ds([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"none"
]), _l = ds(["#text"]), eu = ds(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), tu = ds(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), nu = ds(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), ru = ds([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), iu = V(/{{[\w\W]*|^[\w\W]*}}/g), au = V(/<%[\w\W]*|^[\w\W]*%>/g), ou = V(/\${[\w\W]*/g), su = V(/{{|}}|\${|<%|%>/), cu = V(/[{}%$<]+$/g), lu = V(/[^\t\n\f\r ]/), uu = V(/\u0000/g), du = V(/^data-[\-\w.\u00B7-\uFFFF]+$/), fu = V(/^aria-[\-\w]+$/), pu = V(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), mu = V(/^(?:\w+script|data):/i), hu = V(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), gu = V(/^html$/i), _u = V(/^[a-z][.\w]*(-[.\w]+)+$/i), ed = V(/<[/\w!]/g), td = V(/<[/\w]/g), nd = V(/<[/\w]|^-?>|--!?>|<!-$/g), rd = V(/<\/no(script|embed|frames)/i), id = V(/\/>/i), ad = V(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), od = V(/^[\r\n\t ]+/), sd = V(/[{}$%<]/), cd = ds(G({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), ld = ds(G({}, ["textarea", "title"])), ud = ds(G({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), dd = function() {
	return typeof window > "u" ? null : window;
}, fd = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, pd = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, md = function(e, t, n, r) {
	let i = nl(r, "base") ? r.base : null;
	return nl(e, t) && nc(e[t]) ? G(i ? ll(i) : {}, e[t], r.transform) : n;
}, hd = function(e, t, n) {
	let r = nl(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? cl(r) : n;
};
function gd() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : dd(), t = (e) => gd(e);
	if (t.version = "3.5.3", t.removed = [], !e || !e.document || e.document.nodeType !== 9 || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = e.HTMLTemplateElement, a = e.Node, o = e.Element, s = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, u = e.trustedTypes, d = o.prototype, f = ul(d, "removeChild"), p = ul(d, "removeAttributeNode"), m = ul(d, "getAttributeNode"), h = ul(d, "nextSibling"), g = ul(d, "closest"), _ = ul(d, "childNodes"), v = ul(d, "lastChild"), y = ul(d, "previousSibling"), b = ul(d, "parentNode"), x = ul(d, "shadowRoot"), S = ul(d, "attributes"), C = ul(d, "localName"), w = a && a.prototype ? ul(a.prototype, "nodeType") : null, T = a && a.prototype ? ul(a.prototype, "nodeName") : null, E = a && a.prototype ? ul(a.prototype, "ownerDocument") : null, D = function(e) {
		return w ? w(e) : e.nodeType;
	}, O = function(e) {
		return T ? T(e) : e.nodeName;
	}, k = r.currentScript, ee = k && T && uc(T(k)) === "script" ? k : null, te = function(e, t) {
		for (; e !== null;) {
			let n = us(e, t);
			if (n) return n.get ? W(n.get) : null;
			e = ls(e);
		}
		return null;
	}(d, "namespaceURI"), A = function(e) {
		return te ? te(e) : e.namespaceURI;
	}, ne = function(e) {
		return D(e) === 1 ? S(e) : null;
	};
	if (typeof i == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let j, re = "", ie, ae = !1, oe = 0, se = function() {
		if (oe > 0) throw al("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ce = function(e, t) {
		se(), oe++;
		try {
			return j[e](t);
		} finally {
			oe--;
		}
	}, le = function(e) {
		return ce("createHTML", e);
	}, ue = function(e) {
		return ce("createScriptURL", e);
	}, de = function(e) {
		return j && un ? le(e) : e;
	}, fe = function() {
		return ae ||= (ie = fd(u, ee), !0), ie;
	}, M = n, pe = M.implementation, me = M.createNodeIterator, N = M.createDocumentFragment, he = M.getElementsByTagName, ge = r.importNode, _e = r.createElementNS, P = pd();
	t.isSupported = !!pe && typeof pe.createDocument == "function";
	let et = iu, tt = au, nt = ou, rt = du, it = fu, at = mu, ot = hu, st = _u, ct = pu, F = null, lt = G({}, [
		...dl,
		...fl,
		...pl,
		...hl,
		..._l
	]), I = null, ut = G({}, [
		...eu,
		...tu,
		...nu,
		...ru
	]), dt = null, L = null, R = null, ft = null, pt = null, mt = !0, ht = !0, gt = !1, _t = !0, en = !1, tn = !0, nn = !1, rn = !1, an = null, on = null, sn = !1, cn = !1, ln = !1, un = !1, dn = !0, fn = !1, pn = "user-content-", mn = !0, hn = !1, gn = null, _n = !1, er = null, tr = G({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), nr = null, rr = G({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ir = null, ar = G({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), or = "http://www.w3.org/1998/Math/MathML", sr = "http://www.w3.org/2000/svg", cr = "http://www.w3.org/1999/xhtml", lr = cr, ur = null, dr = G({}, [
		or,
		sr,
		cr
	], dc), fr = ds(G({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), pr = null, mr = ds(G({}, ["annotation-xml"])), hr = null, gr = ds(fs(null)), _r = G({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), ei = null, ti = ["application/xhtml+xml", "text/html"], z = null, ni = null, ri = null, ii = n.createElement("form"), ai = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, oi = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = cl(e), ei = ti.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, z = ei === "application/xhtml+xml" ? dc : uc, F = md(e, "ALLOWED_TAGS", lt, { transform: z }), I = md(e, "ALLOWED_ATTR", ut, { transform: z }), ur = md(e, "ALLOWED_NAMESPACES", dr, { transform: dc }), ir = md(e, "ADD_URI_SAFE_ATTR", ar, {
			transform: z,
			base: ar
		}), nr = md(e, "ADD_DATA_URI_TAGS", rr, {
			transform: z,
			base: rr
		}), er = md(e, "FORBID_CONTENTS", tr, { transform: z }), L = md(e, "FORBID_TAGS", fs(null), { transform: z }), R = md(e, "FORBID_ATTR", fs(null), { transform: z }), _n = nl(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? cl(e.USE_PROFILES) : e.USE_PROFILES : !1, mt = e.ALLOW_ARIA_ATTR !== !1, ht = e.ALLOW_DATA_ATTR !== !1, gt = e.ALLOW_UNKNOWN_PROTOCOLS || !1, _t = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, en = e.SAFE_FOR_TEMPLATES || !1, tn = e.SAFE_FOR_XML !== !1, nn = e.WHOLE_DOCUMENT || !1, cn = e.RETURN_DOM || !1, ln = e.RETURN_DOM_FRAGMENT || !1, un = e.RETURN_TRUSTED_TYPE || !1, sn = e.FORCE_BODY || !1, dn = e.SANITIZE_DOM !== !1, fn = e.SANITIZE_NAMED_PROPS || !1, mn = e.KEEP_CONTENT !== !1, hn = e.IN_PLACE || !1, ct = function(e) {
			if (!e) return !1;
			try {
				return U(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : pu, lr = typeof e.NAMESPACE == "string" ? e.NAMESPACE : cr, pr = hd(e, "MATHML_TEXT_INTEGRATION_POINTS", fr), hr = hd(e, "HTML_INTEGRATION_POINTS", mr);
		let t = hd(e, "CUSTOM_ELEMENT_HANDLING", gr);
		if (dt = fs(null), nl(t, "tagNameCheck") && ai(t.tagNameCheck) && (dt.tagNameCheck = t.tagNameCheck), nl(t, "attributeNameCheck") && ai(t.attributeNameCheck) && (dt.attributeNameCheck = t.attributeNameCheck), nl(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (dt.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), V(dt), en && (ht = !1), ln && (cn = !0), _n && ((nl(e, "ALLOWED_TAGS") || nl(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), F = G({}, _l), I = fs(null), _n.html === !0 && (G(F, dl), G(I, eu)), _n.svg === !0 && (G(F, fl), G(I, tu), G(I, ru)), _n.svgFilters === !0 && (G(F, pl), G(I, tu), G(I, ru)), _n.mathMl === !0 && (G(F, hl), G(I, nu), G(I, ru))), ft = null, pt = null, nl(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? ft = e.ADD_TAGS : nc(e.ADD_TAGS) && (F === lt && (F = ll(F)), G(F, e.ADD_TAGS, z))), nl(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? pt = e.ADD_ATTR : nc(e.ADD_ATTR) && (I === ut && (I = ll(I)), G(I, e.ADD_ATTR, z))), nl(e, "ADD_FORBID_CONTENTS") && nc(e.ADD_FORBID_CONTENTS) && (er === tr && (er = ll(er)), G(er, e.ADD_FORBID_CONTENTS, z)), mn && (F["#text"] = !0), nn && G(F, [
			"html",
			"head",
			"body"
		]), F.table && (F.tbody = !0, delete L.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw al("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw al("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = j;
			j = e.TRUSTED_TYPES_POLICY;
			try {
				re = le("");
			} catch (e) {
				throw j = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (j = void 0, re = "") : (j === void 0 && (j = fe()), j && typeof re == "string" && (re = le("")));
		ni = ds(e);
	}, si = G({}, [
		...fl,
		...pl,
		...ml
	]), ci = G({}, [...hl, ...gl]), li = function(e, t, n) {
		return t === cr ? e === "svg" : t === or ? e === "svg" && (n === "annotation-xml" || pr[n]) : !!si[e];
	}, ui = function(e, t, n) {
		return t === cr ? e === "math" : t === sr ? e === "math" && hr[n] : !!ci[e];
	}, di = function(e, t, n) {
		return t === sr && !hr[n] || t === or && !pr[n] ? !1 : !ci[e] && (_r[e] || !si[e]);
	}, fi = function(e) {
		let t = C(e);
		if (typeof t != "string") return !1;
		let n = z(t);
		return n === z(O(e)) || !dr[A(e)] ? !1 : !!(L[n] || !F[n] && !(ft && ft(n)));
	}, pi = function(e) {
		if (fi(e)) return !1;
		let t = A(e), n = uc(O(e)), r = b(e), i = lr, a = "template";
		return r && D(r) === 1 && (i = A(r), a = uc(O(r))), ur[t] ? t === sr ? li(n, i, a) : t === or ? ui(n, i, a) : t === cr ? di(n, i, a) : ei === "application/xhtml+xml" : !1;
	}, mi = function(e) {
		_s(t.removed, { element: e }), ea.unmarkVisited(e);
		let n = e ? b(e) : null;
		if (!n) throw al("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		f(n, e);
	}, hi = function(e, t, n) {
		try {
			p(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, gi = function(e, n, r) {
		if (!r) try {
			r = m(n, e);
		} catch {
			r = null;
		}
		if (_s(t.removed, {
			attribute: r || null,
			from: n
		}), r) hi(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (cn || ln) try {
				mi(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, _i = function(e, t) {
		return tn ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, ea = function(e) {
		let t = e.getAttributes, n = e.getAttributeNode, r = e.getChildNodes, i = e.getLastChild, a = e.getPreviousSibling, o = e.getParentNode, s = e.getShadowRoot, c = e.removeChild, l = e.MutationObserver, u = e.readNodeType, d = e.readNodeName, f = e.isDocumentFragment, p = e.stripAttributeNode, m = e.isPatchLinkageAttribute, h = e.transformCase, g = e.isAllowedAttribute, _ = e.isSafeForXml, v = e.getRemoved, y = e.createNodeIterator, b = e.sanitizeNode, x = e.runShadowNodeHooks, S = null, C = null, w = function() {
			return {
				visitedNodes: S,
				returnCounts: C
			};
		}, T = function() {
			S = rc(), C = sc();
		}, E = function(e) {
			S = e.visitedNodes, C = e.returnCounts;
		}, D = function(e, t) {
			let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
			for (; r.length > 0;) {
				let e = r.pop();
				if (t(e) === !1) continue;
				if (n && u(e) === 1) {
					let t = s(e);
					f(t) && r.push(t);
				}
				let o = i(e);
				for (; o;) r.push(o), o = a(o);
			}
		}, O = function(e, n) {
			let r = t(e);
			if (r) for (let t = r.length - 1; t >= 0; --t) {
				let i = r[t], a = i && i.name;
				typeof a == "string" && !(n && g(a)) && p(e, i, a);
			}
		}, k = function(e) {
			D(e, (e) => {
				u(e) === 1 && O(e, !0);
			});
		}, ee = function(e) {
			let t = r(e);
			t && H(ec(t), (t) => {
				try {
					c(e, t);
				} catch {}
			});
		}, te = function(e) {
			if (D(e, (e) => {
				u(e) === 1 && O(e, !0);
			}, !0), ee(e), u(e) === 1) {
				O(e, !1);
				let t = s(e);
				f(t) && ee(t);
			}
		}, A = function(e) {
			let t = [];
			return D(e, (e) => {
				t.push(e);
			}, !0), t;
		}, ne = function(e) {
			let t = null;
			return l && H(e, (e) => {
				u(e) === 1 && h(d(e)) === "selectedcontent" && (t ||= new l(() => void 0)).observe(e, { childList: !0 });
			}), t;
		}, j = function(e) {
			H(e.takeRecords(), (e) => {
				H(e.addedNodes, k), H(e.removedNodes, k);
			}), e.disconnect();
		}, re = function(e, t) {
			let n = rc();
			H(A(e), (e) => {
				u(e) === 1 && ic(n, e);
			}), H(t, (e) => {
				u(e) === 1 && !ac(n, e) && O(e, !0);
			});
		}, ie = function(e, t) {
			let n = !1;
			return H(v(), (t) => {
				if (nl(t, "element")) {
					let r = t.element;
					n ||= r === e, k(r);
				}
			}), re(e, t), n;
		}, ae = function(e, t) {
			te(e), ie(e, t);
		}, oe = "the tree kept changing during in-place sanitization; refusing to return it", se = function(e) {
			if (!S) return;
			ic(S, e);
			let t = cc(C, e);
			if (t !== void 0) {
				if (t >= 8) throw al(oe);
				lc(C, e, t + 1);
			}
		}, ce = function(e) {
			S && (oc(S, e), cc(C, e) === void 0 && lc(C, e, 0));
		}, le = function(e, t, n, r) {
			let i = y(e), a;
			for (; a = i.nextNode();) ac(r, a) && !ac(S, a) && (t && x(a), b(a, n));
		};
		return {
			saveTracking: w,
			startTracking: T,
			restoreTracking: E,
			markVisited: se,
			unmarkVisited: ce,
			neutralizeSubtree: k,
			neutralizePatchLinkage: function(e) {
				_() && D(e, (t) => {
					let r = u(t);
					if (r === 7 || r === 8 && U(td, t.data)) {
						let n = t === e ? null : o(t);
						return n && (_s(v(), { element: t }), c(n, t)), !1;
					}
					if (r === 1) {
						let e = n(t, "patchsrc");
						e && p(t, e, "patchsrc");
						let r = n(t, "for");
						r && m("for", h(d(t))) && p(t, r, "for");
					}
					return !0;
				});
			},
			collectLiveNodes: A,
			observeMirrorTargets: ne,
			neutralizeMirrorCopies: j,
			sanitizeUnvisitedNodes: function(e, t) {
				let n = S, r = null, i = () => (r || (r = rc(), H(t, (e) => {
					ic(r, e);
				})), r);
				for (let t = 0;; t++) {
					let r = A(e), a = [e], o = !1;
					if (H(r, (e) => {
						u(e) === 11 ? _s(a, e) : !o && !ac(n, e) && (o = ac(i(), e));
					}), !o) return;
					if (t >= 8) throw al(oe);
					H(a, (t, n) => {
						le(t, n > 0, e, i());
					});
				}
			},
			neutralizeDiscarded: ie,
			failClosed: ae
		};
	}({
		getAttributes: S,
		getAttributeNode: m,
		getChildNodes: _,
		getLastChild: v,
		getPreviousSibling: y,
		getParentNode: b,
		getShadowRoot: x,
		removeChild: f,
		MutationObserver: l,
		readNodeType: D,
		readNodeName: O,
		isDocumentFragment: (e) => pa(e),
		stripAttributeNode: hi,
		isPatchLinkageAttribute: _i,
		transformCase: (e) => z(e),
		isAllowedAttribute: (e) => !!I[z(e)],
		isSafeForXml: () => tn,
		getRemoved: () => t.removed,
		createNodeIterator: (e) => ra(e),
		sanitizeNode(e, t) {
			mo(e, t);
		},
		runShadowNodeHooks(e) {
			ha(P.uponSanitizeShadowNode, e, null);
		}
	}), ta = function(e) {
		let t = _(e)[0];
		t && uc(O(t)) === "remove" && mi(t);
	}, na = function(e) {
		let t = null, r = null;
		if (sn) e = "<remove></remove>" + e;
		else {
			let t = fc(e, od);
			r = t && t[0];
		}
		ei === "application/xhtml+xml" && lr === cr && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = j ? le(e) : e;
		if (lr === cr) try {
			t = new c().parseFromString(i, ei);
		} catch {}
		if (!t || !t.documentElement) {
			t = pe.createDocument(lr, "template", null);
			try {
				t.documentElement.innerHTML = i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return sn && ta(a), e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), lr === cr ? he.call(t, nn ? "html" : "body")[0] : nn ? t.documentElement : a;
	}, ra = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = E ? E(e) : e.ownerDocument;
		return me.call(n || e, e, (t ? 0 : s.SHOW_ELEMENT) | s.SHOW_COMMENT | s.SHOW_TEXT | s.SHOW_PROCESSING_INSTRUCTION | s.SHOW_CDATA_SECTION, null);
	}, ia = function(e) {
		return e = pc(e, et, " "), e = pc(e, tt, " "), e = pc(e, nt, " ");
	}, B = function(e) {
		ua(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && H(t, (e) => {
			pa(e.content) && B(e.content);
		});
	}, aa = G({}, [
		"table",
		"tbody",
		"thead",
		"tfoot",
		"tr",
		"colgroup"
	]), oa = G({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), sa = function(e) {
		if (ei === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && H(t, (t) => {
			H(ec(_(t)), (n) => {
				let r = D(n);
				if (!(r === 3 ? U(lu, n.data) : r === 1 && !oa[uc(O(n))])) return;
				let i = t;
				for (; i && uc(O(i)) !== "table";) i = i === e ? null : b(i);
				let a = i && i !== e ? b(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, ca = function(e) {
		if (ei === "application/xhtml+xml") return !1;
		if (D(e) === 1 && aa[uc(O(e))]) return !0;
		let t = e.querySelectorAll?.call(e, "caption,col,colgroup,tbody,td,tfoot,th,thead,tr"), n = !1;
		if (t && H(t, (e) => {
			n ||= !g(e, "table");
		}), n) return !0;
		let r = e.querySelectorAll?.call(e, "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr");
		return !r || r.length === 0 ? !1 : (H(r, (e) => {
			if (n) return;
			let t = b(e), r = t && D(t) === 1 ? g(t, "table,caption,td,th") : null;
			r && uc(O(r)) !== "table" && (n = !0);
		}), n);
	}, la = function(e, t) {
		return mc(e, "{") !== -1 && mc(t, "{") !== -1 || mc(e, "}") !== -1 && mc(t, "}") !== -1 || mc(e, "$") !== -1 && mc(t, "{") !== -1 || mc(e, "<") !== -1 && mc(t, "%") !== -1 || mc(e, "%") !== -1 && mc(t, ">") !== -1;
	}, ua = function(e) {
		sa(e), e.normalize();
		let t = ra(e, !0), n = null, r = [], i = "", a = "", o = t.nextNode();
		for (; o;) {
			let e = o.data;
			if (U(uu, e) && (e = pc(e, uu, ""), o.data = e), U(su, e) && (e = ia(e), o.data = e), e && D(o) === 3) {
				let t = e[0], s = e.slice(-1);
				if (mc("{}%$<", s) !== -1 && (i += s, _s(r, o)), mc("{}%>", t) !== -1 && (a += t), n) {
					let t = n.data;
					U(su, t[t.length - 1] + e[0]) && (n.data = ia(t + e[0]));
				}
				n = o;
			}
			o = t.nextNode();
		}
		la(i, a) && ca(e) && H(r, (e) => {
			e.data = pc(e.data, cu, "");
		});
	}, da = function(e) {
		let t = T ? T(e) : null;
		return typeof t != "string" || z(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== S(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== w(e) || e.childNodes !== _(e);
	}, fa = function(e) {
		if (!w || typeof e != "object" || !e) return null;
		try {
			let t = w(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, pa = function(e) {
		return fa(e) === 11;
	}, ma = function(e) {
		return fa(e) !== null;
	};
	function ha(e, n, r) {
		e.length !== 0 && H(e, (e) => {
			e.call(t, n, r, ni);
		});
	}
	let ga = function(e, t) {
		let n = !!ud[t], r = !!cd[t];
		return !n && !r && !ld[t] || A(e) !== cr ? !1 : n ? e.hasChildNodes() : ma(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && U(ed, e.textContent);
	}, _a = function(e) {
		let t = [], n = !1, r = !1;
		if (H(ec(_(e)), (e) => {
			let i = D(e);
			i === 8 ? n = !0 : i === 1 ? r = !0 : _s(t, e);
		}), !n || r) return !0;
		try {
			let n = _e.call(E(e), A(e), C(e));
			return H(t, (e) => {
				n.appendChild(e.cloneNode());
			}), U(ed, n.innerHTML);
		} catch {
			return !0;
		}
	}, eo = function(e, t, n, r) {
		return !!(tn && n === 1 && (t !== "body" || b(e) !== r) && e.hasChildNodes() && !ma(e.firstElementChild) && U(ed, e.textContent) && U(ed, e.innerHTML) && _a(e) || tn && n === 1 && ga(e, t) || n === 7 || en && n === 1 && U(sd, t) || tn && n === 8 && U(nd, e.data));
	}, to = function(e, t) {
		return e instanceof RegExp ? U(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, no = function(e, t, n) {
		if (!L[t] && co(t) && to(dt.tagNameCheck, t)) return !1;
		if (mn && !er[t] && !er[uc(t)]) {
			let t = b(e), r = _(e);
			if (r && t && e !== n) {
				let n = ec(r);
				for (let r = n.length - 1; r >= 0; --r) t.insertBefore(n[r], h(e));
			}
		}
		return mi(e), !0;
	}, ro = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? ll(t) : t;
	}, io = function(e, t) {
		return e === t || b(e) !== null ? !1 : (hn && ea.neutralizeSubtree(e), ea.unmarkVisited(e), !0);
	}, ao = function(e, n) {
		if (ea.markVisited(e), ha(P.beforeSanitizeElements, e, null), io(e, n)) return !0;
		if (da(e)) return mi(e), !0;
		let r = z(O(e)), i = D(e);
		if (F = ro(P.uponSanitizeElement, F, lt, an), ha(P.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: F
		}), io(e, n)) return !0;
		if (eo(e, r, i, n)) return mi(e), !0;
		if ((L[r] || !F[r] && !(ft && ft(r))) && no(e, r, n)) return !0;
		if (i === 1 && !pi(e) || (r === "noscript" || r === "noembed" || r === "noframes") && U(rd, e.innerHTML)) return mi(e), !0;
		if (en && i === 3) {
			let n = e.textContent, r = ia(n);
			n !== r && (_s(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return ha(P.afterSanitizeElements, e, null), io(e, n);
	}, oo = function(e, t, r) {
		if (R[t] || _i(t, e) || dn && (t === "id" || t === "name") && (r in n || r in ii)) return !1;
		if (ht && U(rt, t) || mt && U(it, t)) return !0;
		if (!(I[t] || pt && pt(t, e))) return co(e) && to(dt.tagNameCheck, e) && to(dt.attributeNameCheck, t, e) || t === "is" && dt.allowCustomizedBuiltInElements && to(dt.tagNameCheck, r);
		if (ir[t]) return !0;
		let i = pc(r, ot, "");
		return U(ct, i) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && mc(r, "data:") === 0 && nr[e] || gt && !U(at, i) ? !0 : !r;
	}, so = G({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), co = function(e) {
		return !so[uc(e)] && U(st, e);
	}, lo = function(e, t, n, r) {
		if (j && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return le(r);
			case "TrustedScriptURL": return ue(r);
		}
		return r;
	}, uo = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !da(e) || (mi(e), !1);
		} catch {
			return gi(t, e), !1;
		}
	}, fo = function(e, t) {
		return tn && U(ad, t) || en && U(sd, e) ? !0 : uc(e) === "attributename" && mc(t, "href") !== -1;
	}, po = function(e, n) {
		if (ha(P.beforeSanitizeAttributes, e, null), io(e, n)) return;
		let r = ne(e);
		if (!r || da(e)) return;
		I = ro(P.uponSanitizeAttribute, I, ut, on);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: I,
			forceKeepAttr: void 0
		}, a = r.length, o = z(O(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = z(s), d = s === "value" ? l : hc(l), f = !1;
			i.attrName = u, i.attrValue = d, i.keepAttr = !0, i.forceKeepAttr = void 0, ha(P.uponSanitizeAttribute, e, i), d = i.attrValue, (n.ownerElement !== null || m(e, s)) && (fn && (u === "id" || u === "name") && mc(d, pn) !== 0 && (gi(s, e, n), d = pn + d, f = !0), fo(s, d) ? gi(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !_t && U(id, d) ? gi(s, e, n) : (en && (d = ia(d)), oo(o, u, d) ? (d = lo(o, u, c, d)) !== l && (!f && !c && m(e, s) !== n && (gi(s, e, n), f = !0), uo(e, s, c, d) && f && gs(t.removed)) : gi(s, e, n)) : gi(s, e, n)));
		}
		ha(P.afterSanitizeAttributes, e, null), io(e, n);
	}, mo = function(e, t) {
		ao(e, t), po(e, t), pa(e.content) && _o(e.content);
	}, ho = function(e) {
		if (!F.selectedcontent && !ft) return;
		let t = e.querySelectorAll?.call(e, "selectedcontent");
		t && t.length !== 0 && H(ec(t), (e) => {
			let t = ra(e), n = t.nextNode();
			for (; n = t.nextNode();) mo(n, e);
		});
	}, go = function(e) {
		return gn !== null && ac(gn, e);
	}, _o = function(e) {
		gn && ic(gn, e);
		let t = null, n = ra(e);
		for (ha(P.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (ha(P.uponSanitizeShadowNode, t, null), mo(t, e), D(t) === 1) {
			let e = x(t);
			pa(e) && !go(e) && (es(e), _o(e));
		}
		ho(e), en && ua(e), ha(P.afterSanitizeShadowDOM, e, null);
	}, es = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				go(e.shadow) || _o(e.shadow);
				continue;
			}
			let n = e.node, r = D(n) === 1, i = v(n);
			for (; i;) t.push({
				node: i,
				shadow: null
			}), i = y(i);
			if (r) {
				let e = T ? T(n) : null;
				if (typeof e == "string" && z(e) === "template") {
					let e = n.content;
					pa(e) && t.push({
						node: e,
						shadow: null
					});
				}
				let r = x(n);
				pa(r) && t.push({
					node: null,
					shadow: r
				}, {
					node: r,
					shadow: null
				});
			}
		}
	}, ts = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (typeof (e ||= "") != "string" && !ma(e) && typeof (e = function(e) {
			switch (typeof e) {
				case "string": return e;
				case "number": return gc(e);
				case "boolean": return _c(e);
				case "bigint": return el ? el(e) : "0";
				case "symbol": return tl ? tl(e) : "Symbol()";
				case "undefined": return rl(e);
				case "function":
				case "object": {
					if (e === null) return rl(e);
					let t = ul(e, "toString");
					if (typeof t == "function") {
						let n = t(e);
						return typeof n == "string" ? n : rl(n);
					}
					return rl(e);
				}
				default: return rl(e);
			}
		}(e)) != "string") throw al("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		rn ? (F = an, I = on) : oi(n), ri = ni, t.removed = [];
		let c = hn && typeof e != "string" && ma(e), l = [], u = ea.saveTracking();
		if (gn = ma(e) ? rc() : null, c) {
			ea.neutralizePatchLinkage(e), l = ea.collectLiveNodes(e);
			let t = O(e);
			if (typeof t == "string") {
				let n = z(t), r = !!F[n] && !L[n];
				if (!r && !L[n]) try {
					r = !!(ft && ft(n)) || D(e) === 1 && A(e) === cr && co(n) && to(dt.tagNameCheck, n);
				} catch (t) {
					throw ea.failClosed(e, l), t;
				}
				if (!r) throw ea.failClosed(e, l), al("root node is forbidden and cannot be sanitized in-place");
			}
			if (da(e)) throw ea.failClosed(e, l), al("root node is clobbered and cannot be sanitized in-place");
			ea.startTracking();
		} else if (ma(e)) {
			i = na("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === 1 && A(a) === cr;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), es(i);
		} else {
			if (!cn && !en && !nn && mc(e, "<") === -1) return de(e);
			if (!(i = na(e))) return cn ? null : un ? re : "";
		}
		let d = c ? e : i, f = null;
		try {
			c && (f = ea.observeMirrorTargets(l), es(e));
			let t = ra(d);
			for (; o = t.nextNode();) mo(o, d);
			c ? ea.sanitizeUnvisitedNodes(e, l) : ho(i);
		} catch (t) {
			throw c && ea.failClosed(e, l), t;
		} finally {
			f && ea.neutralizeMirrorCopies(f), ea.restoreTracking(u);
		}
		if (c) {
			if (ea.neutralizeDiscarded(e, l)) throw al("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return en && B(e), e;
		}
		if (cn) {
			if (en && B(i), ln) for (s = N.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (I.shadowroot || I.shadowrootmode) && (s = ge.call(r, s, !0)), s;
		}
		en && ua(i);
		let p = nn ? i.outerHTML : i.innerHTML;
		return nn && F["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && U(gu, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), de(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ri, i = F, a = I, o = t.removed, s = gn;
		ri = null;
		try {
			return ts(e, n);
		} finally {
			ri = r, gn = s, r && (rn || oi(r), F = i, I = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		oi(e), rn = !0, an = F, on = I;
	}, t.clearConfig = function() {
		ni = null, rn = !1, an = null, on = null, j = ie, re = "";
	}, t.isValidAttribute = function(e, t, n) {
		ni || oi({});
		let r = z(e), i = z(t);
		return typeof n == "string" && (fo(t, n) || !_t && U(id, n)) ? !1 : oo(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && nl(P, e) && _s(P[e], t);
	}, t.removeHook = function(e, t) {
		if (nl(P, e)) {
			if (t !== void 0) {
				let n = hs(P[e], t);
				return n === -1 ? void 0 : tc(P[e], n, 1)[0];
			}
			return gs(P[e]);
		}
	}, t.removeHooks = function(e) {
		nl(P, e) && (P[e] = []);
	}, t.removeAllHooks = function() {
		P = pd();
	}, t;
}
gd();
// \0@oxc-project+runtime@0.164.0/helpers/esm/typeof.js
function _d(e) {
	"@babel/helpers - typeof";
	return _d = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, _d(e);
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/defineProperty.js
function K(e, t, n) {
	return (t = (
	// \0@oxc-project+runtime@0.164.0/helpers/esm/toPropertyKey.js
	function(e) {
		var t = (
		// \0@oxc-project+runtime@0.164.0/helpers/esm/toPrimitive.js
		function(e, t) {
			if (_d(e) != "object" || !e) return e;
			var n;
			if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
				var r = n.call(e, t);
				if (_d(r) != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		})(e, "string");
		return _d(t) == "symbol" ? t : t + "";
	})(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/checkPrivateRedeclaration.js
function ef(e, t) {
	if (t.has(e)) throw TypeError("Cannot initialize the same private elements twice on an object");
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/classPrivateMethodInitSpec.js
function tf(e, t) {
	ef(e, t), t.add(e);
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/classPrivateFieldInitSpec.js
function nf(e, t, n) {
	ef(e, t), t.set(e, n);
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/assertClassBrand.js
function q(e, t, n) {
	if (typeof e == "function" ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
	throw TypeError("Private element is not present on this object");
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/classPrivateFieldGet2.js
function rf(e, t) {
	return e.get(q(e, t));
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/classPrivateFieldSet2.js
function af(e, t, n) {
	return e.set(q(e, t), n), n;
}
// node_modules/marked/lib/marked.esm.js
var of, sf, cf, lf, uf, df;
function ff() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var pf = ff();
function mf(e) {
	pf = e;
}
var hf = { exec: () => null };
function gf(e) {
	let t = [];
	return (n) => {
		let r = Math.max(0, Math.min(3, n - 1)), i = t[r];
		return i || (i = e(r), t[r] = i), i;
	};
}
var _f = /(^|[^\[])\^/g;
function J(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(_f, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var ep = ((e = "") => {
	try {
		return !!RegExp("(?<=1)(?<!1)" + e);
	} catch {
		return !1;
	}
})(), tp = /(?!-[ \t])(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?/, np = J(/^ *([^\n ][^\n]*)\n {0,3}(delimiter)/).replace("delimiter", tp).getRegex(), rp = /\[[\t\fxX\p{Z}]\]/u, ip = {
	codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
	codeTrailingBlankLine: /\n[ \t]+$/,
	listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,
	indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/,
	beginningSpace: /^[ \t]{1,3}/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	endingSpaceTabChar: /[ \t]$/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	leadingSpaceTab: /^[ \t]+/,
	leadingSpaceTabGlobal: /^[ \t]+/gm,
	multipleSpaceGlobal: /\s+/g,
	multipleSpaceTabGlobal: /[ \t\r\n]+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm,
	blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,
	blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/,
	blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,
	nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,
	onlyMarkers: /^[-*+>\d.) \t]*[-*+>.)][ \t]*$/,
	listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/,
	setextContinuationIndent: /\n[ \t]+/g,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: J(/^marker[ \t]+\S/, "u").replace("marker", rp).getRegex(),
	listReplaceTask: J(/^marker[ \t]+/, "u").replace("marker", rp).getRegex(),
	listTaskCheckbox: rp,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<([^\n]*)>$/,
	tableHeader: J(/^header(?:\n|$)/).replace("header", np).getRegex(),
	tableDelimiter: /[:|]/,
	tableDelimiterRow: J(/^(?=[- \t]*[:|])[ \t]*delimiter$/).replace("delimiter", tp).getRegex(),
	tableContent: /[^ \t\r\n]/,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignChars: /^\||\|[ \t]*$/g,
	tableAlignRight: /^[ \t]*-+:[ \t]*$/,
	tableAlignCenter: /^[ \t]*:-+:[ \t]*$/,
	tableAlignLeft: /^[ \t]*:-+[ \t]*$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}\p{M}\p{Cf}]/u,
	backtickRunOrEscape: /`+|\\([\p{P}\p{S}])/gu,
	numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
	numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	caret: _f,
	percentDecode: /%25/g,
	unchangedUrl: /^[\w\-.!~*'();/?:@&=+$,#%]*$/,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: gf((e) => RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),
	hrRegex: gf((e) => RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),
	fencesBeginRegex: gf((e) => RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),
	headingBeginRegex: gf((e) => RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),
	pedanticHeadingBeginRegex: gf((e) => RegExp(`^ {0,${e}}#`)),
	htmlBeginRegex: gf((e) => RegExp(`^ {0,${e}}(?:</?(?:${fp})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")),
	blockquoteBeginRegex: gf((e) => RegExp(`^ {0,${e}}>`)),
	nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,
	nestedListMarkerSpace: /^([*+-]|\d{1,9}[.)])[ \t]+/,
	listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/,
	orderedListText: /^ {0,3}\d{1,9}[.)][ \t]+[^ \t\n]/
}, ap = /^(?:[ \t]*(?:\n|$))+/, op = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, sp = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/, cp = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, lp = /^ {0,3}(#{1,6})(?=[ \t\n]|$)([^\n]*)(?:\n+|$)/, up = / {0,3}#{1,6}(?:[ \t\n]|$)/, dp = / {0,3}(?:[*+-]|\d{1,9}[.)])/, fp = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", pp = J(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", fp).getRegex(), mp = /^(?!bull |blockCode|fences|blockquote|heading|html)((?:lineChar|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, hp = (e, t, n = ip.listInterruptsParagraph) => J(e).replace(/listInterrupt/g, n).replace(/bull/g, dp).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, t).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, pp).getRegex(), gp = hp(J(mp).replace("lineChar", /[^\n]/).getRegex(), up), _p = /^(?!listInterrupt|fences|blockquote|heading|html)((?:[^\n]|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, em = /^(?:bull |blockCode)/, tm = /^(?:[ \t]*(?:\n|$)|listInterrupt|fences|blockquote|heading|hr|html)/, nm = /\n(?:[ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html)/, Y = {
	...ip,
	lheadingStartBlocker: hp(em, up),
	lheadingLineInterrupt: hp(tm, up),
	lheadingContInterrupt: hp(nm, up)
}, rm = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, im = /^[^\n]+/, am = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, om = J(/^ {0,3}\[(label)\]:[ \t]*(?:\n[ \t]*)?([^<\x00-\x20\x7f][^\x00-\x20\x7f]*|<(?:\\.|[^\n<>\\])*>)(?:(?:[ \t]+(?:\n[ \t]*)?|[ \t]*\n[ \t]*)(title))?[ \t]*(?:\n+|$)/).replace("label", am).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(), sm = J(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, dp).getRegex(), cm = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, lm = /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/, um = J("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", cm).replace("tag", fp).replace("attribute", lm).getRegex(), dm = (e, t = up, n = !1) => J(rm).replace("hr", cp).replace("heading", t).replace("|lheading", "").replace(n ? "table" : "|table", n ? Y.tableHeader : "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", e).replace("html", pp).getRegex(), fm = dm(Y.listInterruptsParagraph), pm = dm(Y.listInterruptsParagraph, up, !0), mm = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/, hm = dm(mm), gm = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/, _m = (e) => J(/^(first)(?:next)*/).replace("first", J(gm).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", J(gm).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, e).getRegex(), eh = {
	blockquote: _m(hm),
	code: op,
	def: om,
	fences: sp,
	heading: lp,
	hr: cp,
	html: um,
	lheading: gp,
	lheadingAfterDef: hp(_p, up),
	list: sm,
	newline: ap,
	paragraph: fm,
	table: hf,
	text: im
}, th = J(/ {0,3}<(?:(?!(?:script|pre|style|textarea)(?![a-z0-9-]))[a-z][a-z0-9-]*(?:attribute)*?[ \t]*\/?|\/[a-z][a-z0-9-]*[ \t]*)>[ \t]*(?:\n|$)/, "i").replace("attribute", lm).getRegex(), nh = J(/^header(?:\n((?:(?![ \t]*\n|hr|heading|blockquote|code|fences|list|html|tagLine)[^\n]*(?:\n|$))*)\n*|$)/, "i").replace("header", np).replace("hr", cp).replace("heading", up).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", mm).replace("html", pp).replace("tagLine", th).getRegex(), rh = {
	...eh,
	table: nh,
	paragraph: pm
}, ih = / {0,3}#{1,6}(?:\s|$)/, ah = hp(J(mp).replace("lineChar", /./).getRegex(), ih, /bull /), oh = {
	...eh,
	blockquote: _m(dm(mm, ih)),
	html: J("^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))").replace("comment", cm).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: hf,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: J(rm).replace("hr", cp).replace("heading", " *#{1,6} *[^\n]").replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", ah).getRegex()
}, sh = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, ch = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, lh = /^( {2,}|\\)\n(?![ \t\n]*$)[ \t]*/, uh = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, dh = /[\p{P}\p{S}]/u, fh = /[\s\p{P}\p{S}]/u, ph = /[^\s\p{P}\p{S}]/u, mh = J(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, fh).getRegex(), hh = /[\p{Pi}\p{Ps}"']/u, gh = /(?!~)[\p{P}\p{S}]/u, _h = /(?!~)[\s\p{P}\p{S}]/u, eg = /(?:[^\s\p{P}\p{S}]|~)/u, tg = J(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", ep ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(), ng = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, rg = J(ng, "u").replace(/punct/g, dh).getRegex(), ig = J(ng, "u").replace(/punct/g, gh).getRegex(), ag = J(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, "u").replace(/openQuote/g, hh).replace(/punct/g, dh).getRegex(), og = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", sg = J(og, "gu").replace(/notPunctSpace/g, ph).replace(/punctSpace/g, fh).replace(/punct/g, dh).getRegex(), cg = J(og, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${ph.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, eg).replace(/punctSpace/g, _h).replace(/punct/g, gh).getRegex(), lg = J("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ph).replace(/punctSpace/g, fh).replace(/punct/g, dh).getRegex(), ug = J("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ph).replace(/punctSpace/g, fh).replace(/punct/g, dh).getRegex(), dg = J("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ph).replace(/punctSpace/g, fh).replace(/punct/g, dh).getRegex(), fg = J(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, dh).getRegex(), pg = J("^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, ph).replace(/punctSpace/g, fh).replace(/punct/g, dh).getRegex(), mg = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g, hg = J(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, dh).getRegex(), gg = J(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), _g = J(cm).replace("(?:-->|$)", "-->").getRegex(), e_ = J("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z][\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", _g).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), t_ = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, n_ = J(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", t_).getRegex(), r_ = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, i_ = J(/\((?:char)*\)/).replace("char", r_).getRegex(), a_ = J(/\((?:char|p1)*\)/).replace("char", r_).replace("p1", i_).getRegex(), o_ = J(/\((?:char|p2)*\)/).replace("char", r_).replace("p2", a_).getRegex(), s_ = J(/(?!<)(?:char|p3)+/).replace("char", r_).replace("p3", o_).getRegex(), c_ = J(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", n_).replace("href", J(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", s_).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), l_ = J(/^!?\[(label)\]\[(ref)\]/).replace("label", n_).replace("ref", am).getRegex(), u_ = J(/^!?\[(ref)\](?:\[\])?/).replace("ref", am).getRegex(), d_ = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, f_ = J(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", t_).getRegex(), p_ = J("reflink|nolink(?!\\()", "g").replace("reflink", J(/^!?\[(label)\]\[(ref)\]/).replace("label", f_).replace("ref", d_).getRegex()).replace("nolink", J(/^!?\[(ref)\](?:\[\])?/).replace("ref", d_).getRegex()).getRegex(), m_ = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, h_ = J(/(?:char+dot)+char*[a-zA-Z0-9](?!char|dot)/).replace(/char/g, /(?:[\w-]|\\[-_])/).replace(/dot/g, /\\?\.(?=[a-zA-Z0-9])/).getRegex(), g_ = J(/(?:[A-Za-z0-9._+-]|\\[._+-])+(@)domain/).replace("domain", h_).getRegex(), __ = J(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /(?:[A-Za-z0-9._+-]|\\[._+-])+@domain/).replace(/domain/g, h_).getRegex(), e1 = {
	anyPunctuation: mg,
	anyPunctuationOutsideCode: hg,
	autolink: gg,
	blockSkip: tg,
	br: lh,
	code: ch,
	del: hf,
	delLDelim: hf,
	delRDelim: hf,
	emStrongLDelim: rg,
	emStrongRDelimAst: sg,
	emStrongRDelimUnd: ug,
	escape: sh,
	link: c_,
	nolink: u_,
	punctuation: mh,
	reflink: l_,
	reflinkSearch: p_,
	tag: e_,
	text: uh,
	url: hf
}, t1 = {
	...e1,
	emStrongLDelim: ag,
	emStrongRDelimAst: lg,
	emStrongRDelimUnd: dg,
	link: J(/^!?\[(label)\]\((.*?)\)/).replace("label", n_).getRegex(),
	reflink: J(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", n_).getRegex()
}, n1 = /(?:[\w-]+\.){0,10}?[a-zA-Z0-9-]*_(?:[\w-]*\.[\w-]+|[\w-]+|(?=[^\s<]))(?!\.?[\w-])/;
function r1(e) {
	return J(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", e ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", e ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", e ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", ep ? "(?<![a-zA-Z])" : "").replace("protocol", m_).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", ep ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
}
function i1(e) {
	return J(e).replace(/\{2,\}/g, "*").getRegex();
}
var a1 = {
	...e1,
	emStrongRDelimAst: cg,
	emStrongLDelim: ig,
	delLDelim: fg,
	delRDelim: pg,
	url: J(/^emailProtocol|^((?:protocol):\/\/|www\.)(?!invalidDomain)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("invalidDomain", n1).replace("emailProtocol", __).replace("protocol", m_).replace("email", g_).getRegex(),
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: r1(!0)
}, o1 = {
	...a1,
	br: J(lh).replace("{2,}", "*").getRegex(),
	text: i1(a1.text)
}, s1 = {
	bare: J(/(^|[^A-Za-z0-9._+\\-]|\\(?![._+-]))(?:[A-Za-z0-9._+-]|\\[._+-])+(?=@domain)/, "g").replace("domain", h_).getRegex(),
	urlStart: J(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", m_).getRegex(),
	text: r1(!1)
}, c1 = {
	...s1,
	text: i1(s1.text)
}, l1 = {
	normal: eh,
	gfm: rh,
	pedantic: oh
}, u1 = {
	normal: e1,
	gfm: a1,
	breaks: o1,
	pedantic: t1
}, d1 = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, f1 = (e) => d1[e];
function p1(e, t) {
	if (t) {
		if (Y.escapeTest.test(e)) return e.replace(Y.escapeReplace, f1);
	} else if (Y.escapeTestNoEncode.test(e)) return e.replace(Y.escapeReplaceNoEncode, f1);
	return e;
}
function m1(e) {
	if (Y.unchangedUrl.test(e)) return e;
	try {
		e = encodeURI(e).replace(Y.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function h1(e, t) {
	let n = e.includes("\\|"), r = n ? function(e) {
		let t = [], n = 0;
		for (let r = e.indexOf("|"); r !== -1; r = e.indexOf("|", r + 1)) {
			let i = r;
			for (; i > n && e[i - 1] === "\\";) i--;
			(r - i) % 2 || (t.push(e.slice(n, r)), n = r + 1);
		}
		return t.push(e.slice(n)), t;
	}(e) : e.split("|");
	if (Y.tableContent.test(r[0]) || r.shift(), r.length > 0 && !Y.tableContent.test(r[r.length - 1]) && r.pop(), t) for (r.length > t && (r.length = t); r.length < t;) r.push("");
	for (let e = 0; e < r.length; e++) {
		let t = r[e], i = t.search(Y.tableContent);
		if (i === -1) {
			r[e] = "";
			continue;
		}
		let a = t.length;
		for (; !Y.tableContent.test(t[a - 1]);) a--;
		let o = t.slice(i, a);
		r[e] = n ? o.replace(Y.slashPipe, "|") : o;
	}
	return r;
}
function g1(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1] === t;) n--;
	return e.slice(0, n);
}
function _1(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n !== 32 && n !== 9 && n !== 10) break;
		t--;
	}
	return e.slice(0, t);
}
function e0(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n !== 32 && n !== 9 && n !== 10) break;
		t--;
	}
	let n = e.indexOf("\n", t);
	return n === -1 ? e : t === 0 ? "" : e.indexOf("\n", n + 1) === -1 ? e : e.slice(0, n);
}
function t0(e, t = !1) {
	let n = t ? Y.multipleSpaceGlobal : Y.multipleSpaceTabGlobal, r = e.trim().replace(n, " ").toLowerCase();
	return r.includes("ı") ? r.split("ı").map((e) => e.toUpperCase().toLowerCase()).join("ı") : r.toUpperCase().toLowerCase();
}
function n0(e, t) {
	if (e.indexOf(t[0]) === -1 && e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
var r0 = "?!.,:*_'\"~";
function i0(e) {
	return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function a0(e, t, n, r) {
	let i = 0;
	for (let a = 0; a < t; a++) e[a] === n ? i-- : e[a] === r && i++;
	return i;
}
var o0 = /* @__PURE__ */ new WeakMap(), s0 = 0;
function c0(e) {
	let t = {
		"*": -1,
		_: -1
	}, n = -1, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_" && a !== "~") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (a === "~" ? n = i : t[a] = i), i = s - 1;
	}
	return {
		maskedSrc: e,
		lastPossibleEmStrongCloserIndex: t,
		lastPossibleDelCloserIndex: n
	};
}
function l0(e) {
	let t = {
		"*": [],
		_: []
	}, n = {
		"*": [],
		_: []
	}, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (t[a].push(i), n[a].push(s - i)), i = s - 1;
	}
	let i = {
		"*": [],
		_: []
	};
	for (let e of ["*", "_"]) {
		let t = n[e], r = Array(t.length), a = 0;
		for (let e = t.length - 1; e >= 0; e--) a += t[e], r[e] = a;
		i[e] = r;
	}
	return {
		closerRunStarts: t,
		closerCharSuffix: i
	};
}
function u0(e) {
	let t = o0.get(e);
	t && (t.pop()?.code && s0--, t.length === 0 && o0.delete(e));
}
function d0(e, t, n) {
	let r = o0.get(e)?.at(-1);
	return r?.maskedSrc === t ? r.lastPossibleEmStrongCloserIndex[n] : c0(t).lastPossibleEmStrongCloserIndex[n];
}
function f0(e, t, n, r) {
	let i = o0.get(e)?.at(-1), a;
	i && i.maskedSrc === t ? (i.closerRunIndex ||= l0(t), a = i.closerRunIndex) : a = l0(t);
	let o = a.closerRunStarts[n], s = 0, c = o.length;
	for (; s < c;) {
		let e = s + c >>> 1;
		o[e] < r ? s = e + 1 : c = e;
	}
	return s < o.length ? a.closerCharSuffix[n][s] : 0;
}
function p0(e, t) {
	let n = o0.get(e)?.at(-1);
	return n?.maskedSrc === t ? n.lastPossibleDelCloserIndex : c0(t).lastPossibleDelCloserIndex;
}
function m0(e, t) {
	let n = o0.get(e)?.at(-1)?.tag;
	return n && n.currentSrc === t ? n : void 0;
}
function h0(e, t) {
	let n = e.lastGt ??= e.src.lastIndexOf(">");
	if (n <= t) return !1;
	let r = e.src, i = r.charCodeAt(t + 1);
	return i === 63 ? (e.lastPiEnd ??= r.lastIndexOf("?>")) >= t + 2 : i === 33 ? r.charCodeAt(t + 2) === 45 && r.charCodeAt(t + 3) === 45 ? (e.lastCommentEnd ??= r.lastIndexOf("-->")) >= t + 2 : r.startsWith("<![CDATA[", t) ? (e.lastCdataEnd ??= r.lastIndexOf("]]>")) >= t + 9 : n >= t + 3 : !0;
}
function g0(e, t) {
	let n = t;
	for (; e.charCodeAt(n) === 96;) n++;
	return n - t;
}
function _0(e, t, n) {
	for (; (t = e.indexOf("`", t)) !== -1;) {
		let r = g0(e, t);
		if (r === n) return t;
		t += r;
	}
	return -1;
}
function ev(e, t = 0) {
	let n = t, r = "";
	for (let t of e) if (t === "	") {
		let e = 4 - n % 4;
		r += " ".repeat(e), n += e;
	} else r += t, n++;
	return r;
}
function tv(e, t, n) {
	let r = n.blockquoteFenceClose.exec(e)?.[1];
	return r && r[0] === t[0] && r.length >= t.length;
}
function nv(e, t) {
	let n = 0, r = 0;
	for (; e[r] === " " || e[r] === "	";) {
		let i = e[r] === "	" ? 4 - n % 4 : 1;
		if (n + i > t) return n < t ? " ".repeat(n + i - t) + e.slice(r + 1) : e.slice(r);
		n += i, r++;
	}
	return e.slice(r);
}
function rv(e) {
	let t = "", n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = "", o = 0, s = 0, c = 0, l = 0, u = 0;
		for (; u < i.length && c < l + 4; u++) if (i[u] === " " || i[u] === "	") c += i[u] === " " ? 1 : 4 - c % 4;
		else if (i[u] === ">" && (!t || o < n)) a += " ".repeat(c - a.length) + ">", c++, o++, s = u + 1, l = c + +(i[s] === " " || i[s] === "	");
		else break;
		o !== n && (t = "");
		let d = o ? a + " ".repeat(c - a.length) + i.slice(u) : i, f = d.slice(l);
		if (t) {
			if (!tv(f, t, Y)) {
				i[s] === "	" && a.length % 4 != 3 && (a += " ".repeat(4 - a.length % 4), s++), e[r] = a + i.slice(s);
				continue;
			}
			t = "";
		} else {
			if (Y.blockquoteListItemStart.test(f)) break;
			t = Y.blockquoteFenceOpen.exec(f)?.[1] ?? "", n = o;
		}
		e[r] = d;
	}
}
var iv = u1.normal.tag, av = u1.normal.autolink, ov = u1.normal.code, sv = u1.normal.anyPunctuationOutsideCode;
function cv(e, t, n, r) {
	if (n === ov) {
		let n = g0(e, t);
		if (!r.has(n)) {
			let i = _0(e, t + n, n);
			if (i !== -1) return i + n - 1;
			r.add(n);
		}
		return t + n - 1;
	}
	let i = n.exec(e.slice(t));
	return i ? t + i[0].length - 1 : t;
}
function lv(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = function(e, t) {
		if (!e.includes("\\") || !e.includes("\\[") && !e.includes("\\]")) return e;
		let n = "", r = 0, i;
		for (let a = 0; a < e.length; a++) e[a] === "\\" && e[a + 1] !== void 0 ? ((e[a + 1] === "[" || e[a + 1] === "]") && (n += e.slice(r, a) + e[a + 1], r = a + 2), a++) : e[a] === "`" && (a = cv(e, a, t.inline.code, i ??= /* @__PURE__ */ new Set()));
		return r === 0 ? e : n + e.slice(r);
	}(e[1], i), c = e[0].charAt(0) === "!", l = r.state.inLink, u = r.state.linkEmitted, d = r.state.inRawBlock;
	r.state.inLink = !0, r.state.linkEmitted = !1;
	let f, p = !1, m = !1;
	try {
		f = r.inlineTokens(e[1]), p = r.state.linkEmitted, m = !0;
	} finally {
		r.state.linkEmitted = u, r.state.inLink = l, (c || !m) && (r.state.inRawBlock = d);
	}
	if (!c) {
		if (p) {
			r.state.inRawBlock = d;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return {
		type: c ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: f
	};
}
function uv(e, t, n) {
	return e.includes("	") ? e.replace(n.leadingSpaceTab, (e) => ev(e, t)) : e;
}
function dv(e) {
	let t = e.indexOf("\n");
	return t < 0 ? e : e.slice(0, t);
}
function fv(e, t, n) {
	let r = t.listTextInterrupt.exec(e);
	return !r || n && r[0] === "|";
}
function pv(e, t, { other: n }) {
	if (e === "?") return e;
	if (e) return tv(t, e, n) ? "" : e;
	let r = 0;
	for (; r < 3 && t[r] === " ";) r++;
	return t[r] === "<" || t[r] === ">" || n.blockquoteListItemStart.test(t) ? "?" : t[r] !== "`" && t[r] !== "~" ? "" : n.blockquoteFenceOpen.exec(t)?.[1] ?? "";
}
function mv(e, t, n, r, i) {
	let a = n.split("\n"), o = 0, s = 0;
	for (let n of e) {
		if (!t.startsWith(n.raw, o)) return;
		let e = s, c = n.raw.split("\n");
		if (o += n.raw.length, s += c.length - 1, n.type !== "code" || n.codeBlockStyle === "indented") continue;
		let l = c.at(-1) ? c : c.slice(0, -1), u = i.blockquoteFenceOpen.exec(l[0])?.[1], d = i.blockquoteFenceClose.exec(l.at(-1))?.[1];
		if (!u) continue;
		let f = i.indentCodeCompensation.exec(n.raw)?.[1].length ?? 0, p = a.slice(e + 1, e + l.length - +(d?.[0] === u[0] && d.length >= u.length));
		if (!p.some((e) => e.includes("	"))) continue;
		let m = p.map((e) => nv(e, r + f)).join("\n");
		n.text = !m || m.endsWith("\n") ? m + "\n" : m;
	}
}
function hv(e, t, n) {
	let r = e, i = 0, a = +!!e.startsWith(" >"), o = !0, s;
	for (; !t.test(r) && (s = n.other.nestedBlockMarker.exec(r));) {
		let t = e.length - r.length + s[0].search(n.other.nonSpaceChar);
		o && (i += t - a, a = t), o = e[t] !== ">", r = r.slice(s[0].length), o || (a = e.length - r.length);
	}
	let c = e.search(n.other.nonSpaceChar);
	return c > 1 && e[c] === ">" ? [r, -1] : [r, o ? i + e.length - r.length + r.search(n.other.nonSpaceChar) - a : i];
}
function gv(e, t) {
	return t.orderedListText.test(e) && !t.listInterruptsParagraph.test(e);
}
function _v(e, t, n) {
	let r = "", i;
	for (; i = n.other.nestedListMarkerSpace.exec(e);) {
		let n = ev(i[0], t);
		if (r += n, t += n.length, e = e.slice(i[0].length), n.length - i[1].length > 4) break;
	}
	return r + e;
}
function ey(e, t, n, r, i) {
	if (!t.includes("<")) return !1;
	let a = r.inline.tag === iv, o = r.inline.autolink === av, s = a || o ? m0(i, e) ?? {
		src: e,
		currentSrc: e
	} : void 0, c = s ? s.src.length - e.length : 0, l = s ? s.lastGt ??= s.src.lastIndexOf(">") : 0, u;
	if (a && o && l <= c + n) return !1;
	for (let i = 0; i < t.length; i++) {
		if (t[i] === "\\") {
			i++;
			continue;
		}
		if (t[i] === "`") {
			i = cv(t, i, r.inline.code, u ??= /* @__PURE__ */ new Set());
			continue;
		}
		if (t[i] !== "<") continue;
		let d = c + n + i;
		if (a && o && l <= d) return !1;
		let f = e.slice(n + i), p = (!a || h0(s, d) ? r.inline.tag.exec(f) : null) || (!o || l > d ? r.inline.autolink.exec(f) : null);
		if (p) {
			if (p[0].length > t.length - i) return !0;
			i += p[0].length - 1;
		}
	}
	return !1;
}
function ty(e) {
	if (!e) return !1;
	let t = e.length - 1;
	for (; t >= 0 && e[t].type === "space";) {
		if (e[t].raw.includes("\n")) return !1;
		t--;
	}
	let n = e[t];
	return !n || n.raw.endsWith("\n") ? !1 : n.type === "paragraph" || n.type === "text" || n.type === "def" ? !0 : n.type === "list" ? ty(n.items.at(-1)?.tokens) : n.type === "blockquote" && ty(n.tokens);
}
var ny = /* @__PURE__ */ new WeakMap();
function ry(e, t) {
	if (e.ahead && (e.ahead.left -= t) < 0) throw Error();
}
function iy(e, t, n, r) {
	let { state: i, inlineQueue: a, tokens: o } = e, { links: s } = o;
	n.left -= t.length, n.depth++, e.state = {
		...i,
		top: !1,
		lineColumn: r,
		ahead: n
	}, e.inlineQueue = [], o.links = Object.create(null);
	try {
		return ty(e.blockTokens(t, []));
	} catch {
		return !0;
	} finally {
		e.state = i, e.inlineQueue = a, o.links = s, n.depth--;
	}
}
function ay(e, t) {
	return e.includes("	") && e.split("\n").some((e) => t.tableDelimiterRow.test(e.trimStart().replace(t.nestedContainerMarkers, "")));
}
function oy(e, t) {
	return t?.lineColumn?.(e.length - e.indexOf("\n") - 1) === -1;
}
function sy(e, t) {
	if (!e || !t.other.tableDelimiter.test(e[2])) return;
	let n = h1(e[1]), r = h1(e[2]);
	if (n.length === r.length) return [n, r];
}
var cy = /* @__PURE__ */ new Set([
	"code",
	"heading",
	"hr",
	"html",
	"table"
]), ly = class e {
	constructor(e) {
		K(this, "options", void 0), K(this, "rules", void 0), K(this, "lexer", void 0), this.options = e || pf;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.lexer?.state.lastToken?.type;
		if (!this.options.pedantic && (t === "def" || this.options.gfm && (t === "paragraph" || t === "text"))) return;
		let n = this.rules.block.code.exec(e);
		if (n) {
			let e = this.options.pedantic ? n[0] : e0(n[0]).replace(this.rules.other.codeTrailingBlankLine, "");
			return {
				type: "code",
				raw: e,
				codeBlockStyle: "indented",
				text: e.replace(this.rules.other.codeRemoveIndent, "")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = function(e, t, n, r) {
				let i = n.other.indentCodeCompensation.exec(e);
				if (i === null) return t;
				let a = i[1].length;
				return t.split("\n").map((t) => {
					let i = n.other.beginningSpace.exec(t);
					if (i === null) return t;
					let [o] = i, s = o.indexOf("	");
					if (s !== -1 && s < a) {
						if (r) return " ".repeat(4 - a) + t.slice(s + 1);
						if (e[a] === "~") return t;
					}
					return t.slice(Math.min(o.length, a));
				}).join("\n");
			}(e, t[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
			t[3] !== void 0 && (n === "" || n.endsWith("\n")) && (n += "\n");
			let r = t[2];
			if (r) {
				let e = 0, t = r.length;
				for (; e < t && (r[e] === " " || r[e] === "	");) e++;
				for (; t > e && (r[t - 1] === " " || r[t - 1] === "	");) t--;
				r = r.slice(e, t).replace(this.rules.inline.anyPunctuation, "$1");
			}
			return {
				type: "code",
				raw: e,
				lang: r,
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e;
			if (this.options.pedantic) e = t[2].trim(), this.rules.other.endingHash.test(e) && (e = g1(e, "#").trim());
			else {
				if (e = _1(t[2]), this.rules.other.endingHash.test(e)) {
					let t = g1(e, "#");
					(!t || this.rules.other.endingSpaceTabChar.test(t)) && (e = _1(t));
				}
				e = e.replace(this.rules.other.leadingSpaceTab, "");
			}
			return {
				type: "heading",
				raw: g1(t[0], "\n"),
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: g1(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let n = g1(t[0], "\n").split("\n"), r = n.length, i = [], a = [], { pedantic: o, gfm: s } = this.options, c = s && !o, { state: l } = this.lexer, { other: u } = this.rules, { top: d, lineColumn: f, inBlockquote: p, lastToken: m } = l, h = t[0].includes("	"), g = f && h ? /* @__PURE__ */ new Map() : void 0, _ = 0, v = 0, y = 0, b, x = "";
			ry(l, t[0].length), l.inBlockquote = !0, l.lineColumn = g && ((e) => g.get(_ - 1 - e) ?? 0);
			try {
				for (; v < r;) {
					let t = b ? r : v;
					for (; t < r && !u.blockquoteStart.test(n[t]) && !(t > v && c && u.tableDelimiterRow.test(n[t]));) t++;
					for (; t < r && u.blockquoteStart.test(n[t]);) t++;
					let s = n.slice(v, t);
					h && !b && d && !p && rv(s);
					let S = y;
					for (let t = 0; t < s.length; t++) {
						let r = s[t];
						if (r[0] === ">" || u.blockquoteStart.test(r)) {
							let t = r.indexOf(">") + 1;
							r = r.slice(t);
							let n = r[0] === " " || r[0] === "	";
							if (h) {
								let i = (f?.(e.length - S) ?? 0) + t;
								r[0] === "	" && b?.type !== "blockquote" && (r = uv(r, i, u)), g?.set(_, i + Number(n));
							}
							n && (r = r.slice(1));
						} else !b && t && u.listSetextUnderline.test(r) ? r = "    " + r.trimStart() : b?.type === "list" && c && u.tableDelimiterRow.test(r) && (r = r.trimStart());
						S += n[v + t].length + 1, _ += r.length + 1, s[t] = r;
					}
					let C = s.join("\n");
					if (b) {
						let e = b.raw + x, t = e + "\n" + C;
						l.lastToken = a.at(-1), l.top = d;
						let o = this[b.type](t);
						a.push(o);
						let c = o.raw.slice(e.length).split("\n").length - 1;
						if (b.type === "blockquote") {
							t.slice(o.raw.length) === "\n" && (c = s.length);
							let e = i.pop();
							i.push(e.slice(0, Math.max(0, e.length - x.length - b.text.length)) + o.text);
						}
						for (let e = 0; e < c; e++) {
							let t = n[v++];
							y += t.length + 1, b.type === "list" && i.push(u.blockquoteStart.test(t) ? s[e] : t);
						}
						if (b = void 0, v === r || !u.blockquoteStart.test(n[v])) break;
						continue;
					}
					if (v = t, y = S, i.push(C), l.top = !0, l.lastToken = m, this.lexer.blockTokens(C, a, !0), t === r) break;
					let w = a.length - 1;
					if (x = "", !o) for (; a[w]?.type === "space";) x = a[w--].raw + x;
					let T = a[w]?.type;
					if (cy.has(T) || T === "list" && !o && !ty(a[w].items.at(-1)?.tokens)) break;
					(T === "blockquote" || T === "list") && (b = a[w], a.length = w);
				}
			} finally {
				l.lineColumn = f, l.top = d, l.inBlockquote = p, l.lastToken = m;
			}
			return {
				type: "blockquote",
				raw: e.slice(0, y - 1),
				tokens: a,
				text: i.join("\n")
			};
		}
	}
	list(t) {
		let { block: n, other: r } = this.rules, i = n.list.exec(t);
		if (i) {
			let { state: a, inlineQueue: o } = this.lexer, { pedantic: s, gfm: c } = this.options, l = c && !s, u = a.lastToken?.type;
			if (!s && (u === "text" || u === "def") && !r.listInterruptsParagraph.test(t)) return;
			let d = t, f = i[1].trim(), p = f.length > 1, m = {
				type: "list",
				raw: "",
				ordered: p,
				start: p ? +f.slice(0, -1) : "",
				loose: !1,
				items: []
			}, h = r.listItemRegex(p ? "\\d{1,9}\\" + f.slice(-1) : s ? "[*+-]" : "\\" + f), { lineColumn: g, top: _, ahead: v } = a, y = [], b = !1, x = !this.options.pedantic && this.fences === e.prototype.fences && !this.options.extensions?.block?.length, S = [];
			for (; t && (i = h.exec(t)) && !n.hr.test(t);) {
				let e = "", u, d = 0, f = !1, p = g?.(t.length) ?? 0, h = t;
				t = t.slice(i[0].length);
				let _ = dv(i[2]), C = i[1].length, w = s ? ev(_, C) : uv(_, p + C, r), T = r.blankLine.test(w), E = T ? dv(t) : "", D = T ? 1 : w.search(r.nonSpaceChar);
				D > 4 && (D = 1);
				let O = s ? 2 : C + D;
				if (s ? e = w.replace(r.leadingSpaceTab, "") : T || (w = w.slice(D), a.top && !a.inBlockquote && w.includes("	") && (w = _v(w, O, this.rules)), e = w), T && r.blankLine.test(E)) do
					t = t.slice(E.length + 1), E = dv(t);
				while (t && r.blankLine.test(E));
				else if (t) {
					let i = r.nextBulletRegex(O), a = r.hrRegex(O), m = r.fencesBeginRegex(O), h = (s ? r.pedanticHeadingBeginRegex : r.headingBeginRegex)(O), g = r.htmlBeginRegex(O), _ = r.blockquoteBeginRegex(O), y = !1, b = s ? -2 : -1, x = 0, S = 0, C = !1, D = !0, k = 0, ee = "";
					for (; t;) {
						let te = dv(t);
						if (E = s ? te.replace(r.listReplaceNesting, "  ") : te, i.test(E) || _.test(E) || m.test(E) || h.test(E) || g.test(E) || a.test(E)) break;
						let A = s ? E : uv(E, 0, r), ne = A.search(r.nonSpaceChar);
						if (ne >= O || r.blankLine.test(E)) e += "\n" + A.slice(O), y = !1;
						else {
							if (T) break;
							let t = l && r.tableDelimiterRow.test(E);
							if (!s && !y) {
								let i = !1, s = "";
								for (let o of e.slice(k).split("\n")) {
									if (ee = pv(ee, o, this.rules), b === -2) continue;
									let c = o.search(r.nonSpaceChar), l = (b === -1 || S < 0) && !D;
									if (D = c < 0, k += o.length + 1, s && (c < 0 || c >= b)) {
										s = pv(s, o.slice(b), this.rules);
										continue;
									}
									if (s = "", t && c < 0 && b > 0 && !x) {
										i = !0;
										continue;
									}
									if (i && c >= b + 4) continue;
									if (i = !1, c < 0) {
										b = -1;
										continue;
									}
									let u = o.slice(c);
									if (t && (S = -1), b >= 0) {
										let e = S >= 0 ? S : b;
										if (c >= e + 4 || fv(u, r, t) || t && r.blockquoteListItemStart.test(u) && !r.listInterruptsParagraph.test(u) || c >= b && S === b && gv(u, r) || C && c >= e && u[0] === ">" && gv(u.replace(r.blockquoteSetextReplace2, ""), r)) continue;
									}
									b = -1;
									let d = t ? ev(o, p + O) : o, [f, m] = d.includes("	") ? [d, c] : hv(d, a, this.rules), h = f.search(r.nonSpaceChar);
									if (h < 0) continue;
									let g = f.slice(h);
									if (h < 4 && fv(g, r, t)) {
										b = d.length - g.length;
										let e = d.indexOf(">");
										t && e >= 0 && e < b && (b = e), x = f === d ? b + 4 : 0, S = m, C = e === m && d.lastIndexOf(">", b) === e, (l && u[0] !== ">" && !r.listInterruptsParagraph.test(u) || n.def.test(g) || t && (d.includes("|") || d.includes(">"))) && (S = -1);
									} else if (t && f !== d && !r.blockquoteStart.test(d)) {
										if (g[0] === "<") {
											let t = f + e.slice(k - 1);
											n.html.exec(t)?.[0] === t && (s = "?");
										} else s = r.blockquoteFenceOpen.exec(f)?.[1] ?? "";
										b = d.length - f.length, x = 0, i = !0;
									} else h < 4 && "`~<".includes(g[0]) && (b = -2);
								}
								if (s || ee && ee !== "?") break;
								if (r.onlyMarkers.test(w) && (v ? v.depth < 2 : py(this))) {
									let n = _1(e), i = 2 * e.length + 100, a = v ? 0 : ny.get(o) ?? 2e4, s = v ?? {
										left: i + a - d,
										depth: 0
									};
									if (n.length <= s.left) {
										let e = iy(this.lexer, n, s, u || t || l && ay(n, r) ? (e) => u?.has(n.length - e) ? -1 : p + O : void 0);
										if (v || (d = i - Math.max(s.left - a, 0), s.left < a && ny.set(o, Math.max(s.left, 0))), !e) {
											f = !!t && n.includes("	");
											break;
										}
									}
								}
								i && (b = -1);
							}
							let i = w;
							if (!s && !e.includes("\n") && !w.includes("	") && ([i] = hv(w, a, this.rules), r.blankLine.test(i))) break;
							let _ = !y && i.replace(r.tabCharGlobal, "    ").search(r.nonSpaceChar) >= 4;
							if (!y) {
								if (_ && b < 0 || m.test(i) || h.test(i) || g.test(i) || a.test(i)) break;
								if (!s) {
									let e = w.replace(r.nestedContainerMarkers, "");
									if (n.fences.test(e) || n.heading.test(e) || n.hr.test(e)) break;
								}
							}
							let te = !s && r.listSetextUnderline.test(E) && (_ || y || !E.includes("	") && n.lheading.test(`${w}
${E}`)), j = A.slice(ne), re = te ? " ".repeat(_ ? x : b >= 0 && !x ? 0 : 4) + E.trimStart() : E;
							if (t) (u ??= /* @__PURE__ */ new Set()).add(e.length + 1), re = E.trimStart();
							else if (b >= 0 && !x && S >= 0 && ne >= 4 && S + 4 <= ne + O) re = !c && b > S && fv(j, r) ? j : " ".repeat(Math.max(S + 4, b > S ? ne : 0)) + j;
							else {
								let e = !s && !y && A.startsWith("    ") ? n.list.exec(w) : null;
								if (e?.[2]) {
									let t = e[1].length, n = uv(e[2], t, r), i = n.search(r.nonSpaceChar);
									i > 0 && i <= 4 && !r.nestedBlockMarker.test(n.slice(i)) && ne >= t + i && r.listInterruptsParagraph.test(A.slice(t + i)) && (re = `    ${A}`);
								}
								fv(j, r) || (S = -1);
							}
							e += "\n" + re, k = e.length + 1, y = !0;
						}
						T = r.blankLine.test(E), t = t.slice(te.length + 1), w = A.slice(O);
					}
				}
				let k = h.slice(0, h.length - t.length);
				if (m.loose || (m.loose = b, b = r.doubleBlankLine.test(k)), u || f || l && ay(e, r)) {
					let e = m.items.length;
					y[e] = (t) => u?.has(m.items[e].text.length - t) ? -1 : p + O;
				}
				m.items.push({
					type: "list_item",
					raw: k,
					task: !!c && r.listIsTask.test(e),
					loose: !1,
					text: e,
					tokens: []
				}), x && S.push(O);
			}
			let C = m.items.at(-1);
			if (C) C.raw = _1(C.raw), C.text = _1(C.text);
			else return;
			if (m.raw = _1(d.slice(0, d.length - t.length)), v && t) return m;
			let w = [];
			for (let e = v ? m.items.length - 1 : 0; e < m.items.length; e++) {
				let t = m.items[e];
				a.top = !1, w.push(o.length), a.lineColumn = y[e];
				try {
					ry(a, t.text.length), t.tokens = this.lexer.blockTokens(t.text, []);
				} finally {
					a.lineColumn = g, a.top = _;
				}
				if (v) return m;
				if (x && t.raw.includes("	") && t.tokens.some((e) => e.type === "code") && mv(t.tokens, t.text, t.raw, S[e], r), !m.loose) {
					for (let e of t.tokens) if (e.type === "space" && r.anyLine.test(e.raw)) {
						m.loose = !0;
						break;
					}
				}
			}
			for (let e = 0; e < m.items.length; e++) {
				let t = m.items[e], n = t.tokens[0];
				if (t.task && (n?.type === "text" || n?.type === "paragraph")) {
					t.text = t.text.replace(r.listReplaceTask, ""), n.raw = n.raw.replace(r.listReplaceTask, ""), n.text = n.text.replace(r.listReplaceTask, "");
					for (let t = w[e]; t < o.length; t++) if (o[t].tokens === n.tokens) {
						o[t].src = o[t].src.replace(r.listReplaceTask, "");
						break;
					}
					let i = r.listTaskCheckbox.exec(t.raw);
					if (i) {
						let e = {
							type: "checkbox",
							raw: i[0] + " ",
							checked: i[0][1] === "x" || i[0][1] === "X"
						};
						t.checked = e.checked, m.loose ? n.tokens ? (n.raw = e.raw + n.raw, n.text = e.raw + n.text, n.tokens.unshift(e)) : t.tokens.unshift({
							type: "paragraph",
							raw: e.raw,
							text: e.raw,
							tokens: [e]
						}) : t.tokens.unshift(e);
					}
				} else t.task &&= !1;
				if (m.loose) {
					t.loose = !0;
					for (let e of t.tokens) e.type === "text" && (e.type = "paragraph");
				}
			}
			return m;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = this.lexer.state.lastToken?.type;
			if (!this.options.pedantic && (n === "paragraph" || n === "text" || n === "def") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
			let r = e0(t[0]), i = r === t[0] ? r : r + "\n";
			return {
				type: "html",
				block: !0,
				raw: r,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: i
			};
		}
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && n0(t[2], "()") !== -1) return;
			let e = t0(t[1], this.options.pedantic), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: g1(t[0], "\n"),
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let { block: t, other: n } = this.rules, r;
		if (this.options.gfm && !this.options.pedantic) {
			let t = e.includes("\n") && n.tableHeader.exec(e);
			if (!t) return;
			if (!(r = sy(t, this.rules)) || oy(e, this.lexer?.state)) {
				this.lexer && (this.lexer.state.rejectedTable = t[0]);
				return;
			}
		}
		let i = t.table.exec(e);
		if (!i || !(r ??= sy(i, this.rules))) return;
		let [a, o] = r, s = i[3] && n.tableContent.test(i[3]) ? i[3].replace(n.tableRowBlankLine, "").split("\n") : [], c = o.map((e) => n.tableAlignRight.test(e) ? "right" : n.tableAlignCenter.test(e) ? "center" : n.tableAlignLeft.test(e) ? "left" : null), l = (e, t) => e.map((e, n) => ({
			text: e,
			tokens: this.lexer.inline(e),
			header: t,
			align: c[n]
		}));
		return {
			type: "table",
			raw: g1(i[0], "\n"),
			header: l(a, !0),
			align: c,
			rows: s.map((e) => l(h1(e, a.length), !1))
		};
	}
	lheading(e) {
		let { block: t, other: n } = this.rules, r = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? t.lheadingAfterDef : t.lheading).exec(e);
		if (r) {
			if (this.options.gfm && !this.options.pedantic && n.tableDelimiter.test(r[1])) for (let t = 0, i; (i = r[1].indexOf("\n", t)) >= 0; t = i + 1) {
				let i = n.tableHeader.exec(r[1].slice(t));
				if (i && !oy(e.slice(t), this.lexer?.state)) {
					if (sy(i, this.rules)) {
						this.lexer && (this.lexer.state.lheadingTableStop = e.length - t);
						return;
					}
					break;
				}
			}
			let t = r[1].trim();
			return !this.options.pedantic && t.includes("\n") && (t = t.replace(n.setextContinuationIndent, "\n")), {
				type: "heading",
				raw: g1(r[0], "\n"),
				depth: r[2].charAt(0) === "=" ? 1 : 2,
				text: t,
				tokens: this.lexer.inline(t)
			};
		}
	}
	paragraph(e) {
		var t;
		let { block: n, other: r } = this.rules, i = this.lexer.state.rejectedTable, a = (i && e.startsWith(i) ? (t = n.paragraph) === pm ? fm : t : n.paragraph).exec(e);
		if (a) {
			let e = a[1].endsWith("\n") ? a[1].slice(0, -1) : a[1], t = e.indexOf("\n") === -1 && e.charCodeAt(0) > 32 ? e : e.replace(r.leadingSpaceTabGlobal, "");
			return {
				type: "paragraph",
				raw: a[0],
				text: t,
				tokens: this.lexer.inline(t)
			};
		}
	}
	text(e) {
		let { block: t, other: n } = this.rules, r = t.text.exec(e);
		if (r) {
			let i = this.lexer?.state, a = this.options.gfm && !this.options.pedantic, o = n.textIndentedContinuation.exec(e.slice(r[0].length))?.[0] ?? "", s = r[0] + o;
			if (o && a) {
				let t = s.lastIndexOf("\n"), r = e.slice(t + 1);
				sy(n.tableHeader.exec(r), this.rules) && !oy(r, i) && (s = s.slice(0, t));
			}
			let c = s;
			return a && (o || oy(e, i) || i?.lastToken?.type === "text" && (i.inBlockquote || t.code.test(s))) ? c = s.replace(n.leadingSpaceTabGlobal, "") : o && (c = r[0] + o.replace(n.codeRemoveIndent, "")), {
				type: "text",
				raw: s,
				text: c,
				tokens: this.lexer.inline(c)
			};
		}
	}
	escape(e) {
		if (e.charCodeAt(0) !== 92) return;
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		if (e.charCodeAt(0) !== 60) return;
		if (this.rules.inline.tag === iv) {
			let t = m0(this, e);
			if (t && !h0(t, t.src.length - e.length)) return;
		}
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		if (this.lexer.state.linkParenPossible === !1) return;
		let t = e.charCodeAt(0);
		if (t !== 91 && t !== 33) return;
		let n = this.rules.inline.link.exec(e);
		if (n) {
			let t = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && ey(e, n[1], t, this.rules, this)) return;
			let r = n[2];
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
				if (!this.rules.other.endAngleBracket.test(r)) return;
				let e = g1(r.slice(0, -1), "\\");
				if ((r.length - e.length) % 2 == 0) return;
			} else {
				let e = n0(n[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let t = (n[0].charAt(0) === "!" ? 5 : 4) + n[1].length + e;
					n[2] = n[2].substring(0, e), n[0] = n[0].substring(0, t).trim(), n[3] = "";
				}
			}
			let i = g1(n[0].slice(0, -1), "\\");
			if ((n[0].length - i.length) % 2 == 0) return;
			let a = n[2], o = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(a);
				e && (a = e[1], o = e[3]);
			} else o = n[3] ? n[3].slice(1, -1) : "";
			return this.options.pedantic && (a = a.trim()), this.rules.other.startAngleBracket.test(a) && (a = this.options.pedantic && !this.rules.other.endAngleBracket.test(r.trim()) ? a.slice(1) : a.slice(1, -1)), lv(n, {
				href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
				title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
			}, n[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n = e.charCodeAt(0), r;
		if ((n === 91 || n === 33) && ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e)))) {
			let n = r[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && ey(e, r[1], n, this.rules, this)) return;
			let i = t[t0(r[2] || r[1], this.options.pedantic)];
			if (!i) {
				let e = r[0].charAt(0);
				return this.lexer.state.inRawBlock ? {
					type: "text",
					raw: e,
					text: e,
					escaped: !0
				} : {
					type: "text",
					raw: e,
					text: e
				};
			}
			return lv(r, i, r[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = e[0];
		if (r !== "*" && r !== "_") return;
		let i = t.length - e.length, a = d0(this, t, r);
		if (a <= i) return;
		let o = this.rules.inline.emStrongLDelim.exec(e);
		if (!o || !o[1] && !o[2] && !o[3] && !o[4]) return;
		let s = n === r, c = i;
		for (; !this.options.pedantic && c > 0 && t[c - 1] === r;) c--;
		let l = [...t.slice(Math.max(0, c - 2), c)].at(-1) ?? "", u = l === "*" || l === "_" || this.rules.inline.punctuation.test(l);
		c < i && (n = l);
		let d = c < i ? u : n === "*" || n === "_" || this.rules.inline.punctuation.test(n);
		if (o[4] && this.rules.other.unicodeAlphaNumeric.test(n)) return;
		let f = o[1] || o[3] || "";
		if (!f || !n || d) {
			let n = [...o[0]].length - 1, d, p, m = n, h = 0, g = 0, _ = 0, v = 0, y = r === "*" ? "_" : "*", b = i - c + n, x = !this.options.pedantic && !!l.trim() && (!!f || r === "*" && !u), S = r === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, C = i + n;
			if (a < C) return;
			t = t.slice(-1 * e.length + n);
			let w = a - C;
			for (S.lastIndex = 0; (o = S.exec(t)) !== null && !(o.index > w);) {
				if (!(d = o[1] || o[2] || o[3] || o[4] || o[5] || o[6])) continue;
				p = [...d].length;
				let i = p > m - n, a = p <= g && !!((_ + p) % 3 || !(_ % 3 || p % 3));
				if (a) {
					for (; v < o.index && t[v] !== y;) v++;
					a = v >= o.index;
				}
				if (o[3] || o[4]) {
					m += p;
					continue;
				}
				if ((o[5] || o[6] || x && i) && b % 3 && !((b + p) % 3)) {
					if (s && (o[5] || o[6])) break;
					a ? (h -= p, g -= p) : (h += p, !this.options.pedantic && (o[5] || o[6]) && (g += p, _ = p));
					continue;
				}
				if (a && m <= p) {
					if (p !== g || S.lastIndex > w) break;
					g = 0, h -= p, w = t.indexOf(r, S.lastIndex);
					continue;
				}
				if (m -= p, i && (g = 0), m > 0) continue;
				p = Math.min(p, p + m + h);
				let c = [...o[0]][0].length, l = e.slice(0, n + o.index + c + p);
				if (Math.min(n, p) % 2) {
					let e = l.slice(1, -1);
					return {
						type: "em",
						raw: l,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let u = l.slice(2, -2);
				return {
					type: "strong",
					raw: l,
					text: u,
					tokens: this.lexer.inlineTokens(u)
				};
			}
		}
	}
	codespan(e) {
		if (e.charCodeAt(0) !== 96) return;
		let t = this.rules.inline.code === ov ? function(e, t) {
			if (s0 === 0) return;
			let n = o0.get(e)?.at(-1)?.code;
			return n && n.currentSrc === t ? n : void 0;
		}(this, e) : void 0, n = t ? g0(e, 0) : 0;
		if (t?.unclosed?.has(n)) return;
		let r = this.rules.inline.code.exec(e);
		if (!r) {
			t && (t.unclosed ??= /* @__PURE__ */ new Set()).add(n);
			return;
		}
		let i = r[2].replace(this.rules.other.newLineCharGlobal, " "), a = this.rules.other.nonSpaceChar.test(i), o = this.rules.other.startingSpaceChar.test(i) && this.rules.other.endingSpaceChar.test(i);
		return a && o && (i = i.substring(1, i.length - 1)), {
			type: "codespan",
			raw: r[0],
			text: i
		};
	}
	br(e) {
		let t = e.charCodeAt(0);
		if (t !== 32 && t !== 92 && t !== 10) return;
		let n = this.rules.inline.br.exec(e);
		if (n) return {
			type: "br",
			raw: n[0]
		};
	}
	del(e, t, n = "") {
		if (e.charCodeAt(0) !== 126) return;
		let r = t.length - e.length, i = p0(this, t);
		if (i <= r) return;
		let a = this.rules.inline.delLDelim.exec(e);
		if (a && (!a[1] || !n || n === "*" || n === "_" || r > 0 && t[r - 1] === "_" || this.rules.inline.punctuation.test(n))) {
			let n = [...a[0]].length - 1, o, s, c = n, l = this.rules.inline.delRDelim, u = r + n;
			if (i < u) return;
			t = t.slice(-1 * e.length + n);
			let d = i - u;
			for (l.lastIndex = 0; (a = l.exec(t)) !== null && !(a.index > d);) {
				if (!(o = a[1] || a[2] || a[3] || a[4] || a[5] || a[6]) || (s = [...o].length) !== n) continue;
				if (a[3] || a[4]) {
					c += s;
					continue;
				}
				if ((c -= s) > 0) continue;
				s = Math.min(s, s + c);
				let t = [...a[0]][0].length, r = e.slice(0, n + a.index + t + s), i = r.slice(n, -n);
				return {
					type: "del",
					raw: r,
					text: i,
					tokens: this.lexer.inlineTokens(i)
				};
			}
		}
	}
	autolink(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e = t[2] === "@", n = e ? t[0] : t[0].slice(0, function(e) {
				let t = e.length, n, r;
				for (; t > 0;) {
					let i = e[t - 1];
					if (i === ")") {
						if ((n ??= a0(e, t, "(", ")")) <= 0) break;
						n--, t--;
					} else if (i === "]") {
						if ((r ??= a0(e, t, "[", "]")) <= 0) break;
						r--, t--;
					} else if (i === ";") {
						let n = t - 2;
						for (; n >= 0 && i0(e.charCodeAt(n));) n--;
						t = n >= 0 && n < t - 2 && e[n] === "&" ? n : t - 1;
					} else if (r0.includes(i)) t--;
					else break;
				}
				return t;
			}(t[0])), r = !t[1] && n.includes("\\") ? n.replace(this.rules.inline.anyPunctuation, "$1") : n, i = r;
			return e ? i = "mailto:" + r : t[1] === "www." && (i = "http://" + r), {
				type: "link",
				raw: n,
				text: r,
				href: i,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: r,
					text: r
				}]
			};
		}
	}
	inlineText(e) {
		return my(e, this.rules.inline.text, this.lexer.state.inRawBlock);
	}
}, { prototype: uy } = ly, dy = {
	space: uy.space,
	code: uy.code,
	fences: uy.fences,
	heading: uy.heading,
	hr: uy.hr,
	blockquote: uy.blockquote,
	list: uy.list,
	html: uy.html,
	def: uy.def,
	table: uy.table,
	lheading: uy.lheading,
	paragraph: uy.paragraph,
	text: uy.text
}, fy = {};
function py(e) {
	let { lexer: t } = e, n = t.options?.extensions;
	if (t.tokenizer !== e || n?.block?.length || n?.startBlock?.length || t.blockTokens !== fy.blockTokens || t.inline !== fy.inline) return !1;
	for (let t in dy) {
		let n = t;
		if (e[n] !== dy[n]) return !1;
	}
	return !0;
}
function my(e, t, n) {
	var r;
	let i = t.exec(e);
	if (i) return {
		type: "text",
		raw: i[0],
		text: n ? i[0] : (r = i[0], Y.numericCharacterReference.test(r) ? r.replace(Y.numericCharacterReferenceOrAmpersand, (e, t, n) => {
			if (t === void 0 && n === void 0) return "&amp;";
			let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
			return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "�" : r === 38 ? "&amp;" : String.fromCodePoint(r);
		}) : r),
		escaped: n
	};
}
var hy = 9, gy = 10, _y = 32, e2 = 33, t2 = 35, n2 = 42, r2 = 43, i2 = 45, a2 = 48, o2 = 57, s2 = 60, c2 = 62, l2 = 70, u2 = 72, d2 = 91, f2 = 92, p2 = 95, m2 = 96, h2 = 102, g2 = 104, _2 = 109, e4 = 119, t4 = 120, n4 = 126, r4 = { ...l1.normal }, i4 = { ...l1.gfm }, a4 = { ...l1.pedantic }, o4 = { ...u1.normal }, s4 = { ...u1.gfm }, c4 = { ...u1.breaks }, l4 = { ...u1.pedantic }, u4 = u1.normal.blockSkip, X = {
	...dy,
	emStrong: ly.prototype.emStrong,
	del: ly.prototype.del,
	escape: ly.prototype.escape,
	tag: ly.prototype.tag,
	link: ly.prototype.link,
	reflink: ly.prototype.reflink,
	codespan: ly.prototype.codespan,
	br: ly.prototype.br,
	autolink: ly.prototype.autolink,
	url: ly.prototype.url,
	inlineText: ly.prototype.inlineText
}, d4 = /* @__PURE__ */ new WeakSet();
function f4(e, t, n) {
	let r = n || pf, i = r.tokenizer;
	if (t && e.includes("\r") && (e = e.replace(Y.carriageReturn, "\n")), !i && !r.extensions && !r.hooks?.emStrongMask) {
		let r = new p4(n);
		return t ? r.inlineTokens(e) : r.lex(e);
	}
	let a = i?.lexer, o = i?.options, s = i?.rules, c = new p4(n);
	d4.add(c);
	try {
		return t ? c.inlineTokens(e) : c.lex(e);
	} finally {
		d4.delete(c), i && a && o && s && d4.has(a) && (i.lexer = a, i.options = o, i.rules = s);
	}
}
var p4 = (of = /* @__PURE__ */ new WeakMap(), sf = /* @__PURE__ */ new WeakMap(), cf = /* @__PURE__ */ new WeakSet(), class {
	constructor(e) {
		tf(this, cf), K(this, "tokens", void 0), K(this, "options", void 0), K(this, "state", void 0), K(this, "inlineQueue", void 0), K(this, "tokenizer", void 0), nf(this, of, void 0), nf(this, sf, !1), this.tokens = [], this.tokens.links = Object.create(null), this.options = e || pf, this.options.tokenizer = this.options.tokenizer || new ly(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			linkEmitted: !1,
			linkParenPossible: !0,
			top: !0,
			inBlockquote: !1
		};
		let t = {
			other: Y,
			block: l1.normal,
			inline: u1.normal
		};
		this.options.pedantic ? (t.block = l1.pedantic, t.inline = u1.pedantic) : this.options.gfm && (t.block = l1.gfm, t.inline = this.options.breaks ? u1.breaks : u1.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: l1,
			inline: u1
		};
	}
	static lex(e, t) {
		return f4(e, !1, t);
	}
	static lexInline(e, t) {
		return f4(e, !0, t);
	}
	lex(e) {
		e.includes("\r") && (e = e.replace(Y.carriageReturn, "\n")), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.state.inRawBlock = !1, this.state.inLink = !1, this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		let r = this.tokenizer;
		r.lexer = this;
		let i = this.state.lastToken, a = this.state.top, o = this.options.pedantic;
		o && (e = e.replace(Y.tabCharGlobal, "    ").replace(Y.spaceLine, ""));
		let s = !1, c = 0, l = 1 / 0, u, d = this.options.gfm && !o, f = d && r.paragraph === X.paragraph, p = r.rules.block, m = o ? a4 : this.options.gfm ? i4 : r4, h = p.newline === m.newline && p.code === m.code && p.fences === m.fences && p.heading === m.heading && p.hr === m.hr && p.blockquote === m.blockquote && p.list === m.list && p.html === m.html && p.def === m.def && p.table === m.table && p.lheading === m.lheading && p.lheadingAfterDef === m.lheadingAfterDef && p.text === m.text && r.space === X.space && r.code === X.code && r.fences === X.fences && r.heading === X.heading && r.hr === X.hr && r.blockquote === X.blockquote && r.list === X.list && r.html === X.html && r.def === X.def && r.table === X.table && r.lheading === X.lheading;
		for (; e;) {
			if (e.length < l) l = e.length;
			else {
				q(cf, this, r3).call(this, e.charCodeAt(0));
				break;
			}
			this.state.lastToken = t.at(-1);
			let i;
			if (this.options.extensions?.block?.some((n) => (i = n.call({ lexer: this }, e, t)) ? (e = e.substring(i.raw.length), t.push(i), s = !1, !0) : !1)) continue;
			let a = 0, p = 0, m = 0, g;
			if (h) {
				if ((p = e.charCodeAt(0)) === _y) {
					for (a = 1; a < 4 && e.charCodeAt(a) === _y;) a++;
					m = a < 4 ? e.charCodeAt(a) : _y;
				} else m = p;
			}
			if ((!h || p === gy || p === _y || p === hy) && (i = r.space(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				i.raw.length === 1 && n !== void 0 ? (n.raw += i.raw, n === rf(of, this) && af(sf, this, i.raw === "\n")) : (t.push(i), s = !1);
				continue;
			}
			if ((!h || a === 4 || m === hy) && (i = r.code(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (q(cf, this, m4).call(this, n, i.raw), n.text += "\n" + g1(i.text, "\n").replace(Y.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = n.text, s && i.raw.includes("\n") && Y.lheadingContInterrupt.test(i.raw) && (s = !1)) : (t.push(i), s = !1);
				continue;
			}
			if ((!h || !o && a < 4 && (m === m2 || m === n4)) && (i = r.fences(e)) || (!h || a < 4 && m === t2) && (i = r.heading(e)) || (!h || a < 4 && (m === i2 || m === p2 || m === n2)) && (i = r.hr(e)) || (!h || a < 4 && m === c2) && (i = r.blockquote(e)) || (!h || a < 4 && (m === n2 || m === r2 || m === i2 || m >= a2 && m <= o2)) && (i = r.list(e)) || (!h || (o ? a === 4 || m === s2 : a < 4 && m === s2)) && (i = r.html(e))) {
				e = e.substring(i.raw.length), t.push(i), s = !1;
				continue;
			}
			if ((!h || (o ? a === 4 || m === d2 : a < 4 && m === d2)) && (i = r.def(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (q(cf, this, m4).call(this, n, i.raw), n.text += "\n" + i.raw.replace(Y.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = n.text, s && i.raw.includes("\n") && Y.lheadingContInterrupt.test(i.raw) && (s = !1)) : (this.tokens.links[i.tag] || (this.tokens.links[i.tag] = {
					href: i.href,
					title: i.title
				}), t.push(i), s = !1);
				continue;
			}
			if ((!h || d && (g = e.indexOf("\n") !== -1)) && (i = r.table(e))) {
				e = e.substring(i.raw.length), t.push(i), s = !1;
				continue;
			}
			if (s && e.length < c && (s = !1, c = 0), !s && (!h || (g ?? e.indexOf("\n") !== -1))) {
				if (i = r.lheading(e)) {
					e = e.substring(i.raw.length), t.push(i), c = 0;
					continue;
				}
				this.state.lheadingTableStop ? (c = this.state.lheadingTableStop, this.state.lheadingTableStop = void 0) : c = 0;
			}
			let _ = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (_ = e.substring(0, t + 1));
			}
			if (this.state.top && (i = r.paragraph(_))) {
				let r = t.at(-1);
				(n || r === u && f) && r?.type === "paragraph" ? (q(cf, this, m4).call(this, r, i.raw), r.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = r.text, u = r) : (t.push(i), u = i), n = _.length !== e.length, e = e.substring(i.raw.length), s = !1;
			} else if (i = r.text(e)) {
				(e = e.substring(i.raw.length)).indexOf("\n", 1) !== -1 && !o && h && r.text === X.text && (s ? Y.lheadingLineInterrupt.test(i.raw) && (s = !1) : !Y.lheadingStartBlocker.test(i.raw) && !Y.lheadingLineInterrupt.test(i.raw) && (s = !0));
				let n = t.at(-1);
				n?.type === "text" ? (q(cf, this, m4).call(this, n, i.raw), n.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(i);
			} else if (e) {
				q(cf, this, r3).call(this, e.charCodeAt(0));
				break;
			}
		}
		return this.state.top = a, this.state.rejectedTable = void 0, this.state.lastToken = i, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		this.tokenizer.lexer = this;
		let n = this.state.linkParenPossible;
		this.state.linkParenPossible = e.includes(")");
		try {
			return q(cf, this, g4).call(this, e, t);
		} finally {
			this.state.linkParenPossible = n;
		}
	}
});
function m4(e, t) {
	let n = e === rf(of, this) ? rf(sf, this) : e.raw.endsWith("\n");
	e.raw += (n ? "" : "\n") + t, af(of, this, e), af(sf, this, t.length > 0 ? t.endsWith("\n") : !0);
}
function h4(e) {
	if (!e.includes("[")) return !1;
	let t = this.tokenizer.rules.inline.link;
	for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
	for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
		let e = t[0], n = e.lastIndexOf("[");
		if (e.charAt(0) !== "!" && Object.hasOwn(this.tokens.links, t0(e.slice(n + 1, -1), this.options.pedantic)) && !(n > 1 && q(cf, this, h4).call(this, e.slice(1, n - 1)))) return !0;
	}
	return !1;
}
function g4(e, t) {
	let n = e.includes("*") || e.includes("_") || e.includes("~"), r = e.indexOf("<"), i = r !== -1 && e.indexOf("<", r + 1) !== -1 ? {
		src: e,
		currentSrc: e
	} : void 0, a = e.includes("\\`") ? { currentSrc: e } : void 0, o = this.tokenizer, s = o.emStrong === X.emStrong && o.del === X.del, c = s && o.escape === X.escape && o.tag === X.tag && o.link === X.link && o.reflink === X.reflink && o.codespan === X.codespan && o.br === X.br && o.autolink === X.autolink, l = o.rules.inline, u = this.options.pedantic ? l4 : this.options.gfm ? this.options.breaks ? c4 : s4 : o4, d = c && l.escape === u.escape && l.tag === u.tag && l.link === u.link && l.reflink === u.reflink && l.nolink === u.nolink && l.emStrongLDelim === u.emStrongLDelim && l.code === u.code && l.br === u.br && l.delLDelim === u.delLDelim && l.autolink === u.autolink, f = n || this.options.hooks?.emStrongMask || !s || l.emStrongLDelim !== u.emStrongLDelim || l.delLDelim !== u.delLDelim ? q(cf, this, n3).call(this, e, a !== void 0, i) : e;
	if (!n && !i && !a) return q(cf, this, e3).call(this, e, f, t, !1, d);
	let p = n && d && !this.options.extensions?.inline?.length && o.url === X.url && o.inlineText === X.inlineText;
	{
		let e = n ? f : void 0, t = i;
		{
			let n = e === void 0 ? {} : c0(e);
			t && (n.tag = t), a && (n.code = a, s0++);
			let r = o0.get(o);
			r ? r.push(n) : o0.set(o, [n]);
		}
	}
	try {
		return q(cf, this, e3).call(this, e, f, t, p, d, i, a);
	} finally {
		u0(o);
	}
}
function _4(e, t) {
	let n = e.at(-1);
	n?.type === "text" && !!n.escaped === this.state.inRawBlock ? (n.raw += t, n.text += t) : e.push({
		type: "text",
		raw: t,
		text: t,
		escaped: this.state.inRawBlock
	});
}
function e3(e, t, n, r, i, a, o) {
	let s = this.tokenizer, c = s.url === X.url && s.inlineText === X.inlineText && function(e) {
		if (e.url === a1.url) {
			if (e.text === a1.text) return s1;
			if (e.text === o1.text) return c1;
		}
	}(s.rules.inline), l = e.length, u = c && e.includes("@") ? e.matchAll(c.bare) : void 0, d = u?.next().value, f = !1, p = "", m = 1 / 0, h = -1;
	for (; e;) {
		if (a && (a.currentSrc = e), o && (o.currentSrc = e), e.length < m) m = e.length;
		else {
			q(cf, this, r3).call(this, e.charCodeAt(0));
			break;
		}
		f || (p = ""), f = !1;
		let g;
		if (this.options.extensions?.inline?.some((t) => (g = t.call({ lexer: this }, e, n)) ? (e = e.substring(g.raw.length), n.push(g), !0) : !1)) continue;
		let _ = e.charCodeAt(0);
		if ((!i || _ === f2) && (g = s.escape(e)) || (!i || _ === s2) && (g = s.tag(e)) || (!i || _ === d2 || _ === e2) && (g = s.link(e))) {
			e = e.substring(g.raw.length), n.push(g);
			continue;
		}
		if ((!i || _ === d2 || _ === e2) && (g = s.reflink(e, this.tokens.links))) {
			e = e.substring(g.raw.length);
			let t = n.at(-1);
			g.type === "text" && t?.type === "text" && !!t.escaped == !!g.escaped ? (t.raw += g.raw, t.text += g.text) : n.push(g);
			continue;
		}
		if (r && (_ === n2 || _ === p2)) {
			let r = _ === n2 ? "*" : "_", i = t.length - e.length, a = d0(s, t, r);
			if (a <= i || i >= h) {
				let o = !1;
				if (r === "_" && u && !this.state.inLink) {
					for (; d && d.index + d[0].length <= i;) d = u.next().value;
					o = !!d && d.index + d[1].length <= i;
				}
				if (!o) {
					let o = 1;
					for (; o < e.length && e.charCodeAt(o) === _;) o++;
					if (a <= i) {
						q(cf, this, _4).call(this, n, e.substring(0, o)), e = e.substring(o), p = r, f = !0;
						continue;
					}
					if (h = i + o, o > 2) {
						let a = f0(s, t, r, i + o), c = o - a;
						if (c > 0) {
							q(cf, this, _4).call(this, n, e.slice(0, c)), e = e.slice(c), r !== "_" && (p = r), f = !0;
							continue;
						}
					}
				}
			}
		} else if (r && _ === n4) {
			let r = t.length - e.length;
			if (p0(s, t) <= r) {
				let t = 1;
				for (; t < e.length && e.charCodeAt(t) === n4;) t++;
				q(cf, this, _4).call(this, n, e.substring(0, t)), e = e.substring(t), p = "~", f = !0;
				continue;
			}
		}
		if ((!i || _ === n2 || _ === p2) && (g = s.emStrong(e, t, p)) || (!i || _ === m2) && (g = s.codespan(e)) || (!i || _ === _y || _ === f2 || _ === gy) && (g = s.br(e)) || (!i || _ === n4) && (g = s.del(e, t, p)) || (!i || _ === s2) && (g = s.autolink(e))) {
			e = e.substring(g.raw.length), n.push(g);
			continue;
		}
		let v = 1 / 0, y = 1 / 0;
		if (u && !this.state.inLink) {
			let t = l - e.length;
			for (; d && d.index + d[0].length <= t;) d = u.next().value;
			d && (v = d.index + d[1].length - t, y = d.index + d[0].length - t);
		}
		if (!this.state.inLink && (!c || v <= 0 || (_ === g2 || _ === u2 || _ === h2 || _ === l2 || _ === e4 || _ === _2 || _ === t4) && c.urlStart.test(e)) && (g = s.url(e))) {
			e = e.substring(g.raw.length), n.push(g);
			continue;
		}
		let b = e;
		if (this.options.extensions?.startInline) {
			let t = 1 / 0, n = e.slice(1), r;
			this.options.extensions.startInline.forEach((e) => {
				typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
			}), t < 1 / 0 && t >= 0 && (b = e.substring(0, t + 1));
		}
		if (v > 0 && y < b.length && (b = b.slice(0, v)), g = c ? my(b, c.text, this.state.inRawBlock) : s.inlineText(b)) {
			if (e = e.substring(g.raw.length), g.raw.slice(-1) !== "_") {
				let e = g.raw, t = e.charCodeAt(e.length - 1);
				p = t >= 56320 && t <= 57343 && e.length >= 2 && e.charCodeAt(e.length - 2) >= 55296 && e.charCodeAt(e.length - 2) <= 56319 ? e.slice(-2) : e.slice(-1);
			}
			f = !0;
			let t = n.at(-1);
			t?.type === "text" && !!t.escaped == !!g.escaped ? (t.raw += g.raw, t.text += g.text) : n.push(g);
		} else if (e) {
			q(cf, this, r3).call(this, e.charCodeAt(0));
			break;
		}
	}
	return n;
}
function t3(e, t, n) {
	let { blockSkip: r, tag: i, autolink: a } = this.tokenizer.rules.inline, o = i === iv, s = a === av, c = n && e !== t, l = "", u = 0, d;
	for (r.lastIndex = 0; d = r.exec(e);) {
		let f = d.index + (d[2] ? d[2].length : 0), p = d.index + d[0].length, m = d.groups?.b;
		if (m && t[p - m.length - 1] === "`") r.lastIndex = f + m.length;
		else {
			if (e.charAt(f) === "<") {
				let e = !o || !n || h0(n, f), l = !s || !n || d[0] !== "<" || c && (n.lastGt ??= t.lastIndexOf(">")) > f;
				if (!e && !l) {
					r.lastIndex = f + 1;
					continue;
				}
				let u = t.slice(f), m = e && i.exec(u) || l && a.exec(u);
				if (!m) {
					r.lastIndex = f + 1;
					continue;
				}
				p = f + m[0].length, r.lastIndex = p;
			}
			l += e.slice(u, f) + "[" + "a".repeat(p - f - 2) + "]", u = p;
		}
	}
	return l + e.slice(u);
}
function n3(e, t, n) {
	let r = e;
	if (function(e) {
		if (!e) return !1;
		for (let t in e) if (Object.hasOwn(e, t)) return !0;
		return !1;
	}(this.tokens.links) && e.includes("[")) {
		let e = this.tokenizer.rules.inline.reflinkSearch, t = (n) => {
			let r = "", i = 0, a, o = e.lastIndex;
			for (e.lastIndex = 0; a = e.exec(n);) {
				let o = a[0], s = a.index + +(o.charAt(0) === "!"), c = 0;
				for (; n[s - c - 1] === "\\";) c++;
				if (c % 2 == 1) {
					e.lastIndex = s + 1;
					continue;
				}
				let l = o.lastIndexOf("[");
				if (!Object.hasOwn(this.tokens.links, t0(o.slice(l + 1, -1), this.options.pedantic))) continue;
				let u = "[" + "a".repeat(o.length - 2) + "]";
				if (l > 1 && o.charAt(0) !== "!") {
					let n = o.slice(1, l - 1), r = e.lastIndex;
					e.lastIndex = 0;
					let i = q(cf, this, h4).call(this, n);
					e.lastIndex = r, i && (u = "[" + t(n) + "][" + "a".repeat(o.length - l - 2) + "]", e.lastIndex = r);
				}
				r += n.slice(i, a.index) + u, i = a.index + o.length;
			}
			return e.lastIndex = o, r + n.slice(i);
		};
		r = t(r);
	}
	let i = this.tokenizer.rules.inline, { anyPunctuationOutsideCode: a } = i;
	return t && a === sv ? r = function(e) {
		let { backtickRunOrEscape: t } = Y, n = /* @__PURE__ */ new Set(), r = "", i = 0, a;
		for (t.lastIndex = 0; a = t.exec(e);) {
			let o = a.index, s = a[0].length;
			if (a[1]) r += e.slice(i, o) + "+".repeat(s), i = o + s;
			else if (!n.has(s)) {
				let a = _0(e, o + s, s);
				a === -1 ? n.add(s) : (r += e.slice(i, o + s) + e.slice(o + s, a).replaceAll("`", "+"), i = a, t.lastIndex = a + s);
			}
		}
		return r + e.slice(i);
	}(r) : (a !== sv || r.includes("\\") || r.includes("`")) && (r = r.replace(a, (e, t, n) => n ? "+".repeat(e.length) : t ? t + e.slice(t.length, -t.length).replaceAll("`", "+") + t : e)), (i.blockSkip !== u4 || r.includes("[") || r.includes("`") || r.includes("<")) && (r = q(cf, this, t3).call(this, r, e, n)), r = this.options.hooks?.emStrongMask?.call({ lexer: this }, r) ?? r;
}
function r3(e) {
	let t = "Infinite loop on byte: " + e;
	if (this.options.silent) console.error(t);
	else throw Error(t);
}
fy.blockTokens = p4.prototype.blockTokens, fy.inline = p4.prototype.inline;
function i3(e, t = !1) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = i;
		if (i.type === "codespan" || i.type === "escape" || t && i.type === "text") {
			let e = p1(i.text, !0);
			e !== i.text && (a = {
				...i,
				text: e
			});
		} else if (i.type === "link" && i.autolink) {
			let e = p1(i.text, !0), t = i.tokens, n = t && (t.length === 1 && t[0].type === "text" && t[0].text === i.text ? e === i.text ? t : [{
				...t[0],
				text: e
			}] : i3(t, !0));
			(e !== i.text || n !== t) && (a = n === t ? {
				...i,
				text: e
			} : {
				...i,
				text: e,
				tokens: n
			});
		} else if ("tokens" in i && i.tokens) {
			let e = i3(i.tokens, t);
			e !== i.tokens && (a = {
				...i,
				tokens: e
			});
		}
		a === i ? n && n.push(i) : (n ||= e.slice(0, r)).push(a);
	}
	return n || e;
}
var a3 = class {
	constructor(e) {
		K(this, "options", void 0), K(this, "parser", void 0), this.options = e || pf;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").trim().match(Y.notSpaceStart)?.[0], i = e ? e.replace(Y.endingNewline, "") + "\n" : "";
		return r ? "<pre><code class=\"language-" + p1(r) + "\">" + (n ? i : p1(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : p1(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		return `<li>${this.parser.parse(e.tokens)}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\"> ";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${p1(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, text: n, tokens: r, autolink: i }) {
		let a = i ? p1(n, !0) : this.parser.parseInline(r), o = m1(e);
		if (o === null) return a;
		e = p1(o, i);
		let s = "<a href=\"" + e + "\"";
		return t && (s += " title=\"" + p1(t) + "\""), s += ">" + a + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(i3(r), this.parser.textRenderer));
		let i = m1(e);
		if (i === null) return p1(n);
		e = i;
		let a = `<img src="${p1(e)}" alt="${p1(n)}"`;
		return t && (a += ` title="${p1(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : p1(e.text);
	}
}, o3 = class {
	constructor() {
		K(this, "parser", void 0);
	}
	strong({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	em({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	image({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	br() {
		return "\n";
	}
	checkbox({ raw: e }) {
		return e;
	}
}, s3 = /* @__PURE__ */ new WeakSet();
function c3(e, t, n) {
	let r = (n || pf).renderer, i = r?.parser, a = r?.options, o = new l3(n);
	if (!r) return t ? o.parseInline(e) : o.parse(e);
	s3.add(o);
	try {
		return t ? o.parseInline(e) : o.parse(e);
	} finally {
		s3.delete(o), i && a && s3.has(i) && (r.parser = i, r.options = a);
	}
}
var l3 = class {
	constructor(e) {
		K(this, "options", void 0), K(this, "renderer", void 0), K(this, "textRenderer", void 0), this.options = e || pf, this.options.renderer = this.options.renderer || new a3(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new o3(), this.textRenderer.parser = this;
	}
	static parse(e, t) {
		return c3(e, !1, t);
	}
	static parseInline(e, t) {
		return c3(e, !0, t);
	}
	parse(e) {
		this.renderer.parser = this;
		let t = this.options.extensions?.renderers, n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (t && Object.hasOwn(t, i.type) && t[i.type]) {
				let e = t[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"checkbox",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(i.type)) {
					n += e === !1 ? "" : e ?? "";
					continue;
				}
			}
			switch (i.type) {
				case "space":
					n += this.renderer.space(i);
					break;
				case "hr":
					n += this.renderer.hr(i);
					break;
				case "heading":
					n += this.renderer.heading(i);
					break;
				case "code":
					n += this.renderer.code(i);
					break;
				case "table":
					n += this.renderer.table(i);
					break;
				case "blockquote":
					n += this.renderer.blockquote(i);
					break;
				case "list":
					n += this.renderer.list(i);
					break;
				case "checkbox":
					n += this.renderer.checkbox(i);
					break;
				case "html":
					n += this.renderer.html(i);
					break;
				case "def":
					n += this.renderer.def(i);
					break;
				case "paragraph":
					n += this.renderer.paragraph(i);
					break;
				case "text":
					n += this.renderer.text(i);
					break;
				default: {
					let e = "Token with \"" + i.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		t.parser = this;
		let n = this.options.extensions?.renderers, r = "";
		for (let i = 0; i < e.length; i++) {
			let a = e[i];
			if (n && Object.hasOwn(n, a.type) && n[a.type]) {
				let e = n[a.type].call({ parser: this }, a);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"checkbox",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(a.type)) {
					r += e === !1 ? "" : e ?? "";
					continue;
				}
			}
			switch (a.type) {
				case "escape":
					r += t.text(a);
					break;
				case "html":
					r += t.html(a);
					break;
				case "link":
					r += t.link(a);
					break;
				case "image":
					r += t.image(a);
					break;
				case "checkbox":
					r += t.checkbox(a);
					break;
				case "strong":
					r += t.strong(a);
					break;
				case "em":
					r += t.em(a);
					break;
				case "codespan":
					r += t.codespan(a);
					break;
				case "br":
					r += t.br(a);
					break;
				case "del":
					r += t.del(a);
					break;
				case "text":
					r += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return r;
	}
}, u3 = (lf = class {
	constructor(e) {
		K(this, "options", void 0), K(this, "block", void 0), this.options = e || pf;
	}
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer(e = this.block) {
		return e ? p4.lex : p4.lexInline;
	}
	provideParser(e = this.block) {
		return e ? l3.parse : l3.parseInline;
	}
}, K(lf, "passThroughHooks", /* @__PURE__ */ new Set([
	"preprocess",
	"postprocess",
	"processAllTokens",
	"emStrongMask"
])), K(lf, "passThroughHooksRespectAsync", /* @__PURE__ */ new Set([
	"preprocess",
	"postprocess",
	"processAllTokens"
])), lf), d3 = /* @__PURE__ */ new Set(["options", "parser"]), f3 = /* @__PURE__ */ new Set([
	"options",
	"rules",
	"lexer"
]), p3 = /* @__PURE__ */ new Set(["options", "block"]);
function m3(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e.push(t[n]);
	else e.push(t);
}
function h3(e) {
	return (t, n) => {
		let r = { ...n }, i = {
			...this.defaults,
			...r
		}, a = q(df, this, g3).call(this, !!i.silent, !!i.async);
		if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
		if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
		if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
		if (i.hooks && ((i.async || rf(uf, this) || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === u3.prototype && (i.hooks = Object.assign(Object.create(u3.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
			let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer(e) : e ? p4.lex : p4.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
			i.walkTokens && await Promise.all(this.walkTokensWithExtensions(a, i.walkTokens, i.extensions));
			let o = await (i.hooks ? await i.hooks.provideParser(e) : e ? l3.parse : l3.parseInline)(a, i);
			return i.hooks ? await i.hooks.postprocess(o) : o;
		})().catch(a);
		let o = i.hooks;
		try {
			var s;
			o && (af(uf, this, (s = rf(uf, this), ++s)), t = o.preprocess(t));
			let n = (i.hooks ? i.hooks.provideLexer(e) : e ? p4.lex : p4.lexInline)(t, i);
			i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokensWithExtensions(n, i.walkTokens, i.extensions);
			let r = (i.hooks ? i.hooks.provideParser(e) : e ? l3.parse : l3.parseInline)(n, i);
			return i.hooks && (r = i.hooks.postprocess(r)), r;
		} catch (e) {
			return a(e);
		} finally {
			var c;
			o && af(uf, this, (c = rf(uf, this), --c));
		}
	};
}
function g3(e, t) {
	return (n) => {
		let r = n instanceof Error ? n : Error(String(n)), i = r.message + "\nPlease report this to https://github.com/markedjs/marked.";
		if (e) {
			let e = "<p>An error occurred:</p><pre>" + p1(i, !0) + "</pre>";
			return t ? Promise.resolve(e) : e;
		}
		try {
			r.message = i;
		} catch {}
		if (t) return Promise.reject(r);
		throw r;
	};
}
var _3 = new (uf = /* @__PURE__ */ new WeakMap(), df = /* @__PURE__ */ new WeakSet(), class {
	constructor(...e) {
		tf(this, df), nf(this, uf, 0), K(this, "defaults", ff()), K(this, "options", this.setOptions), K(this, "parse", q(df, this, h3).call(this, !0)), K(this, "parseInline", q(df, this, h3).call(this, !1)), K(this, "Parser", l3), K(this, "Renderer", a3), K(this, "TextRenderer", o3), K(this, "Lexer", p4), K(this, "Tokenizer", ly), K(this, "Hooks", u3), this.use(...e);
	}
	walkTokens(e, t) {
		return this.walkTokensWithExtensions(e, t, this.defaults.extensions);
	}
	walkTokensWithExtensions(e, t, n) {
		let r = [];
		for (let i of e) switch (m3(r, t.call(this, i)), i.type) {
			case "table": {
				let e = i;
				for (let i of e.header) m3(r, this.walkTokensWithExtensions(i.tokens, t, n));
				for (let i of e.rows) for (let e of i) m3(r, this.walkTokensWithExtensions(e.tokens, t, n));
				break;
			}
			case "list": {
				let e = i;
				m3(r, this.walkTokensWithExtensions(e.items, t, n));
				break;
			}
			default: {
				let e = i, a = n?.childTokens && Object.hasOwn(n.childTokens, e.type) ? n.childTokens[e.type] : void 0;
				a ? a.forEach((i) => {
					if (e[i]) {
						let a = e[i].flat(1 / 0);
						m3(r, this.walkTokensWithExtensions(a, t, n));
					}
				}) : e.tokens && m3(r, this.walkTokensWithExtensions(e.tokens, t, n));
			}
		}
		return r;
	}
	use(...e) {
		return e.forEach((e) => {
			let t = { ...e };
			if (t.async = this.defaults.async || t.async || !1, e.extensions) {
				let n = this.defaults.extensions || {
					renderers: Object.create(null),
					childTokens: Object.create(null)
				};
				e.extensions.forEach((e) => {
					if (!e.name) throw Error("extension name required");
					if ("renderer" in e && e.renderer) {
						let t = e.renderer, r = n.renderers[e.name];
						r ? n.renderers[e.name] = function(...e) {
							let n = t.apply(this, e);
							return n === !1 && (n = r.apply(this, e)), n;
						} : n.renderers[e.name] = t;
					}
					if ("tokenizer" in e && e.tokenizer) {
						if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
						let t = n[e.level];
						t ? t.unshift(e.tokenizer) : n[e.level] = [e.tokenizer], e.start && (e.level === "block" ? n.startBlock ? n.startBlock.push(e.start) : n.startBlock = [e.start] : e.level === "inline" && (n.startInline ? n.startInline.push(e.start) : n.startInline = [e.start]));
					}
					"childTokens" in e && e.childTokens && (n.childTokens[e.name] = e.childTokens);
				}), t.extensions = n;
			} else "extensions" in t && delete t.extensions;
			if (e.renderer) {
				let n = this.defaults.renderer || new a3(this.defaults);
				for (let t in e.renderer) {
					if (!(t in n) || t in Object.prototype) throw Error(`renderer '${t}' does not exist`);
					if (d3.has(t)) continue;
					let r = t, i = e.renderer[r];
					if (i === void 0) continue;
					let a = n[r];
					n[r] = (...e) => {
						let t = i.apply(n, e);
						return t === !1 && (t = a.apply(n, e)), t === !1 ? "" : t ?? "";
					};
				}
				t.renderer = n;
			} else "renderer" in t && delete t.renderer;
			if (e.tokenizer) {
				let n = this.defaults.tokenizer || new ly(this.defaults);
				for (let t in e.tokenizer) {
					if (!(t in n) || t in Object.prototype) throw Error(`tokenizer '${t}' does not exist`);
					if (f3.has(t)) continue;
					let r = t, i = e.tokenizer[r];
					if (i === void 0) continue;
					let a = n[r];
					n[r] = (...e) => {
						let t = i.apply(n, e);
						return t === !1 && (t = a.apply(n, e)), t;
					};
				}
				t.tokenizer = n;
			} else "tokenizer" in t && delete t.tokenizer;
			if (e.hooks) {
				let n = this.defaults.hooks || new u3();
				for (let t in e.hooks) {
					if (!(t in n) || t in Object.prototype) throw Error(`hook '${t}' does not exist`);
					if (p3.has(t)) continue;
					let r = t, i = e.hooks[r];
					if (i === void 0) continue;
					let a = n[r];
					if (u3.passThroughHooks.has(t)) {
						let e = u3.passThroughHooksRespectAsync.has(t);
						n[r] = function(t) {
							let r = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? n;
							if (e && r.options.async) return (async () => {
								let e = await i.call(r, t);
								return a.call(r, e);
							})();
							let o = i.call(r, t);
							return a.call(r, o);
						};
					} else n[r] = function(...e) {
						let t = this && typeof this == "object" && this.options ? this : n;
						if (t.options.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let r = i.apply(t, e);
						return r === !1 && (r = a.apply(t, e)), r;
					};
				}
				t.hooks = n;
			} else "hooks" in t && delete t.hooks;
			if (e.walkTokens) {
				let n = this.defaults.walkTokens, r = e.walkTokens;
				t.walkTokens = function(e) {
					let t = [];
					return m3(t, r.call(this, e)), n && m3(t, n.call(this, e)), t;
				};
			} else "walkTokens" in t && delete t.walkTokens;
			this.defaults = {
				...this.defaults,
				...t
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return p4.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return l3.parse(e, t ?? this.defaults);
	}
})();
function Z(e, t) {
	return _3.parse(e, t);
}
Z.options = Z.setOptions = function(e) {
	return _3.setOptions(e), Z.defaults = _3.defaults, mf(Z.defaults), Z;
}, Z.getDefaults = ff, Z.defaults = pf, Z.use = function(...e) {
	return _3.use(...e), Z.defaults = _3.defaults, mf(Z.defaults), Z;
}, Z.walkTokens = function(e, t) {
	return _3.walkTokens(e, t);
}, Z.parseInline = function(e, t) {
	return _3.parseInline(e, t);
}, Z.Parser = l3, Z.parser = l3.parse, Z.Renderer = a3, Z.TextRenderer = o3, Z.Lexer = p4, Z.lexer = p4.lex, Z.Tokenizer = ly, Z.Hooks = u3, Z.parse = Z, Z.options, Z.setOptions, Z.walkTokens, Z.parseInline, l3.parse, p4.lex, e`
  .ha-md-rich {
    font-size: 0.88rem;
    line-height: 1.52;
    word-break: break-word;
  }
  .ha-md-rich h1,
  .ha-md-rich h2,
  .ha-md-rich h3,
  .ha-md-rich h4 {
    margin: 10px 0 4px;
    font-weight: 700;
    line-height: 1.3;
  }
  .ha-md-rich p {
    margin: 0 0 8px;
  }
  .ha-md-rich p:last-child {
    margin-bottom: 0;
  }
  .ha-md-rich ul,
  .ha-md-rich ol {
    margin: 4px 0 8px;
    padding-left: 20px;
  }
  .ha-md-rich blockquote {
    margin: 6px 0;
    padding: 6px 12px;
    border-left: 3px solid var(--accent);
    background: var(--surface-2);
    border-radius: 0 8px 8px 0;
    color: var(--muted);
  }
  .ha-md-rich code {
    font-family: var(--paper-font-code_-_font-family, ui-monospace, SFMono-Regular, monospace);
    font-size: 0.82em;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
  }
  .ha-md-rich pre {
    margin: 8px 0;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.28);
    border: 1px solid var(--ha-ui-glass-border);
    overflow-x: auto;
    font-size: 0.8rem;
  }
  .ha-md-rich pre code {
    background: transparent;
    padding: 0;
  }
  .ha-md-rich table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0;
    font-size: 0.82rem;
  }
  .ha-md-rich th,
  .ha-md-rich td {
    padding: 6px 8px;
    border: 1px solid var(--ha-ui-glass-border);
    text-align: left;
  }
  .ha-file-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
    color: var(--accent);
    font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
    font-size: 0.78em;
    cursor: pointer;
    text-decoration: none;
  }
`, e`
    .ha-chat-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ha-chat-master-detail {
      display: grid;
      grid-template-columns: 320px minmax(0, 1fr);
      min-height: min(68dvh, 720px);
      height: min(74dvh, 780px);
      border-radius: 18px;
      overflow: hidden;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-sidebar {
      display: flex;
      flex-direction: column;
      border-right: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-1, var(--ha-ui-glass-bg));
      min-height: 0;
    }
    .ha-chat-sidebar-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search input {
      width: 100%;
      box-sizing: border-box;
      border-radius: 10px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
      padding: 7px 10px;
      font: inherit;
      font-size: 0.82rem;
    }
    .ha-chat-sidebar-search input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-color: color-mix(in srgb, var(--accent) 55%, var(--ha-ui-glass-border));
    }
    .ha-chat-sidebar-filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: var(--muted);
    }
    .ha-chat-session-list {
      flex: 1 1 auto;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      padding: 6px;
      gap: 4px;
    }
    .ha-chat-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-bottom: 4px;
    }
    .ha-chat-group-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 6px 8px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--muted);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .ha-chat-group-head:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
    }
    .ha-chat-group-body {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding-left: 2px;
    }
    .ha-chat-session-wrap {
      position: relative;
      display: flex;
      align-items: stretch;
      border-radius: 12px;
      border: 1px solid transparent;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .ha-chat-session-wrap:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.05));
    }
    .ha-chat-session-wrap.active {
      background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
    }
    .ha-chat-session-item {
      display: flex;
      align-items: center;
      gap: 9px;
      flex: 1 1 auto;
      min-width: 0;
      text-align: left;
      padding: 8px 10px;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
    }
    .ha-chat-avatar {
      position: relative;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      font-size: 0.76rem;
      font-weight: 700;
      background: color-mix(in srgb, var(--accent) 20%, var(--surface-2));
      color: var(--primary-text-color);
    }
    .ha-chat-avatar-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--pos, #22c55e);
      border: 2px solid var(--surface-1, var(--ha-ui-glass-bg));
    }
    .ha-chat-session-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .ha-chat-session-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
    }
    .ha-chat-session-title {
      font-size: 0.84rem;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-sub {
      font-size: 0.72rem;
      color: var(--muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-actions {
      display: none;
      align-items: center;
      gap: 2px;
      padding-right: 4px;
      flex-shrink: 0;
    }
    .ha-chat-session-wrap:hover .ha-chat-session-actions,
    .ha-chat-session-wrap:focus-within .ha-chat-session-actions,
    .ha-chat-session-wrap.active .ha-chat-session-actions {
      display: flex;
    }
    .ha-chat-mini-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: var(--muted);
      cursor: pointer;
      font-size: 0.74rem;
      padding: 0;
    }
    .ha-chat-mini-btn:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.1));
      color: var(--primary-text-color);
    }
    .ha-chat-mini-btn.danger:hover {
      color: var(--neg);
    }
    .ha-chat-detail {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
    }
    .ha-chat-detail-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-elevated);
      flex-wrap: wrap;
    }
    .ha-chat-readonly-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 14px;
      font-size: 0.76rem;
      color: var(--warn, #f59e0b);
      background: color-mix(in srgb, var(--warn, #f59e0b) 10%, transparent);
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-detail-body {
      flex: 1 1 auto;
      overflow-y: auto;
      padding: 12px 14px;
      min-height: 0;
    }
    .ha-chat-detail-foot {
      padding: 10px 12px;
      border-top: 1px solid var(--ha-ui-glass-border);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ha-chat-toolbar {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.74rem;
    }
    .ha-chat-back-btn {
      display: none;
    }
    @media (max-width: 780px) {
      .ha-chat-master-detail {
        grid-template-columns: 1fr;
        height: calc(100dvh - 180px - env(safe-area-inset-bottom, 0px));
        min-height: 440px;
      }
      .ha-chat-master-detail.show-detail .ha-chat-sidebar {
        display: none;
      }
      .ha-chat-master-detail:not(.show-detail) .ha-chat-detail {
        display: none;
      }
      .ha-chat-back-btn {
        display: inline-flex;
      }
      .ha-chat-session-actions {
        display: flex;
      }
    }
    .ha-chat-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 58vh;
      overflow-y: auto;
      padding: 4px 2px;
    }
    .ha-chat-detail-body .ha-chat-feed {
      max-height: none;
      height: 100%;
    }
    .ha-chat-msg {
      max-width: min(88%, 720px);
      padding: 11px 14px;
      border-radius: 16px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
      animation: ha-tab-enter 200ms var(--ha-ui-spring) both;
    }
    .ha-chat-msg.user {
      align-self: flex-end;
      background: color-mix(in srgb, var(--accent) 18%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
      border-bottom-right-radius: 5px;
    }
    .ha-chat-msg.assistant {
      align-self: flex-start;
      border-bottom-left-radius: 5px;
    }
    .ha-chat-msg.system {
      align-self: center;
      max-width: 100%;
      font-size: 0.78rem;
      color: var(--muted);
    }
    .ha-chat-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--muted);
      margin-bottom: 5px;
    }
    .ha-chat-time {
      font-size: 0.68rem;
      color: var(--muted);
      text-align: right;
      margin-top: 5px;
      opacity: 0.78;
    }
    @keyframes ha-blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .ha-stream-cursor {
      display: inline-block;
      width: 7px;
      height: 14px;
      margin-left: 2px;
      vertical-align: text-bottom;
      border-radius: 2px;
      background: var(--accent);
      animation: ha-blink 900ms steps(1) infinite;
    }
    .ha-steps-card,
    .ha-tool-group {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--ha-ui-glass-border);
      font-size: 0.8rem;
    }
    .ha-step-row {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 3px 0;
    }
    .ha-diff-block {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid var(--ha-ui-glass-border);
      font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
      font-size: 0.76rem;
      white-space: pre-wrap;
      overflow-x: auto;
    }
    .ha-quick-replies {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .ha-chat-composer {
      display: flex;
      gap: 8px;
      align-items: flex-end;
      padding: 8px;
      border-radius: 16px;
      background: var(--ha-ui-glass-elevated);
      border: 1px solid var(--ha-ui-glass-border);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-input {
      flex: 1 1 auto;
      min-height: 40px;
      max-height: 150px;
      resize: vertical;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.88rem;
      padding: 6px 8px;
    }
    .ha-chat-input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-radius: 6px;
    }
  `;
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/styles.js
var e6 = e`
  .ha-cfg-appearance-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 9px 14px;
    margin-bottom: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }
  .ha-cfg-appearance-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-cfg-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ha-cfg-label {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-req {
    color: var(--neg);
    margin-left: 3px;
    font-weight: 700;
  }
  .ha-cfg-info-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    border-radius: 50%;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
  }
  .ha-cfg-info-btn:hover,
  .ha-cfg-info-btn.active {
    border-color: var(--accent);
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
  }
  .ha-cfg-info-btn:focus-visible,
  .ha-cfg-pill-opt:focus-visible,
  .ha-cfg-menu-card:focus-visible,
  .ha-cfg-input:focus-visible,
  .ha-cfg-select:focus-visible,
  .ha-cfg-textarea:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-cfg-info-box {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) 8%, var(--surface-2));
    border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--ha-ui-glass-border));
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--primary-text-color);
  }
  .ha-cfg-info-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }
  .ha-cfg-input,
  .ha-cfg-select,
  .ha-cfg-textarea {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-cfg-input:focus,
  .ha-cfg-select:focus,
  .ha-cfg-textarea:focus {
    border-color: var(--accent);
  }
  .ha-cfg-input[aria-invalid="true"],
  .ha-cfg-select[aria-invalid="true"],
  .ha-cfg-textarea[aria-invalid="true"] {
    border-color: var(--neg);
  }
  .ha-cfg-toggle-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 11px 13px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    margin-bottom: 12px;
  }
  .ha-cfg-toggle-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .ha-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    flex-shrink: 0;
    cursor: pointer;
  }
  .ha-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .ha-switch-track {
    position: relative;
    display: block;
    width: 44px;
    height: 24px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--muted) 35%, transparent);
    border: 1px solid var(--ha-ui-glass-border);
    transition: background 180ms ease, border-color 180ms ease;
  }
  .ha-switch-track::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
    transition: transform 180ms var(--ha-ui-spring);
  }
  .ha-switch input:checked + .ha-switch-track {
    background: var(--accent);
    border-color: transparent;
  }
  .ha-switch input:checked + .ha-switch-track::after {
    transform: translateX(20px);
  }
  .ha-cfg-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ha-cfg-pill-opt {
    min-height: var(--faserf-tap-min, 44px);
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--muted);
    border-radius: 10px;
    padding: 7px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 150ms ease;
  }
  .ha-cfg-pill-opt.active {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  }
  .ha-cfg-range-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ha-cfg-range-row input[type="range"] {
    flex: 1 1 auto;
    accent-color: var(--accent);
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-cfg-menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 10px;
  }
  .ha-cfg-menu-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 160ms ease, transform var(--ha-ui-spring-fast), background 160ms ease;
  }
  .ha-cfg-menu-card:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 6%, var(--surface-2));
    transform: translate3d(0, -1px, 0);
  }
  .ha-cfg-err {
    font-size: 0.77rem;
    color: var(--neg);
    margin-top: 2px;
    font-weight: 500;
  }
  .ha-cfg-err-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--neg) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--neg) 35%, transparent);
    color: var(--neg);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-saved-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--pos) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--pos) 35%, transparent);
    color: var(--pos);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-step-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-step-badges {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .ha-cfg-actions {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-actions-right {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-left: auto;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-switch-track,
    .ha-switch-track::after,
    .ha-cfg-menu-card,
    .ha-cfg-pill-opt {
      transition: none !important;
    }
  }
`;
function t6(e) {
	let t = {};
	for (let n of e?.data_schema ?? []) {
		let e = n.description?.suggested_value;
		e === void 0 ? n.default === void 0 ? n.type === "boolean" || n.selector?.boolean !== void 0 ? t[n.name] = !1 : n.selector?.select?.multiple ? t[n.name] = [] : t[n.name] = "" : t[n.name] = n.default : t[n.name] = e;
	}
	return t;
}
function n6(e) {
	return (e?.locale?.language || e?.language || "en").toLowerCase();
}
function r6(e, t) {
	return e === "de" || e === "en" ? e : n6(t).startsWith("de") ? "de" : "en";
}
function i6(e, t, n) {
	if (n) return n[`component.${e}.options.${t}`] || n[`component.${e}.config.${t}`];
}
function a6(e, t, n, r = "en") {
	let i = i6(e, `error.${t}`, n);
	if (i) return i;
	let a = {
		cannot_connect: ["Failed to connect.", "Verbindung fehlgeschlagen."],
		invalid_auth: ["Invalid authentication credentials.", "Ungültige Zugangsdaten."],
		unknown: ["Unexpected error occurred.", "Ein unerwarteter Fehler ist aufgetreten."]
	}[t];
	return a ? r === "de" ? a[1] : a[0] : t.replace(/_/g, " ");
}
function o6(e, t, n, r = "en") {
	return t ? i6(e, `abort.${t}`, n) || (t === "already_configured" ? r === "de" ? "Dieser Dienst ist bereits eingerichtet." : "This service is already configured." : t.replace(/_/g, " ")) : r === "de" ? "Der Konfigurationsdialog wurde beendet." : "The configuration flow ended.";
}
async function s6(e, t) {
	if (!e.callWS) return {};
	let n = n6(e) || "en", r = (r) => e.callWS({
		type: "frontend/get_translations",
		category: r,
		integration: t,
		language: n
	}).then((e) => e?.resources ?? {}).catch(() => ({})), [i, a] = await Promise.all([r("options"), r("config")]);
	return {
		...a,
		...i
	};
}
async function c6(e, t, n, r) {
	let i = r?.entries && r.entries.length > 0 ? r.entries : await e.callApi("GET", `config/config_entries/entry?domain=${encodeURIComponent(t)}`);
	if (!i.length) return {
		entries: [],
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		loading: !1
	};
	let a = i.find((e) => e.entry_id === n) ?? i[0];
	if (a.supports_options === !1) return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		liveTranslations: r?.liveTranslations ?? {},
		loading: !1
	};
	let o = r?.liveTranslations !== void 0 && Object.keys(r.liveTranslations).length > 0 ? Promise.resolve(r.liveTranslations) : s6(e, t), [s, c] = await Promise.all([e.callApi("POST", "config/config_entries/options/flow", { handler: a.entry_id }), o]), l = t6(s);
	return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: s,
		stepHistory: s.step_id ? [s.step_id] : [],
		values: { ...l },
		initialValues: l,
		dirty: !1,
		liveTranslations: c,
		loading: !1,
		error: ""
	};
}
async function l6(e, t, n, r) {
	let i = r ? function(e, t) {
		let n = {}, r = new Map(e.map((e) => [e.name, e]));
		for (let [e, i] of Object.entries(t)) (!r.get(e)?.optional || i !== "" && i != null) && (n[e] = i);
		return n;
	}(r, n) : n;
	return e.callApi("POST", `config/config_entries/options/flow/${t}`, i);
}
async function u6(e, t) {
	await e.callApi("POST", `config/config_entries/entry/${encodeURIComponent(t)}/reload`);
}
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/fields.js
function d6(e) {
	return e.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
// node_modules/@faserf/ha-ui/dist/ha-ui/controls-styles.js
var f6 = e`
  .ha-filter-bar {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-filter-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-search-wrap {
    position: relative;
    flex: 1 1 220px;
    min-width: 0;
  }
  .ha-search-input {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px 9px 34px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-search-input:focus-visible {
    border-color: var(--faserf-accent, var(--accent));
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-search-icon {
    position: absolute;
    left: 11px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
  }
  .ha-chip-row {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }
  .ha-chip-row::-webkit-scrollbar {
    display: none;
  }
  .ha-chip {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 14px;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    transition: all 160ms var(--ha-ui-spring);
  }
  .ha-chip.active {
    background: var(--faserf-accent-soft, color-mix(in oklch, var(--accent) 16%, transparent));
    color: var(--faserf-accent-text, var(--accent));
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, transparent);
  }
  .ha-seg {
    display: inline-flex;
    padding: 3px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    gap: 2px;
  }
  .ha-seg button {
    border: none;
    border-radius: 9px;
    padding: 6px 12px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, color 150ms ease;
  }
  .ha-seg button.active {
    background: var(--ha-ui-glass-elevated);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .ha-prog-track {
    height: 8px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }
  .ha-prog-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 320ms var(--ha-ui-spring);
  }
  .ha-prog-fill.pos { background: var(--pos); }
  .ha-prog-fill.warn { background: var(--warn); }
  .ha-prog-fill.neg { background: var(--neg); }

  .ha-table-wrap {
    overflow-x: auto;
    border-radius: 12px;
  }
  .ha-data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }
  .ha-data-table th {
    text-align: left;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding: 9px 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    white-space: nowrap;
  }
  .ha-data-table td {
    padding: 10px;
    border-bottom: 1px solid color-mix(in srgb, var(--ha-ui-glass-border) 65%, transparent);
    vertical-align: middle;
  }
  .ha-data-table tr:last-child td {
    border-bottom: none;
  }
  .ha-data-table tr:hover td {
    background: color-mix(in srgb, var(--surface-2) 60%, transparent);
  }
  .ha-mobile-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-mobile-card {
    padding: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
  }
  @media (min-width: 640px) {
    .ha-mobile-cards {
      display: none;
    }
  }
  @media (max-width: 639px) {
    .ha-table-wrap {
      display: none;
    }
  }

  .ha-drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 65;
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
  }
  .ha-drawer {
    width: 100%;
    max-height: 88dvh;
    overflow-y: auto;
    overscroll-behavior: contain;
    border-radius: 20px 20px 0 0;
    background: var(--ha-ui-glass-elevated);
    border-top: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float);
    padding: 18px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    animation: ha-modal-in 220ms var(--ha-ui-spring) both;
  }
  @media (min-width: 640px) {
    .ha-drawer-backdrop {
      align-items: stretch;
    }
    .ha-drawer {
      width: min(440px, 92vw);
      height: 100%;
      max-height: 100%;
      border-radius: 20px 0 0 20px;
      border-top: none;
      border-left: 1px solid var(--ha-ui-glass-border);
      padding: 20px;
    }
  }

  .ha-pulse {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--pos);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--pos) 22%, transparent);
  }
  .ha-pulse-dot.off {
    background: var(--neg);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--neg) 22%, transparent);
  }
`;
function p6(e, t = "info", n, r, i) {
	return e ? M`
    <div class="ha-toast ${t === "info" ? "" : t}" role="status" aria-live="polite">
      <span>${e}</span>
      <div style="display:flex;align-items:center;gap:6px">
        ${n && r ? M`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>${n}</button>` : N}
        ${i ? M`<button class="ha-icon-btn" style="min-width:var(--faserf-tap-min,44px);min-height:var(--faserf-tap-min,44px)" aria-label="Dismiss" @click=${i}>✕</button>` : N}
      </div>
    </div>
  ` : N;
}
async function m6(e, t, n, r, i) {
	if (!e.callService) return;
	let [a] = t.split(".");
	i.onStateChange({ busyEntityId: t });
	try {
		await e.callService(a, n, {
			entity_id: t,
			...r
		}), i.onNotify?.(`Updated ${t}`);
	} catch (e) {
		i.onNotify?.(e instanceof Error ? e.message : String(e), !0);
	} finally {
		i.onStateChange({ busyEntityId: void 0 });
	}
}
function h6(e, t) {
	e && e.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
async function g6(e, t) {
	try {
		await navigator.clipboard?.writeText(e), t.onNotify?.(`Copied ${e}`);
	} catch {
		t.onNotify?.(e);
	}
}
// node_modules/@faserf/ha-ui/dist/ha-ui/overview-view.js
var _6 = e`
  .ha-ov-kpi-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  .ha-ov-kpi {
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-ov-kpi-val {
    font-size: 1.35rem;
    font-weight: 800;
    line-height: 1.15;
    margin-top: 4px;
    font-variant-numeric: tabular-nums;
  }
  .ha-ov-dev-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    flex-wrap: wrap;
    padding-bottom: 10px;
    margin-bottom: 8px;
    border-bottom: 1px solid var(--faserf-border, var(--border));
  }
  .ha-ov-dev-meta {
    font-size: 0.76rem;
    color: var(--faserf-text-muted, var(--muted));
    margin-top: 2px;
  }
  .ha-ov-ent-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ha-ov-ent-row {
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    padding: 10px 12px;
    transition: border-color 150ms ease;
  }
  .ha-ov-ent-row:hover {
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, var(--faserf-border, var(--border)));
  }
  .ha-ov-ent-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }
  .ha-ov-ent-info {
    min-width: 0;
    flex: 1 1 200px;
  }
  .ha-ov-ent-name {
    font-size: 0.87rem;
    font-weight: 600;
    color: var(--primary-text-color);
    word-break: break-word;
  }
  .ha-ov-ent-id {
    font-size: 0.73rem;
    color: var(--muted);
    font-family: var(--ha-font-family-code, ui-monospace, monospace);
    word-break: break-all;
  }
  .ha-ov-ent-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-ov-attr-box {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed var(--faserf-border, var(--border));
  }
  .ha-ov-attr-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
    gap: 6px 12px;
    font-size: 0.78rem;
  }
  .ha-ov-attr-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 8px;
    border-radius: 8px;
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    min-width: 0;
  }
  .ha-ov-attr-k {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--faserf-text-muted, var(--muted));
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .ha-ov-attr-v {
    font-size: 0.78rem;
    color: var(--faserf-text, var(--primary-text-color));
    word-break: break-word;
    white-space: pre-wrap;
  }
  .ha-ov-inline-btn {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-ov-inline-btn:hover {
    border-color: var(--faserf-accent, var(--accent));
    color: var(--faserf-accent-text, var(--accent));
  }
  .ha-ov-inline-input {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 4px 10px;
    font: inherit;
    font-size: 0.78rem;
    max-width: 150px;
  }
`;
async function eb(e, t) {
	if (!e.callWS) return {
		entities: Object.keys(e.states ?? {}).filter((e) => e.includes(t)).map((e) => ({
			entity_id: e,
			platform: t
		})),
		devices: {},
		loading: !1
	};
	let [n, r] = await Promise.all([e.callWS({ type: "config/entity_registry/list" }), e.callWS({ type: "config/device_registry/list" })]), i = {}, a = /* @__PURE__ */ new Set();
	for (let e of r ?? []) i[e.id] = e, e.identifiers?.some(([e]) => e === t) && a.add(e.id);
	return {
		entities: (n ?? []).filter((e) => !e.disabled_by && (e.platform === t || (e.device_id ? a.has(e.device_id) : !1))),
		devices: i,
		loading: !1,
		error: ""
	};
}
// node_modules/@faserf/ha-ui/dist/ha-ui/busy-progress.js
var tb;
e`
  @keyframes ha-indeterminate {
    0% { transform: translate3d(-100%, 0, 0); }
    100% { transform: translate3d(250%, 0, 0); }
  }
  .ha-action-banner {
    --ha-action-accent: var(--primary-color, var(--faserf-accent, currentColor));
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid color-mix(in srgb, var(--ha-action-accent) 32%, var(--ha-ui-glass-border, transparent));
    background: color-mix(in srgb, var(--ha-action-accent) 9%, var(--ha-ui-glass-bg, var(--card-background-color, transparent)));
    color: var(--primary-text-color, inherit);
    font-size: 0.84rem;
    line-height: 1.35;
  }
  .ha-action-banner.tone-ok { --ha-action-accent: var(--ha-ui-gain, var(--pos, var(--faserf-ok, var(--primary-color)))); }
  .ha-action-banner.tone-warn { --ha-action-accent: var(--warn, var(--faserf-warn, var(--primary-color))); }
  .ha-action-banner.tone-err { --ha-action-accent: var(--ha-ui-loss, var(--neg, var(--faserf-err, var(--primary-color)))); }
  .ha-action-header { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .ha-action-label { font-weight: 600; }
  .ha-action-meta { display: inline-flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  .ha-action-step {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    background: color-mix(in srgb, var(--ha-action-accent) 16%, transparent);
    color: var(--ha-action-accent);
    white-space: nowrap;
  }
  .ha-action-elapsed { font-size: 0.74rem; color: var(--secondary-text-color, var(--muted, inherit)); }
  .ha-action-detail { font-size: 0.78rem; color: var(--secondary-text-color, var(--muted, inherit)); }
  .ha-action-bar {
    position: relative;
    height: 4px;
    width: 100%;
    overflow: hidden;
    border-radius: 999px;
    background: color-mix(in srgb, var(--ha-action-accent) 18%, transparent);
  }
  .ha-action-bar-fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: 40%;
    border-radius: 999px;
    background: var(--ha-action-accent);
    animation: ha-indeterminate 1.35s var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)) infinite;
    will-change: transform;
  }
  .ha-action-banner.tone-ok .ha-action-bar-fill,
  .ha-action-banner.tone-warn .ha-action-bar-fill,
  .ha-action-banner.tone-err .ha-action-bar-fill { width: 100%; animation: none; }
  .ha-btn-busy { display: inline-flex; align-items: center; gap: 6px; }
  .ha-btn-busy .ha-nl-spinner {
    width: 14px;
    height: 14px;
    border-width: 2px;
    border-color: currentColor;
    border-top-color: transparent;
    flex-shrink: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-action-bar-fill { animation: none !important; width: 100%; opacity: 0.65; }
  }
`, tb = class e {
	show(t, n, r = "info") {
		this.clear();
		let i = n ?? (r === "warn" || r === "err" ? e.WARN_MS : e.INFO_MS);
		this.timer = setTimeout(() => {
			this.timer = void 0, t();
		}, i);
	}
	clear() {
		this.timer !== void 0 && (clearTimeout(this.timer), this.timer = void 0);
	}
}, tb.INFO_MS = 3500, tb.WARN_MS = 6e3;
// node_modules/@faserf/pwa-core/dist/offline-queue.js
var nb = [
	"/auth/",
	"/health",
	"logs/client",
	"telemetry"
];
function rb(e, t) {
	typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var ib = class {
	constructor(e = {}) {
		this.isFlushing = !1, this.lastDecision = null, this.lastDecisionTime = 0;
		let t = e.appId || "default";
		this.storageKey = `faserf_offline_queue:${t}`, this.maxItems = e.maxItems ?? 50, this.maxRetentionMs = e.maxRetentionMs ?? 3e5, this.baseBackoffMs = e.baseBackoffMs ?? 5e3, this.maxBackoffMs = e.maxBackoffMs ?? 3e5, this.decisionCooldownMs = e.decisionCooldownMs ?? 12e4, this.excludePatterns = e.excludePatterns ?? nb;
	}
	read() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (!e) return [];
			let t = JSON.parse(e);
			return Array.isArray(t) ? t : [];
		} catch {
			return [];
		}
	}
	write(e) {
		try {
			globalThis.localStorage?.setItem(this.storageKey, JSON.stringify(e));
		} catch {}
	}
	getAll() {
		return this.read();
	}
	count() {
		return this.read().length;
	}
	enqueue(e) {
		let t = e.method.toUpperCase();
		if (t !== "POST" && t !== "PUT" && t !== "PATCH" && t !== "DELETE" || e.silent || e.isRetry || this.excludePatterns.some((t) => typeof t == "string" ? e.url.includes(t) : t.test(e.url))) return null;
		let n = this.read();
		if (n.length >= this.maxItems) return null;
		let r = e.data;
		if (typeof r == "string") try {
			r = JSON.parse(r);
		} catch {}
		let i = {
			id: typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `faserf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
			url: e.url,
			method: t,
			data: r,
			params: e.params,
			headers: e.headers,
			timestamp: Date.now(),
			retries: 0,
			extendedRetention: !1
		};
		return n.push(i), this.write(n), rb("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}), i.id;
	}
	remove(e) {
		let t = this.read().filter((t) => t.id !== e);
		this.write(t), rb("faserf:offline-queue-updated", {
			count: t.length,
			storageKey: this.storageKey
		});
	}
	clear() {
		this.write([]), rb("faserf:offline-queue-updated", {
			count: 0,
			storageKey: this.storageKey
		});
	}
	extendRetention(e) {
		let t = this.read(), n = t.find((t) => t.id === e);
		n && (n.extendedRetention = !0, this.write(t));
	}
	incrementRetry(e, t = Date.now()) {
		let n = this.read(), r = n.find((t) => t.id === e);
		r && (r.retries = (r.retries || 0) + 1, r.lastAttempt = t, this.write(n), rb("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}));
	}
	recordUserDecision(e, t = Date.now()) {
		this.lastDecision = e, this.lastDecisionTime = t;
	}
	getCachedDecision(e = Date.now()) {
		return this.lastDecision && e - this.lastDecisionTime < this.decisionCooldownMs ? this.lastDecision : null;
	}
	checkExpired(e = Date.now()) {
		let t = this.read(), n = [], r = !1, i = t.map((t) => {
			if (t.extendedRetention) return t;
			if (e - t.timestamp >= this.maxRetentionMs && !t.prompted) {
				let i = this.getCachedDecision(e);
				if (i === "keep") return r = !0, {
					...t,
					extendedRetention: !0,
					prompted: !0
				};
				if (i === "discard") return r = !0, null;
				r = !0;
				let a = {
					...t,
					prompted: !0
				};
				return n.push(a), a;
			}
			return t;
		}).filter((e) => e !== null);
		r && (this.write(i), rb("faserf:offline-queue-updated", {
			count: i.length,
			storageKey: this.storageKey
		}));
		for (let e of n) rb("faserf:offline-action-expired", {
			id: e.id,
			url: e.url,
			method: e.method,
			timestamp: e.timestamp
		});
		return n;
	}
	async flush(e, t = Date.now()) {
		let n = {
			total: 0,
			succeeded: 0,
			discarded: 0,
			deferred: 0,
			abortedOffline: !1
		};
		if (this.isFlushing) return n;
		this.isFlushing = !0;
		try {
			let r = this.read();
			if (n.total = r.length, r.length === 0) return n;
			for (let i of r) {
				let r = i.retries || 0, a = i.lastAttempt ?? i.timestamp, o = Math.min(this.baseBackoffMs * 2 ** r, this.maxBackoffMs);
				if (r > 0 && t - a < o) n.deferred += 1;
				else try {
					let t = await e(i), r = typeof t == "object" && t && "status" in t ? t.status : void 0;
					if (typeof r == "number" && r >= 400) throw Object.assign(/* @__PURE__ */ Error(`HTTP ${r}`), { status: r });
					this.remove(i.id), n.succeeded += 1, rb("faserf:data-synchronized", {
						id: i.id,
						url: i.url,
						method: i.method
					});
				} catch (e) {
					this.incrementRetry(i.id, t);
					let r = ab(e);
					if (r === 502 || r === 503 || r === 504 || ob(e)) {
						n.abortedOffline = !0;
						break;
					}
					r !== null && r >= 400 && r < 500 && r !== 401 && r !== 408 && r !== 429 ? (this.remove(i.id), n.discarded += 1) : n.deferred += 1;
				}
			}
			return n;
		} finally {
			this.isFlushing = !1;
		}
	}
};
function ab(e) {
	if (typeof e == "object" && e) {
		if (typeof e.status == "number") return e.status;
		if (typeof e.response?.status == "number") return e.response.status;
	}
	return null;
}
function ob(e) {
	return e instanceof Error ? e.code === "ERR_NETWORK" || e.name === "TypeError" || /network error|failed to fetch|load failed/i.test(e.message) : !1;
}
// node_modules/@faserf/pwa-core/dist/network-supervisor.js
var sb = class {
	constructor(e = {}) {
		this.listeners = /* @__PURE__ */ new Set(), this.status = "online", this.isRetrying = !1, this.lastError = null, this.tickTimer = null, this.started = !1, this.handleOnline = () => {
			this.checkNow();
		}, this.handleOffline = () => {
			this.markOffline("Browser reported offline");
		}, this.initialIntervalSec = e.initialIntervalSec ?? 15, this.maxIntervalSec = e.maxIntervalSec ?? 60, this.stepSec = e.stepSec ?? 15, this.healthUrl = e.healthUrl, this.reloadOnReconnect = e.reloadOnReconnect ?? !1, this.customProbe = e.probe, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, e.onStatusChange && this.listeners.add(e.onStatusChange), e.onReconnect && (this.onReconnectCb = e.onReconnect), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && (this.status = "offline");
	}
	getSnapshot() {
		return {
			status: this.status,
			isRetrying: this.isRetrying,
			secondsToRetry: this.secondsToRetry,
			retryIntervalSec: this.retryIntervalSec,
			lastError: this.lastError
		};
	}
	subscribe(e) {
		return this.listeners.add(e), e(this.getSnapshot()), () => {
			this.listeners.delete(e);
		};
	}
	emit() {
		let e = this.getSnapshot();
		for (let t of this.listeners) t(e);
	}
	start() {
		this.started || (this.started = !0, globalThis.window?.addEventListener("online", this.handleOnline), globalThis.window?.addEventListener("offline", this.handleOffline), this.status === "offline" && this.ensureTimer());
	}
	stop() {
		this.started && (this.started = !1, globalThis.window?.removeEventListener("online", this.handleOnline), globalThis.window?.removeEventListener("offline", this.handleOffline), this.clearTimer());
	}
	markOffline(e = "Server unreachable") {
		this.status = "offline", this.lastError = e, this.emit(), this.ensureTimer();
	}
	markOnline() {
		let e = this.status !== "online";
		this.status = "online", this.lastError = null, this.isRetrying = !1, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, this.clearTimer(), this.emit(), e && (this.onReconnectCb?.(), this.reloadOnReconnect && typeof globalThis.window?.location?.reload == "function" && globalThis.window.location.reload());
	}
	async checkNow() {
		if (this.isRetrying) return this.status === "online";
		this.isRetrying = !0, this.status = "connecting", this.emit();
		try {
			return await this.executeProbe() ? (this.markOnline(), !0) : (this.scheduleNextRetry("Health check returned non-OK"), !1);
		} catch (e) {
			return this.scheduleNextRetry(e instanceof Error ? e.message : "Health probe failed"), !1;
		} finally {
			this.isRetrying = !1, this.emit();
		}
	}
	async executeProbe() {
		return this.customProbe ? this.customProbe() : this.healthUrl ? (await fetch(this.healthUrl, {
			method: "GET",
			cache: "no-store"
		})).ok : globalThis.navigator === void 0 || globalThis.navigator.onLine;
	}
	scheduleNextRetry(e) {
		this.status = "offline", this.lastError = e, this.retryIntervalSec = Math.min(this.retryIntervalSec + this.stepSec, this.maxIntervalSec), this.secondsToRetry = this.retryIntervalSec, this.ensureTimer();
	}
	ensureTimer() {
		this.tickTimer === null && this.started && (this.tickTimer = setInterval(() => {
			this.status === "online" ? this.clearTimer() : this.secondsToRetry <= 1 ? (this.secondsToRetry = this.retryIntervalSec, this.checkNow()) : (--this.secondsToRetry, this.emit());
		}, 1e3));
	}
	clearTimer() {
		this.tickTimer !== null && (clearInterval(this.tickTimer), this.tickTimer = null);
	}
}, cb = class {
	constructor(e = {}) {
		this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver = null, this.battery = null, this.batteryHandler = null, this.started = !1, this.storageKey = e.storageKey ?? "faserf_perf_mode", this.startupGraceMs = e.startupGraceMs ?? 2500, this.cooldownOnMs = e.cooldownOnMs ?? 15e3, this.cooldownOffMs = e.cooldownOffMs ?? 18e4, this.memoryPollMs = e.memoryPollMs ?? 1e4, this.className = e.className ?? "faserf-low-perf", this.onChange = e.onChange, this.preference = e.initialPreference ?? this.loadPreference(), this.lastSwitchAt = Date.now() - this.cooldownOffMs;
	}
	loadPreference() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (e === "intelligent" || e === "always-on" || e === "always-off") return e;
		} catch {}
		return "intelligent";
	}
	getPreference() {
		return this.preference;
	}
	setPreference(e) {
		this.preference = e;
		try {
			globalThis.localStorage?.setItem(this.storageKey, e);
		} catch {}
		this.started && (this.stop(), this.start());
	}
	reportFrameDelta(e) {
		this.preference === "intelligent" && e > 20 && this.applyMode(!0, `frame delta ${Math.round(e)}ms > 20ms threshold`);
	}
	getRecommendedShaderScale() {
		return this.isActive() ? .2 : .35;
	}
	isActive() {
		return !!globalThis.document?.documentElement?.classList.contains(this.className);
	}
	evaluateStaticResources() {
		let e = globalThis.navigator;
		if (e) {
			if (typeof e.hardwareConcurrency == "number" && e.hardwareConcurrency > 0 && e.hardwareConcurrency <= 4) return "limited CPU cores detected";
			if (typeof e.deviceMemory == "number" && e.deviceMemory > 0 && e.deviceMemory < 4) return "limited device memory detected";
			if (e.connection?.saveData === !0) return "OS data saver active";
		}
		return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? "system reduced motion preference active" : this.battery && this.battery.level < .2 && !this.battery.charging ? "low battery detected" : null;
	}
	checkMemoryPressure() {
		let e = globalThis.performance?.memory;
		return !e || !e.jsHeapSizeLimit ? !1 : e.usedJSHeapSize / e.jsHeapSizeLimit > .85;
	}
	applyMode(e, t, n = !1, r = Date.now()) {
		let i = globalThis.document?.documentElement;
		if (!i || e === i.classList.contains(this.className)) return !1;
		if (!n) {
			let t = r - this.lastSwitchAt;
			if (e && t < this.cooldownOnMs || !e && t < this.cooldownOffMs) return !1;
		}
		return this.lastSwitchAt = r, i.classList.toggle(this.className, e), i.classList.toggle("low-perf", e), this.onChange?.(e, t), typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent("faserf:low-perf-changed", { detail: {
			active: e,
			reason: t
		} })), !0;
	}
	start() {
		if (this.started) return;
		if (this.started = !0, this.preference === "always-on") {
			this.applyMode(!0, "always-on preference active", !0);
			return;
		}
		if (this.preference === "always-off") {
			this.applyMode(!1, "always-off preference active", !0);
			return;
		}
		let e = globalThis.navigator;
		typeof e?.getBattery == "function" && e.getBattery().then((e) => {
			this.started && (this.battery = e, this.batteryHandler = () => {
				let e = this.evaluateStaticResources();
				e ? this.applyMode(!0, e) : this.checkMemoryPressure() || this.applyMode(!1, "battery state restored");
			}, e.addEventListener("levelchange", this.batteryHandler), e.addEventListener("chargingchange", this.batteryHandler), this.batteryHandler());
		}).catch(() => {}), this.startupTimer = setTimeout(() => {
			let e = this.evaluateStaticResources();
			e ? this.applyMode(!0, e) : (this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure"), this.initLongTaskObserver());
		}, this.startupGraceMs), this.memoryTimer = setInterval(() => {
			globalThis.document?.visibilityState === "visible" && this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure");
		}, this.memoryPollMs);
	}
	initLongTaskObserver() {
		if (typeof PerformanceObserver < "u") try {
			let e = 0, t = Date.now();
			this.longTaskObserver = new PerformanceObserver((n) => {
				if (globalThis.document?.visibilityState !== "visible") return;
				let r = Date.now();
				r - t > 1e4 && (e = 0);
				for (let i of n.getEntries()) i.duration > 100 && (e += 1, t = r, e >= 4 && (this.applyMode(!0, "sustained main-thread load"), e = 0, this.recoveryTimer && clearTimeout(this.recoveryTimer), this.recoveryTimer = setTimeout(() => {
					!this.evaluateStaticResources() && !this.checkMemoryPressure() && this.applyMode(!1, "system load stabilized");
				}, this.cooldownOffMs)));
			}), this.longTaskObserver.observe({ entryTypes: ["longtask"] });
		} catch {}
	}
	stop() {
		this.started = !1, this.startupTimer && clearTimeout(this.startupTimer), this.recoveryTimer && clearTimeout(this.recoveryTimer), this.memoryTimer && clearInterval(this.memoryTimer), this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver?.disconnect(), this.longTaskObserver = null, this.battery && this.batteryHandler && (this.battery.removeEventListener("levelchange", this.batteryHandler), this.battery.removeEventListener("chargingchange", this.batteryHandler)), this.battery = null, this.batteryHandler = null;
	}
};
Object.freeze({
	ha: {
		l: .6,
		c: .15,
		h: 240
	},
	jellyfin: {
		l: .55,
		c: .2,
		h: 300
	},
	infra: {
		l: .6,
		c: .11,
		h: 190
	},
	app: {
		l: .58,
		c: .17,
		h: 265
	},
	nexscore: {
		l: .62,
		c: .17,
		h: 150
	},
	switchcraft: {
		l: .6,
		c: .18,
		h: 30
	}
}), Object.freeze({ type: "SKIP_WAITING" });
// node_modules/@faserf/pwa-core/dist/subapp-catalog.js
var Q = (e, t, n = "default", r = !1, i = !1, a = !0) => ({
	channelId: `vapp_${e}`,
	groupId: t,
	importance: n,
	supportsLiveUpdates: r,
	supportsBubbles: i,
	supportsBadge: a
}), $ = (e, t, n) => ({
	id: e,
	label: t,
	deepLinkUri: n
}), lb = [
	{
		id: "settings",
		virtualPackage: "de.faserf.virtual.settings",
		title: "Settings",
		shortTitle: "Settings",
		subtitle: "Unified Pixel & Google TV preferences",
		category: "CORE",
		iconKey: "settings",
		accentColorHex: "#334155",
		backgroundColorHex: "#0A0F1A",
		pwaSubdomainSlug: "settings",
		webRoute: "settings",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("settings", "group_vapp_core", "low"),
		shortcuts: [$("settings_display", "Display & Theme", "faserf-app://settings?section=appearance"), $("settings_servers", "Servers & Sync", "faserf-app://settings?section=servers")],
		shareTargetMimeTypes: []
	},
	{
		id: "tv_remote",
		virtualPackage: "de.faserf.virtual.tvremote",
		title: "Remote",
		shortTitle: "Remote",
		subtitle: "D-Pad, apps, files & debloat",
		category: "CORE",
		iconKey: "tv_remote",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "remote",
		webRoute: "smarthome",
		webTab: "remote",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !0,
		notificationChannel: Q("tv_remote", "group_vapp_core", "low", !1, !1, !1),
		shortcuts: [$("remote_dpad", "D-Pad", "faserf-app://tv_remote"), $("remote_apps", "TV Apps", "faserf-app://tv_remote?tab=apps")],
		shareTargetMimeTypes: []
	},
	{
		id: "media",
		virtualPackage: "de.faserf.virtual.media",
		title: "Media",
		shortTitle: "Media",
		subtitle: "Movies, series, YouTube, Live TV & downloads",
		category: "CORE",
		iconKey: "media",
		accentColorHex: "#4F46E5",
		backgroundColorHex: "#0C0A1F",
		pwaSubdomainSlug: "media",
		webRoute: "media",
		webTab: "discover",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("media", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [
			$("media_cinema", "Cinema", "faserf-app://media?tab=cinema"),
			$("media_video", "Videos", "faserf-app://media?tab=video"),
			$("media_live", "Live TV", "faserf-app://media?tab=live_offline")
		],
		shareTargetMimeTypes: ["text/plain", "video/*"]
	},
	{
		id: "music",
		virtualPackage: "de.faserf.virtual.music",
		title: "Music",
		shortTitle: "Music",
		subtitle: "Music libraries, radio, queue & synced lyrics",
		category: "CORE",
		iconKey: "music",
		accentColorHex: "#059669",
		backgroundColorHex: "#051912",
		pwaSubdomainSlug: "music",
		webRoute: "media",
		webTab: "library",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("music", "group_vapp_core", "low", !0, !1, !0),
		shortcuts: [$("music_radio", "Live Radio", "faserf-app://music?tab=radio"), $("music_library", "Library", "faserf-app://music?tab=library")],
		shareTargetMimeTypes: ["text/plain", "audio/*"]
	},
	{
		id: "shorts",
		virtualPackage: "de.faserf.virtual.shorts",
		title: "Shorts",
		shortTitle: "Shorts",
		subtitle: "YouTube Shorts, Reels & TikTok with focus limits",
		category: "CORE",
		iconKey: "shorts",
		accentColorHex: "#E11D48",
		backgroundColorHex: "#1A050B",
		pwaSubdomainSlug: "shorts",
		webRoute: "media",
		webTab: "video",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("shorts", "group_vapp_core", "default"),
		shortcuts: [$("shorts_feed", "Open Feed", "faserf-app://shorts")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "hermes",
		virtualPackage: "de.faserf.virtual.hermes",
		title: "Hermes",
		shortTitle: "Hermes",
		subtitle: "AI agent hub & connected domain apps",
		category: "CORE",
		iconKey: "hermes",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "hermes",
		webRoute: "hermes",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("hermes", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [$("hermes_chat", "New Chat", "faserf-app://chats"), $("hermes_monitor", "Monitor", "faserf-app://monitor")],
		shareTargetMimeTypes: [
			"text/plain",
			"image/*",
			"*/*"
		]
	},
	{
		id: "agents",
		virtualPackage: "de.faserf.virtual.hermes.agy",
		title: "Agents",
		shortTitle: "Agents",
		subtitle: "Antigravity fleet, chat, quota & Android node",
		category: "CORE",
		iconKey: "agents",
		accentColorHex: "#7C3AED",
		backgroundColorHex: "#100B1F",
		pwaSubdomainSlug: "agents",
		webRoute: "antigravity",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("agents", "group_vapp_core", "default"),
		shortcuts: [$("agents_fleet", "Fleet Status", "faserf-app://agents")],
		shareTargetMimeTypes: []
	},
	{
		id: "integrations",
		virtualPackage: "de.faserf.virtual.integrations",
		title: "Plugins",
		shortTitle: "Plugins",
		subtitle: "Connected servers, plugins & extensions",
		category: "CORE",
		iconKey: "integrations",
		accentColorHex: "#0D9488",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "plugins",
		webRoute: "plugins",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("integrations", "group_vapp_core", "low"),
		shortcuts: [$("plugins_sync", "Sync Plugins", "faserf-app://integrations")],
		shareTargetMimeTypes: []
	},
	{
		id: "updates",
		virtualPackage: "de.faserf.virtual.updates",
		title: "Updates",
		shortTitle: "Updates",
		subtitle: "App updates, release notes & channel manager",
		category: "CORE",
		iconKey: "updates",
		accentColorHex: "#16A34A",
		backgroundColorHex: "#06190D",
		pwaSubdomainSlug: "updates",
		webRoute: "settings",
		webTab: "updates",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("updates", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [$("updates_check", "Check Updates", "faserf-app://updates")],
		shareTargetMimeTypes: []
	},
	{
		id: "store",
		virtualPackage: "de.faserf.virtual.store",
		title: "Store",
		shortTitle: "Store",
		subtitle: "F-Droid, GitHub Releases, Play Market & WinGet apps",
		category: "CORE",
		iconKey: "store",
		accentColorHex: "#1D4ED8",
		backgroundColorHex: "#081024",
		pwaSubdomainSlug: "store",
		webRoute: "apps",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("store", "group_vapp_core", "default"),
		shortcuts: [$("store_apps", "Browse Apps", "faserf-app://store")],
		shareTargetMimeTypes: []
	},
	{
		id: "messaging_hub",
		virtualPackage: "de.faserf.virtual.messaginghub",
		title: "Messages",
		shortTitle: "Messages",
		subtitle: "Unified inbox across WhatsApp, Telegram & Signal",
		category: "CORE",
		iconKey: "messaging_hub",
		accentColorHex: "#0284C7",
		backgroundColorHex: "#051520",
		pwaSubdomainSlug: "messages",
		webRoute: "comms",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("messaging_hub", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [$("msg_inbox", "Inbox", "faserf-app://messaging-hub")],
		shareTargetMimeTypes: ["text/plain", "image/*"]
	},
	{
		id: "google_home",
		virtualPackage: "de.faserf.virtual.googlehome",
		title: "Google Home",
		shortTitle: "Home",
		subtitle: "Smart home rooms, devices & Gemini assistant",
		category: "CORE",
		iconKey: "google_home",
		accentColorHex: "#0EA5E9",
		backgroundColorHex: "#061621",
		pwaSubdomainSlug: "home",
		webRoute: "smarthome",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("google_home", "group_vapp_core", "default"),
		shortcuts: [$("gh_rooms", "Rooms", "faserf-app://google-home")],
		shareTargetMimeTypes: []
	},
	{
		id: "virtual_android",
		virtualPackage: "de.faserf.virtual.android",
		title: "Cloud Phone",
		shortTitle: "Cloud Phone",
		subtitle: "Remote cloud Android screen, apps & notifications",
		category: "CORE",
		iconKey: "virtual_android",
		accentColorHex: "#3B82F6",
		backgroundColorHex: "#091326",
		pwaSubdomainSlug: "cloudphone",
		webRoute: "apps",
		webTab: "cloud",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Q("virtual_android", "group_vapp_core", "default"),
		shortcuts: [$("va_screen", "Open Screen", "faserf-app://virtual-android")],
		shareTargetMimeTypes: []
	},
	{
		id: "chats",
		virtualPackage: "de.faserf.virtual.hermes.chats",
		title: "Chats",
		shortTitle: "Chats",
		subtitle: "Main & specialist threads synced with Telegram",
		category: "HERMES_ASSISTANT",
		iconKey: "chats",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "chats",
		webRoute: "hermes",
		webTab: "chats",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("chats", "group_vapp_hermes", "high", !1, !0, !0),
		shortcuts: [$("chats_new", "New Thread", "faserf-app://chats")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "monitor",
		virtualPackage: "de.faserf.virtual.hermes.monitor",
		title: "Monitor",
		shortTitle: "Monitor",
		subtitle: "Live services, stacks, schedules & health",
		category: "HERMES_FLEET",
		iconKey: "monitor",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "monitor",
		webRoute: "hermes",
		webTab: "monitor",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("monitor", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [$("monitor_health", "Health", "faserf-app://monitor")],
		shareTargetMimeTypes: []
	},
	{
		id: "automations",
		virtualPackage: "de.faserf.virtual.hermes.automations",
		title: "Routines",
		shortTitle: "Routines",
		subtitle: "Scenes, routines & cross-device schedules",
		category: "HERMES_FLEET",
		iconKey: "automations",
		accentColorHex: "#D97706",
		backgroundColorHex: "#1C1205",
		pwaSubdomainSlug: "routines",
		webRoute: "routines",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("automations", "group_vapp_hermes", "default"),
		shortcuts: [$("routines_studio", "Routine Studio", "faserf-app://routines")],
		shareTargetMimeTypes: []
	},
	{
		id: "news",
		virtualPackage: "de.faserf.virtual.hermes.news",
		title: "News",
		shortTitle: "News",
		subtitle: "Personalized feed, Reader & daily briefing",
		category: "HERMES_KNOWLEDGE",
		iconKey: "news",
		accentColorHex: "#6366F1",
		backgroundColorHex: "#0E0F24",
		pwaSubdomainSlug: "news",
		webRoute: "hermes",
		webTab: "news",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("news", "group_vapp_hermes", "low"),
		shortcuts: [$("news_brief", "Daily Briefing", "faserf-app://news")],
		shareTargetMimeTypes: []
	},
	{
		id: "coding_fleet",
		virtualPackage: "de.faserf.virtual.hermes.coding",
		title: "Coding",
		shortTitle: "Coding",
		subtitle: "Remote coding sessions, PRs & checks",
		category: "HERMES_FLEET",
		iconKey: "coding_fleet",
		accentColorHex: "#9333EA",
		backgroundColorHex: "#150924",
		pwaSubdomainSlug: "coding",
		webRoute: "antigravity",
		webTab: "coding",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("coding_fleet", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [$("coding_sessions", "Sessions", "faserf-app://coding_fleet")],
		shareTargetMimeTypes: []
	},
	{
		id: "team_agora",
		virtualPackage: "de.faserf.virtual.hermes.agora",
		title: "Agora",
		shortTitle: "Agora",
		subtitle: "Specialists, Council threads & Kanban tasks",
		category: "HERMES_ASSISTANT",
		iconKey: "team_agora",
		accentColorHex: "#4338CA",
		backgroundColorHex: "#0C0A24",
		pwaSubdomainSlug: "agora",
		webRoute: "antigravity",
		webTab: "agora",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("team_agora", "group_vapp_hermes", "default"),
		shortcuts: [$("agora_board", "Council Board", "faserf-app://team_agora")],
		shareTargetMimeTypes: []
	},
	{
		id: "knowledge_memory",
		virtualPackage: "de.faserf.virtual.hermes.memory",
		title: "Memory",
		shortTitle: "Memory",
		subtitle: "Hybrid RAG search, notes & action receipts",
		category: "HERMES_KNOWLEDGE",
		iconKey: "knowledge_memory",
		accentColorHex: "#0F766E",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "memory",
		webRoute: "hermes",
		webTab: "memory",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("knowledge_memory", "group_vapp_hermes", "low"),
		shortcuts: [$("memory_search", "Search Memory", "faserf-app://knowledge_memory")],
		shareTargetMimeTypes: []
	},
	{
		id: "finance",
		virtualPackage: "de.faserf.virtual.hermes.finance",
		title: "Finance",
		shortTitle: "Finance",
		subtitle: "Portfolio X-Ray, cashflow & savings analytics",
		category: "HERMES_LIFESTYLE",
		iconKey: "finance",
		accentColorHex: "#15803D",
		backgroundColorHex: "#061A0D",
		pwaSubdomainSlug: "finance",
		webRoute: "hermes",
		webTab: "finance",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Q("finance", "group_vapp_hermes", "default"),
		shortcuts: [$("finance_overview", "Overview", "faserf-app://finance")],
		shareTargetMimeTypes: []
	},
	{
		id: "omnidesk",
		virtualPackage: "de.faserf.virtual.hermes.omnidesk",
		title: "OmniDesk",
		shortTitle: "OmniDesk",
		subtitle: "8000 Hz keyboard, Desk Glow & Ambilight",
		category: "HERMES_FLEET",
		iconKey: "omnidesk",
		accentColorHex: "#06B6D4",
		backgroundColorHex: "#05191F",
		pwaSubdomainSlug: "omnidesk",
		webRoute: "hermes",
		webTab: "omnidesk",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("omnidesk", "group_vapp_hermes", "low", !1, !1, !1),
		shortcuts: [$("omnidesk_glow", "Desk Glow", "faserf-app://omnidesk")],
		shareTargetMimeTypes: []
	},
	{
		id: "pwa_host",
		virtualPackage: "de.faserf.virtual.hermes.pwa",
		title: "Web Apps",
		shortTitle: "Web Apps",
		subtitle: "Self-hosted web panels & pinned shortcuts",
		category: "HERMES_WEB",
		iconKey: "pwa_host",
		accentColorHex: "#475569",
		backgroundColorHex: "#0B1018",
		pwaSubdomainSlug: "webapps",
		webRoute: "apps",
		webTab: "pwa",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("pwa_host", "group_vapp_hermes", "low"),
		shortcuts: [$("pwa_manager", "Manage Web Apps", "faserf-app://pwa_host")],
		shareTargetMimeTypes: []
	},
	{
		id: "nexscore",
		virtualPackage: "de.faserf.virtual.nexscore",
		title: "NexScore",
		shortTitle: "NexScore",
		subtitle: "Games, couch boards, party decks, discovery & career",
		category: "CORE",
		iconKey: "nexscore",
		accentColorHex: "#7C3AED",
		backgroundColorHex: "#051A0E",
		pwaSubdomainSlug: "nexscore",
		webRoute: "nexscore",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Q("nexscore", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [
			$("nexscore_arcade", "Arcade & Boards", "faserf-app://nexscore?tab=arcade"),
			$("nexscore_couch", "Couch Party", "faserf-app://nexscore?tab=couch"),
			$("nexscore_discover", "Discover", "faserf-app://nexscore?tab=discover"),
			$("nexscore_career", "Career & Quests", "faserf-app://nexscore?tab=career")
		],
		shareTargetMimeTypes: []
	}
], ub = [{
	id: "switchcraft",
	virtualPackage: "de.faserf.virtual.switchcraft",
	title: "SwitchCraft",
	shortTitle: "SwitchCraft",
	subtitle: "Silent installer packaging, WinGet & Intune tools",
	category: "PLUGIN",
	iconKey: "switchcraft",
	accentColorHex: "#D64938",
	backgroundColorHex: "#1A0A08",
	pwaSubdomainSlug: "switchcraft",
	webRoute: "switchcraft",
	webTab: null,
	hasSystemAlias: !0,
	supportsPhone: !0,
	supportsTv: !1,
	supportsOffline: !1,
	notificationChannel: Q("switchcraft", "group_vapp_hermes", "default", !0),
	shortcuts: [
		$("switchcraft_open", "Open SwitchCraft", "faserf-app://switchcraft"),
		$("switchcraft_wizard", "Packaging Wizard", "faserf-app://switchcraft?tab=wizard"),
		$("switchcraft_winget", "WinGet Search", "faserf-app://switchcraft?tab=winget")
	],
	shareTargetMimeTypes: [
		"text/plain",
		"application/octet-stream",
		"application/x-msdownload",
		"application/x-msi"
	]
}, {
	id: "morphe",
	virtualPackage: "de.faserf.virtual.morphe",
	title: "Morphe",
	shortTitle: "Morphe",
	subtitle: "Managed APK patching, updates & fleet sync",
	category: "PLUGIN",
	iconKey: "morphe",
	accentColorHex: "#A855F7",
	backgroundColorHex: "#140A24",
	pwaSubdomainSlug: "morphe",
	webRoute: "plugins",
	webTab: "morphe",
	hasSystemAlias: !1,
	supportsPhone: !0,
	supportsTv: !1,
	supportsOffline: !1,
	notificationChannel: Q("morphe", "group_vapp_hermes", "default"),
	shortcuts: [$("morphe_open", "Patch Manager", "faserf-app://integrations")],
	shareTargetMimeTypes: []
}];
[...lb, ...ub];
// node_modules/@faserf/ha-ui/dist/ha-ui/resilience.js
var db = class {
	constructor(e, t) {
		this.queue = new ib({ appId: `ha-${e}` }), this.perfEngine = new cb({ storageKey: `faserf_ha_perf:${e}` }), this.supervisor = new sb({ onStatusChange: (e) => t?.(this.buildState(e)) });
	}
	buildState(e) {
		return {
			status: e.status,
			queuedCount: this.queue.count(),
			secondsToRetry: e.secondsToRetry,
			isRetrying: e.isRetrying,
			lowPerf: this.perfEngine.isActive()
		};
	}
	getState() {
		return this.buildState(this.supervisor.getSnapshot());
	}
	start(e) {
		this.perfEngine.start(), e && (this.unsubscribe = this.supervisor.subscribe((t) => e(this.buildState(t)))), this.supervisor.start();
	}
	stop() {
		this.unsubscribe?.(), this.unsubscribe = void 0, this.supervisor.stop(), this.perfEngine.stop();
	}
}, fb = e`
  .ha-offline-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 8px 14px;
    margin-bottom: 12px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #fef3c7;
    background: rgba(245, 158, 11, 0.16);
    border: 1px solid rgba(245, 158, 11, 0.35);
  }

  .ha-offline-banner.offline {
    color: #ffe4e6;
    background: rgba(244, 63, 94, 0.16);
    border-color: rgba(244, 63, 94, 0.38);
  }

  .ha-offline-badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.72rem;
    background: rgba(255, 255, 255, 0.12);
    font-family: var(--faserf-font-mono, monospace);
  }
`, 
// node_modules/@faserf/ha-ui/dist/ha-ui/tokens.css.js
pb = e`
  :host {
    color-scheme: light dark;
    --ha-ui-spring: var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1));
    --ha-ui-spring-fast: var(--faserf-duration-fast, 160ms) var(--ha-ui-spring);
    --ha-ui-spring-slow: var(--faserf-duration-slow, 360ms) var(--ha-ui-spring);

    --ha-ui-glass-bg: var(--faserf-glass-bg, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 78%, transparent));
    --ha-ui-glass-elevated: var(--faserf-glass-elevated, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 90%, transparent));
    --ha-ui-glass-border: var(--faserf-glass-border, var(--ha-card-border-color, color-mix(in oklch, var(--primary-text-color, CanvasText) 12%, transparent)));
    --ha-ui-glass-highlight: inset 0 1px 0 var(--faserf-glass-highlight, color-mix(in oklch, var(--primary-text-color, CanvasText) 8%, transparent));
    --ha-ui-glass-blur: var(--faserf-glass-blur, blur(26px) saturate(170%));
    --ha-ui-shadow-soft: var(--faserf-shadow-2, 0 6px 20px oklch(0 0 0 / 0.14));
    --ha-ui-shadow-float: var(--faserf-shadow-3, 0 14px 36px oklch(0 0 0 / 0.24));
    --ha-ui-spatial-perspective: var(--faserf-spatial-perspective, 1200px);
    --ha-ui-spatial-rim-top: var(--faserf-spatial-rim-top, oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-card: var(--faserf-shadow-spatial-card, 0 2px 6px oklch(0 0 0 / 0.2), 0 14px 34px oklch(0 0 0 / 0.34), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-hero: var(--faserf-shadow-spatial-hero, 0 4px 12px oklch(0 0 0 / 0.28), 0 24px 60px oklch(0 0 0 / 0.46), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-focus-ring: 0 0 0 2px var(--faserf-focus-ring, Highlight);
    --ha-list-padding: 8px 0;
    --ha-list-gap: 4px;
    --ha-ui-hairline: var(--faserf-border, color-mix(in oklch, var(--primary-text-color, CanvasText) 10%, transparent));
    --ha-ui-hairline-strong: var(--faserf-border-strong, color-mix(in oklch, var(--primary-text-color, CanvasText) 22%, transparent));
    --ha-ui-sheet-bg: var(--faserf-glass-elevated, var(--ha-card-background, var(--card-background-color, Canvas)));
    --ha-ui-gain: var(--faserf-ok, oklch(0.72 0.16 150));
    --ha-ui-gain-bg: var(--faserf-ok-soft, oklch(0.72 0.16 150 / 0.16));
    --ha-ui-loss: var(--faserf-err, oklch(0.68 0.19 25));
    --ha-ui-loss-bg: var(--faserf-err-soft, oklch(0.68 0.19 25 / 0.16));
  }

  /* Allow HA --primary-color to override accent ONLY when data-faserf-eco is absent */
  :host(:not([data-faserf-eco])) {
    --faserf-accent: var(--primary-color, oklch(0.60 0.15 240));
  }

  .privacy-val,
  .faserf-privacy-val {
    transition: filter var(--faserf-duration-fast, 160ms) ease;
  }

  :host([data-faserf-privacy="hidden"]) .privacy-val,
  :host([data-faserf-privacy="hidden"]) .faserf-privacy-val {
    filter: blur(8px);
    user-select: none;
    pointer-events: none;
  }

  .faserf-num,
  .num {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum" 1, "lnum" 1;
  }

  :host([data-faserf-theme="light"]),
  :host([data-faserf-theme="minimal"]) {
    color-scheme: light;
    --primary-background-color: var(--faserf-bg, oklch(0.985 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0.985 0 0));
    --card-background-color: var(--faserf-surface, oklch(1 0 0));
    --ha-card-background: var(--faserf-surface, oklch(1 0 0));
    --primary-text-color: var(--faserf-text, oklch(0.141 0.005 286));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.442 0.015 286));
    --divider-color: var(--faserf-border, oklch(0.141 0.005 286 / 0.08));
  }

  :host([data-faserf-theme="dark"]),
  :host([data-faserf-theme="glass"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0.141 0.005 286));
    --ha-panel-background: var(--faserf-bg, oklch(0.141 0.005 286));
    --card-background-color: var(--faserf-surface, oklch(0.178 0.006 286));
    --ha-card-background: var(--faserf-surface, oklch(0.178 0.006 286));
    --primary-text-color: var(--faserf-text, oklch(0.985 0 0));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.712 0.012 286));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.08));
  }

  :host([data-faserf-theme="dark"][data-faserf-oled]),
  :host([data-faserf-theme="oled"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0 0 0));
    --card-background-color: var(--faserf-surface, oklch(0.115 0.008 265));
    --ha-card-background: var(--faserf-surface, oklch(0.115 0.008 265));
    --primary-text-color: var(--faserf-text, oklch(0.975 0.005 250));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.73 0.020 255));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.13));
  }

  .gpu-layer {
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
    contain: layout style;
  }

  .ha-ui-spring {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      transform var(--ha-ui-spring-slow),
      opacity var(--faserf-duration-base, 240ms) var(--ha-ui-spring),
      border-color var(--faserf-duration-fast, 160ms) ease,
      background-color var(--faserf-duration-fast, 160ms) ease,
      box-shadow var(--faserf-duration-fast, 160ms) ease;
  }

  :where(a, button, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }

  @keyframes ha-tab-enter {
    from { opacity: 0; transform: translate3d(0, 8px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  .ha-tab-enter {
    animation: ha-tab-enter var(--faserf-duration-base, 240ms) var(--ha-ui-spring) both;
  }

  @keyframes ha-modal-in {
    from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.985); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  @keyframes ha-nl-spin {
    0% { transform: rotate(0deg); }
    50% { transform: rotate(270deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes ha-nl-pulse {
    0%, 100% { opacity: 0.35; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.08); }
  }

  .ha-nl-spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: var(--faserf-radius-full, 9999px);
    border: 2.5px solid var(--faserf-accent, currentColor);
    border-top-color: transparent;
    animation: ha-nl-spin 1.4s cubic-bezier(0.8, 0, 0.2, 1) infinite;
    will-change: transform;
  }

  .ha-nl-dots {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .ha-nl-dot {
    width: 7px;
    height: 7px;
    border-radius: var(--faserf-radius-full, 9999px);
    background: var(--faserf-accent, currentColor);
    animation: ha-nl-pulse 1.8s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
  }

  :host(.faserf-low-perf) *,
  :host(.low-perf) * {
    animation: none !important;
    transition: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-ui-spring,
    .ha-tab-enter,
    .ha-skeleton,
    .ha-ui-skeleton,
    .ha-ui-skeleton::after,
    .ha-nl-spinner,
    .ha-nl-dot {
      animation: none !important;
      transition: none !important;
    }
  }
`;
e`
  .ha-bento-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }

  @media (min-width: 720px) {
    .ha-bento-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }
  }

  .ha-bento-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 14px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), 0 4px 16px rgba(0, 0, 0, 0.06);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    min-width: 0;
    transition: transform var(--ha-ui-spring-fast), border-color 160ms ease;
  }

  .ha-bento-card.clickable {
    cursor: pointer;
    text-align: left;
    font: inherit;
    color: inherit;
    width: 100%;
  }

  .ha-bento-card.clickable:hover {
    border-color: color-mix(in srgb, var(--accent) 42%, var(--ha-ui-glass-border));
    transform: translate3d(0, -1px, 0);
  }

  .ha-bento-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .ha-bento-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-bento-val {
    font-size: clamp(1.12rem, 2.2vw, 1.38rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
    line-height: 1.15;
  }

  .ha-bento-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
    padding-top: 2px;
  }

  .ha-bento-sub {
    font-size: 0.75rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-sparkline {
    width: 64px;
    height: 22px;
    flex-shrink: 0;
    overflow: visible;
  }

  .ha-sts-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }

  .ha-sts-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }

  .ha-sts-val {
    font-size: 1.65rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  .ha-sts-track {
    position: relative;
    height: 10px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }

  .ha-sts-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--ha-ui-gain, var(--pos));
    transition: width 360ms var(--ha-ui-spring);
  }

  .ha-sts-fill.warn {
    background: var(--warn);
  }

  .ha-sts-fill.neg {
    background: var(--ha-ui-loss, var(--neg));
  }

  .ha-sts-meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
    color: var(--muted);
    flex-wrap: wrap;
  }

  .ha-group-header {
    position: sticky;
    top: 56px;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 10px;
    margin: 8px 0 2px;
    border-radius: 10px;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--muted);
    background: color-mix(in srgb, var(--surface) 88%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--ha-ui-hairline, transparent);
  }

  .ha-fab {
    position: fixed;
    right: 18px;
    bottom: calc(84px + env(safe-area-inset-bottom, 0px));
    z-index: 36;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 52px;
    min-width: 52px;
    padding: 0 18px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-fg, oklch(0.99 0 0));
    font: inherit;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: var(--faserf-fab-shadow, 0 10px 28px color-mix(in oklch, var(--accent) 38%, transparent));
    touch-action: manipulation;
    transition: transform 140ms var(--ha-ui-spring), filter 140ms ease;
  }

  .ha-fab:hover {
    filter: brightness(1.06);
    transform: translate3d(0, -2px, 0);
  }

  .ha-fab:active {
    transform: scale(0.95);
  }

  @media (min-width: 960px) {
    .ha-fab {
      right: 28px;
      bottom: 28px;
    }
  }

  .ha-sync-bar {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--ha-ui-hairline, var(--border));
    background: var(--surface-2);
    font-size: 0.75rem;
    color: var(--muted);
  }

  .ha-sync-bar button {
    border: none;
    background: transparent;
    color: var(--accent);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    padding: 0 2px;
  }

  .ha-seg-group {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: 11px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .ha-seg-group::-webkit-scrollbar {
    display: none;
  }

  .ha-seg-btn {
    border: none;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
    white-space: nowrap;
    transition: background 150ms ease, color 150ms ease;
  }

  .ha-seg-btn:hover:not(:disabled) {
    color: var(--primary-text-color);
  }

  .ha-seg-btn.active {
    background: var(--surface);
    color: var(--primary-text-color);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
  }

  .ha-seg-btn:disabled {
    opacity: 0.38;
    cursor: not-allowed;
  }

  ${e`
  .ha-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--muted);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    max-width: 100%;
    transition: border-color 140ms ease, background 140ms ease;
  }

  .ha-status-pill:hover {
    border-color: var(--accent);
  }

  .ha-status-pill .ha-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--muted);
  }

  .ha-status-pill.ok {
    color: var(--pos);
    border-color: color-mix(in srgb, var(--pos) 30%, transparent);
    background: color-mix(in srgb, var(--pos) 10%, transparent);
  }
  .ha-status-pill.ok .ha-status-dot { background: var(--pos); }

  .ha-status-pill.warn {
    color: var(--warn);
    border-color: color-mix(in srgb, var(--warn) 35%, transparent);
    background: color-mix(in srgb, var(--warn) 10%, transparent);
  }
  .ha-status-pill.warn .ha-status-dot { background: var(--warn); }

  .ha-status-pill.err {
    color: var(--neg);
    border-color: color-mix(in srgb, var(--neg) 35%, transparent);
    background: color-mix(in srgb, var(--neg) 10%, transparent);
  }
  .ha-status-pill.err .ha-status-dot { background: var(--neg); }

  .ha-status-pill.info {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 32%, transparent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  .ha-status-pill.info .ha-status-dot { background: var(--accent); }

  .ha-greeting-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding: 2px 2px 0;
  }

  .ha-greeting-title {
    margin: 0;
    font-size: 1.32rem;
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  .ha-greeting-sub {
    margin: 3px 0 0;
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-briefing-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  @media (min-width: 640px) {
    .ha-briefing-strip {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
  }

  .ha-briefing-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 12px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    font-size: 0.82rem;
    line-height: 1.38;
    text-align: left;
    color: inherit;
    font-family: inherit;
    width: 100%;
  }

  .ha-briefing-item.clickable {
    cursor: pointer;
    transition: border-color 140ms ease, transform 120ms ease;
  }

  .ha-briefing-item.clickable:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }

  .ha-briefing-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
    background: var(--accent);
  }
  .ha-briefing-dot.pos { background: var(--pos); }
  .ha-briefing-dot.warn { background: var(--warn); }
  .ha-briefing-dot.neg { background: var(--neg); }

  .ha-brand-badge {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    border: 1px solid rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .ha-disclosure {
    margin-top: 10px;
    border-top: 1px solid var(--border);
    padding-top: 8px;
  }

  .ha-disclosure > summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
    user-select: none;
  }

  .ha-disclosure > summary::-webkit-details-marker {
    display: none;
  }

  .ha-disclosure > summary::after {
    content: "▾";
    font-size: 0.82rem;
    transition: transform 160ms ease;
  }

  .ha-disclosure[open] > summary::after {
    transform: rotate(180deg);
  }
`}
`, e`
  dialog.ha-sheet-dialog {
    position: fixed;
    inset: auto 0 0 0;
    margin: 0 auto;
    width: 100%;
    max-width: 600px;
    max-height: min(88dvh, 820px);
    display: flex;
    flex-direction: column;
    border-radius: 22px 22px 0 0;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    border-bottom: none;
    box-shadow: var(--faserf-sheet-shadow, var(--faserf-shadow-4));
    padding: 8px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition:
      opacity 220ms var(--ha-ui-spring),
      transform 260ms var(--ha-ui-spring),
      overlay 220ms allow-discrete,
      display 220ms allow-discrete;
  }

  dialog.ha-sheet-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 200ms ease,
      overlay 200ms allow-discrete,
      display 200ms allow-discrete;
  }

  @starting-style {
    dialog.ha-sheet-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 28px, 0);
    }
    dialog.ha-sheet-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (min-width: 720px) {
    dialog.ha-sheet-dialog {
      inset: 0;
      margin: auto;
      width: min(620px, calc(100vw - 40px));
      max-height: min(86dvh, 780px);
      border-radius: 20px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      padding: 18px 22px 22px;
    }

    @starting-style {
      dialog.ha-sheet-dialog[open] {
        opacity: 0;
        transform: translate3d(0, 12px, 0) scale(0.97);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-sheet-dialog,
    dialog.ha-sheet-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-sheet-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-sheet-handle {
    width: 40px;
    height: 4px;
    border-radius: 999px;
    background: var(--ha-ui-hairline-strong, var(--border));
    margin: 2px auto 12px;
    flex-shrink: 0;
  }

  @media (min-width: 720px) {
    .ha-sheet-handle {
      display: none;
    }
  }

  .ha-sheet-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    flex-shrink: 0;
  }

  .ha-sheet-title {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .ha-sheet-subtitle {
    margin: 2px 0 0;
    font-size: 0.8rem;
    color: var(--muted);
  }

  .ha-sheet-body {
    flex: 1 1 auto;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding-inline-end: 2px;
  }

  .ha-sheet-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 14px;
    margin-top: 12px;
    border-top: 1px solid var(--ha-ui-hairline, var(--border));
    flex-shrink: 0;
  }
`, e`
  dialog.ha-cmd-dialog {
    position: fixed;
    inset: min(12dvh, 92px) 16px auto 16px;
    margin: 0 auto;
    padding: 0;
    width: min(580px, calc(100vw - 32px));
    max-height: min(72dvh, 520px);
    display: flex;
    flex-direction: column;
    border-radius: 18px;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-4));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    transition:
      opacity 180ms var(--ha-ui-spring),
      transform 220ms var(--ha-ui-spring),
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  dialog.ha-cmd-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 180ms ease,
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  @starting-style {
    dialog.ha-cmd-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 10px, 0) scale(0.97);
    }
    dialog.ha-cmd-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-cmd-dialog,
    dialog.ha-cmd-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-cmd-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-cmd-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--ha-ui-hairline, var(--border));
  }

  .ha-cmd-input {
    flex: 1;
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.96rem;
    padding: 4px 0;
  }

  .ha-cmd-input:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
    border-radius: 6px;
  }

  .ha-cmd-kbd {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    color: var(--muted);
  }

  .ha-cmd-list {
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-cmd-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    text-align: start;
    border: none;
    border-radius: 10px;
    padding: 10px 12px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }

  .ha-cmd-item:hover,
  .ha-cmd-item.active,
  .ha-cmd-item[aria-selected="true"] {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface-2));
  }

  .ha-cmd-item:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: -2px;
  }

  .ha-cmd-item-title {
    font-size: 0.88rem;
    font-weight: 600;
  }

  .ha-cmd-item-sub {
    font-size: 0.76rem;
    color: var(--muted);
  }

  .ha-cmd-empty {
    padding: 22px 16px;
    text-align: center;
    font-size: 0.84rem;
    color: var(--muted);
  }
`;
function mb(e, t, n) {
	if (t.type === "form" || t.type === "menu") {
		let n = [...e.stepHistory ?? [], t.step_id || t.type], r = t.type === "form" ? t6(t) : e.initialValues;
		return {
			...e,
			saving: !1,
			flow: t,
			stepHistory: n,
			values: t.type === "form" ? { ...r } : e.values,
			initialValues: r,
			dirty: !1
		};
	}
	return {
		...e,
		saving: !1,
		flow: t,
		dirty: !1,
		savedMsg: n ? "Einstellungen gespeichert." : "Settings saved."
	};
}
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-base-views.js
async function hb(e, t, n) {
	try {
		return {
			...n,
			...await eb(e, t)
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function gb(e, t, n, r) {
	try {
		return {
			...n,
			...await c6(e, t, r, {
				entries: n.entries,
				liveTranslations: n.liveTranslations
			})
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function _b(e, t, n, r) {
	let i = t.flow?.flow_id;
	if (!i) return t;
	try {
		return mb(t, await l6(e, i, r ?? t.values, r ? void 0 : t.flow?.data_schema), n);
	} catch (e) {
		return {
			...t,
			saving: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function e8(e, t, n) {
	try {
		return {
			...t,
			issues: await ts(e, !1, n),
			issuesLoading: !1
		};
	} catch (e) {
		return {
			...t,
			issuesLoading: !1,
			issuesError: e instanceof Error ? e.message : String(e)
		};
	}
}
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-base.js
var t8, n8 = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, r8 = class extends I {
	constructor() {
		super(...arguments), this.narrow = !1, this.standalone = !1, this._tab = "overview", this._sysTab = "config", this._toast = "", this._overview = {
			entities: [],
			devices: {},
			query: "",
			platformFilter: "all",
			expandedEntityIds: {}
		}, this._about = {
			subTab: "overview",
			readmeSectionId: "overview"
		}, this._cfg = { values: {} }, this._resilienceState = {
			status: "online",
			queuedCount: 0,
			secondsToRetry: 15,
			isRetrying: !1,
			lowPerf: !1
		}, this._onLocationChanged = () => {
			this._applyRouteFromLocation(!1);
		};
	}
	renderHomeSection() {
		return N;
	}
	renderCustomSection() {
		return N;
	}
	getDomainTabs() {
		return [];
	}
	get topBarActions() {
		return N;
	}
	get isGerman() {
		var e = this.hass;
		return (e?.locale?.language ?? e?.language ?? "").toLowerCase().startsWith("de");
	}
	getOverviewSlots() {}
	get panelIcon() {
		return pe`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`;
	}
	_applyRouteFromLocation(e = !1) {
		let t = function(e, t, n, r, i, a) {
			let o = t?.path || (typeof window < "u" ? window.location.pathname : ""), s = typeof window < "u" ? window.location.search : "", c = typeof window < "u" ? window.location.hash : "", l = ro(e.panelConfig, s, o, c), u = !!l.entryId || /[?&](tab|view|config_entry|step)=/i.test(s) || /(config_entry=|tab=|settings|about)/i.test(c) || /\/(settings|config|about)\/?$/i.test(o);
			if (!a && !u) return {
				shouldApply: !1,
				tab: "",
				sysTab: "config",
				shouldLoadConfig: !1
			};
			let d = /[?&]tab=([a-z0-9_-]+)/i.exec(s)?.[1]?.toLowerCase(), f = n.map((e) => e.id.toLowerCase()), p = d && f.includes(d) ? d : l.tab, m = l.aboutSubTab || l.readmeSectionId ? {
				...l.aboutSubTab ? { subTab: l.aboutSubTab } : {},
				...l.readmeSectionId ? { readmeSectionId: l.readmeSectionId } : {}
			} : void 0, h = !(a || !r || p !== "system" || l.sysTab !== "config" || i.loading || i.entries && (!l.entryId || i.selectedEntryId === l.entryId));
			return {
				shouldApply: !0,
				tab: p,
				sysTab: l.sysTab,
				preferredEntryId: l.entryId,
				aboutPatch: m,
				shouldLoadConfig: h
			};
		}(this.repoMeta, this.route, this.getDomainTabs(), !!this.hass, this._cfg, e);
		t.shouldApply && (this._tab = t.tab, this._sysTab = t.sysTab, this._preferredEntryId = t.preferredEntryId, t.aboutPatch && (this._about = {
			...this._about,
			...t.aboutPatch
		}), t.shouldLoadConfig && this._loadConfig(t.preferredEntryId));
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.repoMeta;
		to(this), this._about = {
			...this._about,
			readmeSectionId: e.readmeSections[0]?.id ?? "overview"
		}, this._applyRouteFromLocation(!0), typeof window < "u" && (window.addEventListener("location-changed", this._onLocationChanged), window.addEventListener("popstate", this._onLocationChanged));
		let t = (e) => {
			this._resilienceState = e, this.classList.toggle("faserf-low-perf", e.lowPerf);
		};
		this._resilience = new db(e.domain ?? "panel", t), this._resilience.start(t);
	}
	disconnectedCallback() {
		typeof window < "u" && (window.removeEventListener("location-changed", this._onLocationChanged), window.removeEventListener("popstate", this._onLocationChanged)), this._resilience?.stop(), this._resilience = void 0, this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("route") && e.get("route") !== void 0 && this._applyRouteFromLocation(!1), e.has("hass") && this.hass && (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading && this._loadConfig(this._preferredEntryId), this._overview.entities.length || this._overview.loading || this._overview.error || this._loadOverview());
	}
	showToast(e, t = 2600) {
		this._toast = e, this._toastTimer !== void 0 && window.clearTimeout(this._toastTimer), this._toastTimer = window.setTimeout(() => {
			this._toast = "", this._toastTimer = void 0;
		}, t);
	}
	async copyText(e) {
		try {
			await navigator.clipboard.writeText(e), this.showToast(this.isGerman ? "In Zwischenablage kopiert." : "Copied to clipboard.");
		} catch {
			this.showToast(this.isGerman ? "Kopieren fehlgeschlagen." : "Copy failed.");
		}
	}
	_goBackConfigStep() {
		(this._cfg.stepHistory?.length ?? 0) <= 1 || this._loadConfig(this._cfg.selectedEntryId ?? this._preferredEntryId);
	}
	async _loadOverview() {
		this.hass && (this._overview = {
			...this._overview,
			loading: !0,
			error: ""
		}, this._overview = await hb(this.hass, this.repoMeta.domain, this._overview));
	}
	_syncUrl() {
		{
			let e = function(e, t, n, r, i) {
				return {
					tab: e,
					sysTab: t,
					entryId: e === "system" && t === "config" ? n ?? r : void 0,
					aboutSubTab: i.subTab,
					readmeSectionId: i.readmeSectionId
				};
			}(this._tab, this._sysTab, this._cfg.selectedEntryId, this._preferredEntryId, this._about);
			if (typeof window < "u" && window.history?.replaceState) try {
				let t = new URL(window.location.href), n = t.searchParams;
				n.delete("config_entry"), n.delete("step"), n.delete("sub"), n.delete("section"), e.tab === "system" ? e.sysTab === "about" ? (n.set("tab", "about"), e.aboutSubTab && e.aboutSubTab !== "overview" && (n.set("sub", e.aboutSubTab), e.aboutSubTab === "readme" && e.readmeSectionId && n.set("section", e.readmeSectionId))) : (n.set("tab", "settings"), e.entryId && n.set("config_entry", e.entryId), e.stepId && n.set("step", e.stepId)) : e.tab && e.tab !== "overview" ? n.set("tab", e.tab) : n.delete("tab");
				let r = n.toString(), i = `${t.pathname}${r ? `?${r}` : ""}${t.hash}`;
				i !== `${window.location.pathname}${window.location.search}${window.location.hash}` && window.history.replaceState(window.history.state, "", i);
			} catch {}
		}
	}
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, t && (this._preferredEntryId = t), this._syncUrl(), e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
	}
	async _loadConfig(e) {
		this.hass && (this._cfg = {
			...this._cfg,
			loading: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await gb(this.hass, this.repoMeta.domain, this._cfg, e), this._tab === "system" && this._sysTab === "config" && this._syncUrl());
	}
	async _saveConfig(e) {
		this.hass && this._cfg.flow?.flow_id && (this._cfg = {
			...this._cfg,
			saving: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await _b(this.hass, this._cfg, this.isGerman, e));
	}
	async _reloadEntry(e) {
		if (this.hass) {
			this._cfg = {
				...this._cfg,
				reloadingEntry: !0,
				error: ""
			};
			try {
				await u6(this.hass, e), this.showToast("Integration entry reloaded."), await this._loadConfig(e), await this._loadOverview();
			} catch (e) {
				this._cfg = {
					...this._cfg,
					error: e instanceof Error ? e.message : String(e)
				};
			} finally {
				this._cfg = {
					...this._cfg,
					reloadingEntry: !1
				};
			}
		}
	}
	async _loadIssues() {
		this._about = {
			...this._about,
			issuesLoading: !0,
			issuesError: ""
		}, this._about = await e8(this.repoMeta.githubRepo, this._about, this.hass);
	}
	getOverviewCallbacks() {
		return {
			onStateChange: (e) => {
				this._overview = {
					...this._overview,
					...e
				};
			},
			onReload: () => void this._loadOverview(),
			onNotify: (e) => this.showToast(e),
			onOpenSettings: () => this._openSystem("config")
		};
	}
	render() {
		let e = this.repoMeta, { tabs: t, overviewEnabled: n, customEnabled: r, defaultTab: i, activeDomainTab: a, activePrimary: o } = function(e, t, n, r, i) {
			let a = e.panelConfig, o = a?.overviewMode !== "disabled", s = t.length === 0 && a?.customSubpage?.enabled !== !1, c = [], l = {
				id: "overview",
				label: i ? "Übersicht" : "Overview",
				badge: r || void 0,
				icon: pe`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
			}, u = {
				id: "custom",
				label: a?.customSubpage?.label || "Details",
				icon: pe`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.2 2.1 6.8L12 16l-6.6 4 2.1-6.8L2 9h7z"/></svg>`
			};
			o && c.push(l);
			for (let e of t) c.push({
				id: e.id,
				label: e.label,
				icon: e.icon,
				badge: e.badge
			});
			return s && c.push(u), {
				tabs: c,
				overviewEnabled: o,
				customEnabled: s,
				defaultTab: o ? "overview" : t[0]?.id ?? "custom",
				activeDomainTab: t.find((e) => e.id === n),
				activePrimary: n === "system" ? "" : n
			};
		}(e, this.getDomainTabs(), this._tab, this._overview.entities.length, this.isGerman), s = this.topBarActions;
		return M`
      ${function(e) {
			e.host.hasAttribute("data-faserf-theme") || to(e.host);
			let t = e.standalone ? !1 : e.showSidebarToggle ?? !0, n = e.standalone ? !1 : e.showBack ?? !0;
			return M`
    <header class="ha-topbar">
      <div class="ha-topbar-left">
        ${t ? M`
              <button
                class="ha-icon-btn"
                title="Toggle Home Assistant sidebar"
                aria-label="Toggle Home Assistant sidebar"
                @click=${() => (
			// node_modules/@faserf/ha-ui/dist/ha-ui/panel-shell/nav.js
			function(e) {
				e.dispatchEvent(new CustomEvent("hass-toggle-menu", {
					bubbles: !0,
					composed: !0
				}));
				try {
					((window.parent?.document)?.querySelector("home-assistant"))?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
						bubbles: !0,
						composed: !0
					}));
				} catch {}
			})(e.host)}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                </svg>
              </button>
            ` : N}
        ${n ? M`
              <button
                class="ha-icon-btn"
                title="Back to Home Assistant"
                aria-label="Back to Home Assistant"
                @click=${() => e.onBack ? e.onBack() : function() {
				try {
					if (window.parent && window.parent !== window) {
						if (window.parent.history.length > 1) {
							window.parent.history.back();
							return;
						}
						window.parent.location.assign("/");
						return;
					}
				} catch {}
				window.history.length > 1 ? window.history.back() : window.location.assign("/");
			}()}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                </svg>
              </button>
            ` : N}
        <div class="ha-topbar-title-wrap">
          <div class="ha-topbar-icon" aria-hidden="true">${e.icon}</div>
          <h1 class="ha-topbar-title">${e.title}</h1>
        </div>
      </div>
      <div class="ha-topbar-right">${e.actions ?? N}</div>
    </header>
  `;
		}({
			host: this,
			title: e.name || e.panelConfig?.title || e.domain,
			icon: this.panelIcon,
			standalone: this.standalone,
			actions: s === N ? void 0 : s,
			showBack: !this.standalone && this._tab !== i,
			onBack: () => {
				this._tab = i, this._syncUrl();
			}
		})}
      <div class="ha-content">
        ${this._tab === "overview" && n ? M`${this.renderHomeSection()}${function(e, t, n, r, i) {
			if (n.loading && !n.entities.length) return M`<div class="ha-tab-enter">${i?.headerSlot ?? N}${mo(3, 92)}</div>`;
			if (n.error) return go({
				title: "Could not load integration entities",
				subtitle: n.error,
				actionLabel: "Retry",
				onAction: r.onReload
			});
			let a = e?.states ?? {}, o = n.query.trim().toLowerCase(), s = /* @__PURE__ */ new Set(), c = 0;
			for (let e of n.entities) {
				let t = e.entity_id.split(".")[0] || "entity";
				s.add(t);
				let n = a[e.entity_id]?.state ?? "unknown";
				(n === "unavailable" || n === "unknown") && c++;
			}
			let l = n.entities.filter((e) => {
				let t = e.entity_id.split(".")[0] || "entity";
				if (n.platformFilter !== "all" && t !== n.platformFilter) return !1;
				let r = a[e.entity_id], i = r?.state ?? "unknown";
				if (n.onlyIssues && i !== "unavailable" && i !== "unknown") return !1;
				if (!o) return !0;
				let s = String(r?.attributes?.friendly_name || e.name || e.original_name || "").toLowerCase();
				return e.entity_id.toLowerCase().includes(o) || s.includes(o) || i.toLowerCase().includes(o);
			}), u = /* @__PURE__ */ new Map();
			for (let e of l) {
				let t = e.device_id || "__integration__", n = u.get(t) ?? [];
				n.push(e), u.set(t, n);
			}
			let d = [{
				id: "all",
				label: "All",
				count: n.entities.length
			}, ...Array.from(s).sort().map((e) => ({
				id: e,
				label: e.replace(/_/g, " "),
				count: n.entities.filter((t) => t.entity_id.startsWith(`${e}.`)).length
			}))], f = new Set(n.entities.map((e) => e.device_id).filter(Boolean)).size;
			return M`
    <div class="ha-tab-enter">
      ${i?.headerSlot ?? po({
				eyebrow: t.domain,
				value: t.name,
				subtitle: `v${t.version} • ${n.entities.length} entities across ${f || 1} device(s)`,
				badge: fo(c === 0 ? "Healthy" : `${c} Attention`, c === 0 ? "pos" : "warn"),
				actions: M`
          <button class="ha-ui-btn" @click=${r.onReload}>Refresh</button>
          ${r.onOpenSettings ? M`<button class="ha-ui-btn primary" @click=${r.onOpenSettings}>Settings</button>` : N}
        `
			})}

      ${function(e, t, n, r) {
				return M`
    <div class="ha-ov-kpi-row">
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Entities</div>
        <div class="ha-ov-kpi-val">${e.entities.length}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Devices</div>
        <div class="ha-ov-kpi-val">${t || 1}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Active</div>
        <div class="ha-ov-kpi-val" style="color:var(--pos)">${Math.max(0, e.entities.length - n)}</div>
      </div>
      <div class="ha-ov-kpi" style="cursor:pointer" @click=${() => r.onStateChange({ onlyIssues: !e.onlyIssues })}>
        <div class="ha-hero-eyebrow">${e.onlyIssues ? "Filter: Issues" : "Issues"}</div>
        <div class="ha-ov-kpi-val" style="color:${n ? "var(--warn)" : "var(--muted)"}">${n}</div>
      </div>
    </div>
  `;
			}(n, f, c, r)}

      ${i?.connectorsSlot ?? N}

      ${i?.beforeDevicesSlot ?? N}

      ${(
			// node_modules/@faserf/ha-ui/dist/ha-ui/controls.js
			function(e) {
				return M`
    <div class="ha-filter-bar">
      <div class="ha-filter-top">
        <div class="ha-search-wrap">
          <svg class="ha-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            class="ha-search-input"
            type="search"
            data-ha-search
            placeholder=${e.placeholder ?? "Search..."}
            .value=${e.query}
            @input=${(t) => e.onQueryChange(t.target.value)}
          />
        </div>
        ${e.countLabel ? fo(e.countLabel, "neutral") : N}
        ${e.rightSlot ?? N}
      </div>
      ${e.chips?.length && e.onChipChange ? M`
            <div class="ha-chip-row" role="tablist">
              ${e.chips.map((t) => M`
                  <button
                    type="button"
                    class="ha-chip ${e.activeChip === t.id ? "active" : ""}"
                    @click=${() => e.onChipChange?.(t.id)}
                  >
                    ${t.label}${t.count === void 0 ? "" : ` (${t.count})`}
                  </button>
                `)}
            </div>
          ` : N}
    </div>
  `;
			})({
				query: n.query,
				placeholder: "Search entities, states, or IDs...",
				onQueryChange: (e) => r.onStateChange({ query: e }),
				chips: d,
				activeChip: n.platformFilter,
				onChipChange: (e) => r.onStateChange({ platformFilter: e })
			})}

      ${l.length ? Array.from(u.entries()).map(([i, o]) => function(e, t, n, r, i, a, o) {
				let s = i === "__integration__" ? void 0 : n.devices[i];
				return M`
    <div class="ha-glass-card">
      <div class="ha-ov-dev-head">
        <div>
          <strong style="font-size:0.96rem">${s ? s.name_by_user || s.name || s.model || "Device" : `${t.name} Entities`}</strong>
          <div class="ha-ov-dev-meta">${(s ? [
					s.manufacturer,
					s.model,
					s.sw_version ? `FW ${s.sw_version}` : ""
				].filter(Boolean) : [`${a.length} ungrouped entity(s)`]).join(" • ") || "Integration Device"}</div>
        </div>
        ${fo(`${a.length} entities`, "neutral")}
      </div>
      <div class="ha-ov-ent-list">
        ${a.map((t) => function(e, t, n, r, i) {
					let a = t[n.entity_id], o = n.entity_id.split(".")[0] || "entity", s = String(a?.attributes?.friendly_name || n.name || n.original_name || n.entity_id), c = a ? String(a.state) : "unknown", l = a?.attributes?.unit_of_measurement ? ` ${a.attributes.unit_of_measurement}` : "", u = !!r.expandedEntityIds[n.entity_id], d = Object.entries(a?.attributes ?? {}).filter(([e]) => e !== "friendly_name" && e !== "icon");
					return M`
    <div class="ha-ov-ent-row">
      <div class="ha-ov-ent-main">
        <div class="ha-ov-ent-info" style="cursor:pointer" @click=${(e) => h6(e.currentTarget, n.entity_id)}>
          <div class="ha-ov-ent-name">${s}</div>
          <div class="ha-ov-ent-id">${n.entity_id}</div>
        </div>
        <div class="ha-ov-ent-actions">
          ${e ? function(e, t, n, r, i, a) {
						if (!t || !e.callService || t.state === "unavailable") return N;
						let [o] = n.split(".");
						if (o === "switch" || o === "light" || o === "input_boolean") {
							let r = t.state === "on";
							return M`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void m6(e, n, r ? "turn_off" : "turn_on", {}, a)}
      >
        ${r ? "Turn Off" : "Turn On"}
      </button>
    `;
						}
						if (o === "button" || o === "input_button") return M`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void m6(e, n, "press", {}, a)}
      >
        Press
      </button>
    `;
						if (o === "select" && Array.isArray(t.attributes?.options)) {
							let r = t.attributes.options;
							return M`
      <select
        class="ha-ov-inline-input"
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void m6(e, n, "select_option", { option: t.target.value }, a)}
      >
        ${r.map((e) => M`<option value=${e} ?selected=${e === t.state}>${e}</option>`)}
      </select>
    `;
						}
						return o === "number" ? M`
      <input
        class="ha-ov-inline-input"
        type="number"
        min=${Number(t.attributes?.min ?? 0)}
        max=${Number(t.attributes?.max ?? 100)}
        step=${Number(t.attributes?.step ?? 1)}
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void m6(e, n, "set_value", { value: Number(t.target.value) }, a)}
      />
    ` : N;
					}(e, a, n.entity_id, o, r.busyEntityId === n.entity_id, i) : N}
          ${fo(`${c}${l}`, (
					// node_modules/@faserf/ha-ui/dist/ha-ui/overview-view-sections.js
					function(e, t) {
						let n = e.toLowerCase();
						return n === "unavailable" || n === "unknown" || n === "error" || n === "problem" ? "neg" : n === "on" || n === "connected" || n === "ok" || n === "home" || n === "active" ? "pos" : n === "off" || n === "idle" || n === "standby" || n === "not_home" ? "neutral" : t === "update" && n === "on" ? "warn" : "accent";
					})(c, o))}
          <button
            class="ha-ov-inline-btn"
            title="Copy Entity ID"
            @click=${() => void g6(n.entity_id, i)}
          >
            Copy ID
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Open HA History & More Info"
            @click=${(e) => h6(e.currentTarget, n.entity_id)}
          >
            Details
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Inspect Attributes"
            aria-expanded=${u ? "true" : "false"}
            @click=${() => i.onStateChange({ expandedEntityIds: {
						...r.expandedEntityIds,
						[n.entity_id]: !u
					} })}
          >
            ${u ? "Hide Attrs" : `Attrs (${d.length})`}
          </button>
        </div>
      </div>
      ${u ? M`
            <div class="ha-ov-attr-box">
              ${d.length ? M`
                    <div class="ha-ov-attr-grid">
                      ${d.map(([e, t]) => M`
                          <div class="ha-ov-attr-item">
                            <span class="ha-ov-attr-k">${e}</span>
                            <span class="ha-ov-attr-v">${function(e) {
						if (e == null) return "—";
						if (typeof e == "object") try {
							return JSON.stringify(e, null, 2);
						} catch {
							return String(e);
						}
						return String(e);
					}(t)}</span>
                          </div>
                        `)}
                    </div>
                  ` : M`<div style="font-size:0.78rem;color:var(--muted)">No extra attributes reported.</div>`}
            </div>
          ` : N}
    </div>
  `;
				}(e, r, t, n, o))}
      </div>
    </div>
  `;
			}(e, t, n, a, i, o, r)) : go({
				title: n.entities.length ? "No matching entities" : "No entities registered yet",
				subtitle: n.entities.length ? "Try clearing the search query or platform filter." : `Configure ${t.name} in Settings to add devices and entities.`,
				actionLabel: n.entities.length ? "Clear Filters" : r.onOpenSettings ? "Open Settings" : void 0,
				onAction: n.entities.length ? () => r.onStateChange({
					query: "",
					platformFilter: "all",
					onlyIssues: !1
				}) : r.onOpenSettings
			})}

      ${i?.afterDevicesSlot ?? N}
    </div>
  `;
		}(this.hass, e, this._overview, this.getOverviewCallbacks(), this.getOverviewSlots())}` : a ? M`${a.render()}` : this._tab === "custom" && r ? M`${this.renderCustomSection()}` : function(e) {
			let { meta: t, cfg: n, about: r, isGerman: i, sysTab: a } = e;
			return M`
    <div class="ha-subtabs">
      <button
        class="ha-subtab ${a === "config" ? "active" : ""}"
        @click=${() => e.onOpenSystem("config")}
      >
        ${i ? "Einstellungen" : "Settings"}
      </button>
      <button
        class="ha-subtab ${a === "about" ? "active" : ""}"
        @click=${() => e.onOpenSystem("about")}
      >
        ${i ? "Über & README" : "About & README"}
      </button>
    </div>
    ${a === "config" ? function(e, t, n, r, i, a, o) {
				let s = r6(o?.locale, o?.hass), c = s === "de", l = (e) => {
					o?.onNavigateHa ? o.onNavigateHa(e) : eo(e);
				}, u = on(a), d = a ? M`
        <div class="ha-cfg-appearance-bar">
          <div class="ha-cfg-appearance-meta">
            <span>${c ? "Darstellung (dieses Gerät)" : "Appearance (this device)"}</span>
          </div>
          <faserf-theme-switch
            .theme=${u.theme}
            .oled=${u.oled}
            @change=${(e) => {
					sn(e.detail.theme, e.detail.oled, {
						root: a,
						persist: !0
					}), a.requestUpdate?.();
				}}
          ></faserf-theme-switch>
        </div>
      ` : N;
				if (t.loading) return M`${d}${ho(4, 54)}`;
				let f = t.entries ?? [];
				if (!f.length) return M`${d}${go({
					title: c ? "Keine Konfigurationseinträge gefunden" : "No Config Entries Found",
					subtitle: c ? `Richte ${e} unter Einstellungen → Geräte & Dienste ein.` : `Configure ${e} in Home Assistant Settings → Devices & Services.`,
					actionLabel: c ? "HA-Integrationen öffnen" : "Open HA Integrations",
					onAction: () => l(io(e))
				})}`;
				let p = f.find((e) => e.entry_id === t.selectedEntryId) ?? f[0], m = io(e, p.entry_id), h = t.flow, g = h?.data_schema ?? [], _ = h?.step_id ? o?.meta?.fieldDocs?.steps?.[h.step_id] : void 0, v = function(e, t, n, r) {
					return t ? {
						title: i6(e, `step.${t}.title`, n) || r?.title,
						description: i6(e, `step.${t}.description`, n) || r?.description
					} : r ?? {};
				}(e, h?.step_id, t.liveTranslations, _), y = v.title || (h?.step_id ? d6(h.step_id) : c ? "Optionen" : "Options"), b = p.state === "loaded" ? c ? "Geladen" : "Loaded" : p.state === "setup_retry" ? c ? "Wiederholen" : "Retrying" : p.state, x = (t.stepHistory?.length ?? 0) > 1 && !!o?.onBackStep, S = typeof window < "u" ? `${window.location.origin}${window.location.pathname}?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}` : `?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}`;
				return M`
    <div class="ha-tab-enter">
      ${d}
      ${po({
					eyebrow: c ? `Integrationseinstellungen • ${e}` : `Integration Settings • ${e}`,
					value: p.title || e,
					subtitle: `${c ? "Status" : "Entry state"}: ${b}${h?.step_id ? ` • ${c ? "Schritt" : "Step"}: ${y}` : ""}`,
					badge: fo(b, p.state === "loaded" ? "pos" : "warn"),
					actions: M`
          ${o?.onReloadEntry ? M`
                <button
                  type="button"
                  class="ha-ui-btn"
                  ?disabled=${t.reloadingEntry}
                  @click=${() => o.onReloadEntry?.(p.entry_id)}
                >
                  ${t.reloadingEntry ? c ? "Lädt neu…" : "Reloading…" : c ? "Neu laden" : "Reload Entry"}
                </button>
              ` : N}
          ${o?.onCopyDeepLink ? M`
                <button
                  type="button"
                  class="ha-ui-btn"
                  title=${c ? "Direktlink zu diesen Einstellungen kopieren" : "Copy direct link to these settings"}
                  @click=${() => o.onCopyDeepLink?.(S)}
                >
                  ${c ? "Link" : "Copy Link"}
                </button>
              ` : N}
          ${o?.standalone ? N : M`
                <a
                  class="ha-ui-btn"
                  href=${m}
                  target="_top"
                  @click=${(e) => {
						o?.onNavigateHa && (e.preventDefault(), l(m));
					}}
                >
                  ${c ? "HA-Einstellungen ↗" : "HA Settings ↗"}
                </a>
              `}
        `
				})}

      ${f.length > 1 ? M`
            <div class="ha-glass-card">
              <label class="ha-cfg-label" for="ha-cfg-entry">${c ? "Konfigurationseintrag" : "Config Entry"}</label>
              <select
                id="ha-cfg-entry"
                class="ha-cfg-select"
                style="margin-top:6px"
                .value=${p.entry_id}
                @change=${(e) => i(e.target.value)}
              >
                ${f.map((e) => M`<option value=${e.entry_id}>${e.title}</option>`)}
              </select>
            </div>
          ` : N}

      <div class="ha-glass-card">
        ${h?.type === "create_entry" ? go({
					title: c ? "Einstellungen gespeichert" : "Settings Saved",
					subtitle: c ? "Deine Konfigurationsänderungen wurden übernommen." : "Your configuration changes have been applied.",
					actionLabel: c ? "Optionen erneut öffnen" : "Re-open Options",
					onAction: () => i(p.entry_id)
				}) : h?.type === "show_progress" ? go({
					title: c ? "Vorgang läuft…" : "Operation In Progress",
					subtitle: h.progress_action ? `${c ? "Schritt" : "Step"}: ${d6(h.progress_action)}` : c ? "Home Assistant wendet diese Einstellung gerade an…" : "Home Assistant is applying this configuration step…",
					actionLabel: c ? "Fortschritt prüfen" : "Check Progress",
					onAction: () => i(p.entry_id)
				}) : h?.type === "abort" ? go({
					title: c ? "Dialog abgebrochen" : "Options Flow Aborted",
					subtitle: o6(e, h.reason, t.liveTranslations, s),
					actionLabel: c ? "Neu starten" : "Restart Flow",
					onAction: () => i(p.entry_id)
				}) : h?.type === "menu" && h.menu_options ? (
				// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/view.js
				function(e, t, n, r, i, a, o) {
					let s = a === "de", c = t.menu_options ?? [], l = Array.isArray(c) ? c.map((e) => [e, d6(e)]) : Object.entries(c).map(([e, t]) => [e, String(t)]);
					return M`
    <div class="ha-cfg-step-head">
      <div>
        <strong style="font-size:0.96rem">${r}</strong>
        ${i ? M`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${i}</div>` : N}
      </div>
      ${fo(s ? "Aktion wählen" : "Choose Action", "accent")}
    </div>
    <div class="ha-cfg-menu-grid">
      ${l.map(([r, i]) => {
						let a = function(e, t, n, r, i) {
							return {
								label: t && i6(e, `step.${t}.menu_options.${n}`, i) || r,
								description: t ? i6(e, `step.${t}.menu_option_descriptions.${n}`, i) : void 0
							};
						}(e, t.step_id, r, i, n.liveTranslations);
						return M`
          <button
            type="button"
            class="ha-cfg-menu-card"
            @click=${() => o?.onSelectMenu?.(r)}
          >
            <strong style="font-size:0.9rem">${a.label}</strong>
            <span style="font-size:0.76rem;color:var(--muted)">
              ${a.description || (s ? `${a.label} öffnen →` : `Open ${a.label} step →`)}
            </span>
          </button>
        `;
					})}
    </div>
    ${(n.stepHistory?.length ?? 0) > 1 && o?.onBackStep ? M`
          <div class="ha-cfg-actions">
            <button type="button" class="ha-ui-btn" @click=${o.onBackStep}>
              ← ${s ? "Zurück" : "Back"}
            </button>
          </div>
        ` : N}
  `;
				})(e, h, t, y, v.description, s, o) : g.length ? M`
                      <div class="ha-cfg-step-head">
                        <div>
                          <strong style="font-size:0.96rem">${y}</strong>
                          ${v.description ? M`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${v.description}</div>` : N}
                        </div>
                        <div class="ha-cfg-step-badges">
                          ${t.dirty ? fo(c ? "Ungespeichert" : "Unsaved", "warn") : N}
                          ${(t.stepHistory?.length ?? 0) > 1 ? fo(`${c ? "Schritt" : "Step"} ${t.stepHistory?.length}`, "accent") : N}
                        </div>
                      </div>
                      ${h?.errors?.base ? M`<div class="ha-cfg-err-banner" role="alert">${a6(e, h.errors.base, t.liveTranslations, s)}</div>` : N}
                      ${g.map((e) => function(e, t, n, r, i, a, o) {
					let s = o?.meta?.domain ?? "", c = r6(o?.locale, o?.hass), l = c === "de", { label: u, description: d } = function(e, t, n, r, i) {
						let a = t ? n?.fieldDocs?.steps?.[t] : void 0, o = r && t ? i?.[`component.${r}.options.step.${t}.data.${e}`] || i?.[`component.${r}.config.step.${t}.data.${e}`] : void 0, s = r && t ? i?.[`component.${r}.options.step.${t}.data_description.${e}`] || i?.[`component.${r}.config.step.${t}.data_description.${e}`] : void 0;
						return {
							label: o || a?.data?.[e] || n?.fieldDocs?.flatLabels?.[e] || d6(e),
							description: s || a?.dataDescriptions?.[e] || n?.fieldDocs?.flatDescriptions?.[e] || void 0
						};
					}(e.name, r, o?.meta, s, n.liveTranslations), f = e.required === !0 && !e.optional ? M`<span class="ha-cfg-req" aria-hidden="true">*</span>` : M``, p = M`<span class="ha-cfg-label">${u}${f}</span>`, m = !!n.openInfoKeys?.[e.name], h = function(e, t, n, r) {
						if (!r) return N;
						let i = n === "de" ? "Details & Dokumentation anzeigen" : "Show setting details & documentation";
						return M`
    <button
      type="button"
      class="ha-cfg-info-btn ${t ? "active" : ""}"
      title=${i}
      aria-label=${i}
      aria-expanded=${t ? "true" : "false"}
      @click=${(t) => {
							t.preventDefault(), t.stopPropagation(), r(e);
						}}
    >
      i
    </button>
  `;
					}(e.name, m, c, o?.onToggleInfo), g = function(e, t, n, r, i) {
						if (!n) return N;
						let a = r === "de", o = i?.meta, s = [`${a ? "Typ" : "Type"}: ${e.type || "custom"}`];
						e.default !== void 0 && e.default !== "" && s.push(`${a ? "Standard" : "Default"}: ${String(e.default)}`);
						let c = e.selector?.number?.min ?? e.valueMin, l = e.selector?.number?.max ?? e.valueMax;
						return (c !== void 0 || l !== void 0) && s.push(`${a ? "Bereich" : "Range"}: ${c ?? "—"} .. ${l ?? "—"}`), M`
    <div class="ha-cfg-info-box">
      <div>${t || (a ? "Keine detaillierte Beschreibung für diese Einstellung hinterlegt." : "No detailed inline description configured for this setting.")}</div>
      <div style="font-size:0.72rem;color:var(--muted);margin-top:5px">${s.join(" • ")}</div>
      <div class="ha-cfg-info-links">
        ${i?.onOpenReadme && o?.readmeConfigSectionId ? M`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                @click=${() => i.onOpenReadme?.(o.readmeConfigSectionId)}
              >
                ${a ? "README & Konfig öffnen" : "Open README & Config"}
              </button>
            ` : N}
        ${o?.documentation ? M`
              <a
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                href=${o.documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Docs ↗
              </a>
            ` : N}
      </div>
    </div>
  `;
					}(e, d, m, c, o), _ = i ? a6(s, i, n.liveTranslations, c) : void 0, v = _ ? M`<div class="ha-cfg-err" role="alert">${_}</div>` : N, y = _ ? "true" : "false", b = {
						field: e,
						value: t,
						state: n,
						labelEl: p,
						infoBtn: h,
						infoBox: g,
						errEl: v,
						invalid: y,
						de: l,
						onValueChange: a,
						opts: o
					};
					if (e.type === "boolean" || e.selector?.boolean !== void 0) return M`
      <div class="ha-cfg-toggle-card">
        <div class="ha-cfg-toggle-top">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">${p}${h}</div>
          <label class="ha-switch">
            <input
              type="checkbox"
              .checked=${!!t}
              aria-label=${u}
              @change=${(t) => a(e.name, t.target.checked)}
            />
            <span class="ha-switch-track"></span>
          </label>
        </div>
        ${g}
        ${v}
      </div>
    `;
					let x = e.options ?? e.selector?.select?.options;
					if (x) return (
					// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/field-controls.js
					function(e, t, n) {
						let { field: r, value: i, labelEl: a, infoBtn: o, infoBox: s, errEl: c, invalid: l, onValueChange: u } = e, d = Array.isArray(t) ? t.map((e) => Array.isArray(e) ? [String(e[0]), String(e[1])] : e && typeof e == "object" && "value" in e ? [String(e.value), String(e.label ?? e.value)] : [String(e), String(e)]) : Object.entries(t).map(([e, t]) => [e, String(t)]);
						if (n) {
							let e = Array.isArray(i) ? i.map(String) : [];
							return M`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => {
								let i = e.includes(t);
								return M`
              <button
                type="button"
                class="ha-cfg-pill-opt ${i ? "active" : ""}"
                aria-pressed=${i ? "true" : "false"}
                @click=${() => {
									let n = i ? e.filter((e) => e !== t) : [...e, t];
									u(r.name, n);
								}}
              >
                ${n}
              </button>
            `;
							})}
        </div>
        ${c}
      </div>
    `;
						}
						if (d.length > 0 && d.length <= 4) {
							let e = String(i ?? "");
							return M`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => M`
              <button
                type="button"
                class="ha-cfg-pill-opt ${e === t ? "active" : ""}"
                aria-pressed=${e === t ? "true" : "false"}
                @click=${() => u(r.name, t)}
              >
                ${n}
              </button>
            `)}
        </div>
        ${c}
      </div>
    `;
						}
						return M`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${a}${o}</div>
      ${s}
      <select
        class="ha-cfg-select"
        aria-invalid=${l}
        .value=${String(i ?? "")}
        @change=${(e) => u(r.name, e.target.value)}
      >
        ${d.map(([e, t]) => M`<option value=${e} ?selected=${String(i ?? "") === e}>${t}</option>`)}
      </select>
      ${c}
    </div>
  `;
					})(b, x, e.selector?.select?.multiple);
					if (e.selector?.entity !== void 0 && o?.hass?.states) return function(e) {
						let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l, opts: u } = e, d = t.selector?.entity?.domain, f = Array.isArray(d) ? d.map(String) : d ? [String(d)] : null, p = Object.keys(u?.hass?.states ?? {}).filter((e) => !f || f.some((t) => e.startsWith(`${t}.`))).sort();
						return M`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <select
        class="ha-cfg-select"
        aria-invalid=${s}
        .value=${String(n ?? "")}
        @change=${(e) => l(t.name, e.target.value)}
      >
        <option value="">${c ? "— Entität wählen —" : "— Select Entity —"}</option>
        ${p.map((e) => {
							let t = u?.hass?.states?.[e]?.attributes?.friendly_name;
							return M`<option value=${e} ?selected=${String(n ?? "") === e}>${t ? `${t} (${e})` : e}</option>`;
						})}
      </select>
      ${o}
    </div>
  `;
					}(b);
					if (e.type === "integer" || e.type === "float" || e.selector?.number) return function(e, t, n) {
						let { field: r, value: i, infoBtn: a, infoBox: o, errEl: s, invalid: c, onValueChange: l } = e, u = r.selector?.number, d = u?.min ?? r.valueMin, f = u?.max ?? r.valueMax, p = u?.step ?? (r.type === "float" ? .1 : 1), m = u?.unit_of_measurement, h = d !== void 0 && f !== void 0 && f > d, g = Number(i ?? d ?? 0);
						return M`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row"><span class="ha-cfg-label">${t}${m ? ` (${m})` : ""}${n}</span>${a}</div>
      ${o}
      <div class="ha-cfg-range-row">
        ${h ? M`
              <input
                type="range"
                min=${d}
                max=${f}
                step=${p}
                .value=${String(g)}
                @input=${(e) => l(r.name, Number(e.target.value))}
              />
            ` : N}
        <input
          class="ha-cfg-input"
          aria-invalid=${c}
          style=${h ? "max-width:110px" : ""}
          type="number"
          min=${d ?? N}
          max=${f ?? N}
          step=${p}
          .value=${String(i ?? "")}
          @input=${(e) => {
							let t = e.target.value;
							l(r.name, t === "" ? 0 : Number(t));
						}}
        />
      </div>
      ${s}
    </div>
  `;
					}(b, u, f);
					if (e.selector?.object !== void 0) return function(e) {
						let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l } = e, u = typeof n == "string" ? n : JSON.stringify(n ?? {}, null, 2), d = !1;
						if (typeof n == "string" && n.trim()) try {
							JSON.parse(n);
						} catch {
							d = !0;
						}
						return M`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <textarea
        class="ha-cfg-textarea"
        aria-invalid=${d || s === "true" ? "true" : "false"}
        rows="4"
        .value=${u}
        @change=${(e) => {
							let n = e.target.value;
							try {
								l(t.name, JSON.parse(n));
							} catch {
								l(t.name, n);
							}
						}}
      ></textarea>
      ${d ? M`<div class="ha-cfg-err" role="alert">${c ? "Ungültiges JSON-Format." : "Invalid JSON syntax."}</div>` : N}
      ${o}
    </div>
  `;
					}(b);
					if (e.selector?.text?.multiline) return M`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${h}</div>
        ${g}
        <textarea class="ha-cfg-textarea" aria-invalid=${y} rows="3" .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}></textarea>
        ${v}
      </div>
    `;
					if (e.selector?.time !== void 0 || e.selector?.date !== void 0) return M`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${h}</div>
        ${g}
        <input class="ha-cfg-input" aria-invalid=${y} type=${e.selector?.time === void 0 ? "date" : "time"} .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${v}
      </div>
    `;
					let S = e.selector?.text?.type, C = S === "password" || /token|password|secret|api_key|passphrase/i.test(e.name), w = !!n.revealedSecrets?.[e.name];
					return M`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${p}${h}</div>
      ${g}
      <div style="display:flex;gap:6px;align-items:center">
        <input class="ha-cfg-input" aria-invalid=${y} type=${C && !w ? "password" : S === "url" || S === "email" ? S : "text"} autocomplete=${C ? "new-password" : "off"}
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${C && o?.onToggleSecret ? M`
              <button type="button" class="ha-ui-btn" style="min-height:var(--faserf-tap-min,44px);padding:8px 12px;font-size:0.76rem;flex-shrink:0"
                @click=${() => o.onToggleSecret?.(e.name)}>
                ${w ? l ? "Verbergen" : "Hide" : l ? "Anzeigen" : "Show"}
              </button>
            ` : N}
      </div>
      ${v}
    </div>
  `;
				}(e, t.values[e.name], t, h?.step_id, h?.errors?.[e.name], n, o))}
                      ${t.error ? M`<div class="ha-cfg-err-banner" role="alert">${t.error}</div>` : N}
                      ${t.savedMsg ? M`<div class="ha-cfg-saved-banner">${t.savedMsg}</div>` : N}
                      <div class="ha-cfg-actions">
                        ${x ? M`
                              <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${o.onBackStep}>
                                ← ${c ? "Zurück" : "Back"}
                              </button>
                            ` : N}
                        <div class="ha-cfg-actions-right">
                          <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${() => i(p.entry_id)}>
                            ${c ? "Zurücksetzen" : "Reset"}
                          </button>
                          <button type="button" class="ha-ui-btn primary" ?disabled=${t.saving} @click=${r}>
                            ${t.saving ? c ? "Speichert…" : "Applying…" : c ? "Speichern & weiter" : "Save & Continue"}
                          </button>
                        </div>
                      </div>
                    ` : go({
					title: c ? "Keine Inline-Optionen verfügbar" : "No Inline Options Available",
					subtitle: c ? "Diese Integration nutzt entitätsbasierte oder Zero-Config-Einstellungen." : "This integration uses entity-based or zero-config settings.",
					actionLabel: c ? "In HA-Einstellungen öffnen" : "Open in HA Settings",
					onAction: () => l(m)
				})}
      </div>
    </div>
  `;
			}(t.domain, n, (t, r) => {
				let i = {
					...n.values,
					[t]: r
				};
				e.onCfgChange({
					...n,
					values: i,
					dirty: (
					// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/api.js
					function(e, t) {
						if (!e) return !1;
						let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
						for (let r of n) {
							let n = e[r], i = t[r];
							if (n !== i && JSON.stringify(n ?? null) !== JSON.stringify(i ?? null)) return !0;
						}
						return !1;
					})(n.initialValues, i)
				});
			}, () => e.onSaveConfig(), (t) => e.onLoadConfig(t), e.hostEl, {
				meta: t,
				hass: e.hass,
				locale: i ? "de" : "en",
				standalone: e.standalone,
				onToggleInfo: (t) => {
					e.onCfgChange({
						...n,
						openInfoKeys: {
							...n.openInfoKeys,
							[t]: !n.openInfoKeys?.[t]
						}
					});
				},
				onToggleSecret: (t) => {
					e.onCfgChange({
						...n,
						revealedSecrets: {
							...n.revealedSecrets,
							[t]: !n.revealedSecrets?.[t]
						}
					});
				},
				onSelectMenu: (t) => e.onSaveConfig({ next_step_id: t }),
				onBackStep: () => e.onBackConfigStep(),
				onOpenReadme: (t) => {
					e.onAboutPatch({
						subTab: "readme",
						readmeSectionId: t
					}), e.onOpenSystem("about");
				},
				onReloadEntry: (t) => e.onReloadEntry(t),
				onNavigateHa: (e) => eo(e),
				onCopyDeepLink: (t) => e.onCopyText(t)
			}) : function(e, t, n, r, i) {
				let a = i?.locale === "de", o = e.issueTracker ? `${e.issueTracker.replace(/\/$/, "")}/new/choose` : "", s = e.githubRepo ? `https://github.com/${e.githubRepo}/releases` : "", c = io(e.domain), l = (e) => {
					i?.onNavigateHa ? i.onNavigateHa(e) : eo(e);
				}, u = `${e.domain} v${e.version}`;
				return M`
    <div class="ha-tab-enter">
      ${po({
					eyebrow: e.domain,
					value: e.name,
					subtitle: `${a ? "Lizenz" : "License"}: ${e.license}${e.codeowners.length ? ` • ${a ? "Betreuer" : "Maintainers"}: ${e.codeowners.join(", ")}` : ""}`,
					badge: fo(`v${e.version}`, "accent"),
					actions: M`
          ${i?.onOpenSettings ? M`
                <button type="button" class="ha-ui-btn" @click=${i.onOpenSettings}>
                  ${a ? "Einstellungen" : "Settings"}
                </button>
              ` : N}
          ${o ? M`
                <a class="ha-ui-btn primary" href=${o} target="_blank" rel="noopener noreferrer">
                  ${a ? "Problem melden" : "Report Issue"}
                </a>
              ` : N}
        `
				})}

      <div class="ha-subtabs" role="tablist" aria-label=${a ? "Über-Bereiche" : "About sections"}>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "overview" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "overview" ? "active" : ""}"
          @click=${() => n({ subTab: "overview" })}
        >
          ${a ? "Übersicht & Credits" : "Overview & Credits"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "readme" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "readme" ? "active" : ""}"
          @click=${() => n({ subTab: "readme" })}
        >
          README (${e.readmeSections.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "issues" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "issues" ? "active" : ""}"
          @click=${() => n({ subTab: "issues" })}
        >
          ${a ? "Offene Issues" : "Open Issues"} ${t.issues ? `(${t.issues.length})` : ""}
        </button>
      </div>

      ${t.subTab === "overview" ? M`
            <div class="ha-link-grid">
              ${e.documentation ? M`
                    <a class="ha-link-tile" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Repository</span>
                      <strong>GitHub &amp; Docs ↗</strong>
                      <span class="ha-link-tile-sub">${e.githubRepo || (a ? "Dokumentation öffnen" : "Open documentation")}</span>
                    </a>
                  ` : N}
              ${s ? M`
                    <a class="ha-link-tile" href=${s} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">${a ? "Änderungen" : "Changelog"}</span>
                      <strong>${a ? "Releases & Hinweise ↗" : "Releases & Notes ↗"}</strong>
                      <span class="ha-link-tile-sub">v${e.version}</span>
                    </a>
                  ` : N}
              ${e.issueTracker ? M`
                    <a class="ha-link-tile" href=${e.issueTracker} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Support</span>
                      <strong>Issue Tracker ↗</strong>
                      <span class="ha-link-tile-sub">${a ? "Bugs & Ideen melden" : "Report bugs & features"}</span>
                    </a>
                  ` : N}
              ${i?.standalone ? N : M`
                    <a
                      class="ha-link-tile"
                      href=${c}
                      target="_top"
                      @click=${(e) => {
					i?.onNavigateHa && (e.preventDefault(), l(c));
				}}
                    >
                      <span class="ha-hero-eyebrow">Home Assistant</span>
                      <strong>${a ? "Geräte & Dienste ↗" : "Devices & Services ↗"}</strong>
                      <span class="ha-link-tile-sub">${e.domain}</span>
                    </a>
                  `}
              ${i?.onCopyText ? M`
                    <button
                      type="button"
                      class="ha-link-tile"
                      @click=${() => i.onCopyText?.(u)}
                    >
                      <span class="ha-hero-eyebrow">${a ? "Diagnose-Info" : "Diagnostic Info"}</span>
                      <strong>${u}</strong>
                      <span class="ha-link-tile-sub">${a ? "Zum Kopieren tippen" : "Tap to copy for bug reports"}</span>
                    </button>
                  ` : M`
                    <div class="ha-link-tile" style="cursor:default">
                      <span class="ha-hero-eyebrow">${a ? "Lizenz" : "License"}</span>
                      <strong>${e.license}</strong>
                      <span class="ha-link-tile-sub">${u}</span>
                    </div>
                  `}
            </div>

            <div class="ha-glass-card">
              <div class="ha-hero-eyebrow">${a ? "Credits & Danksagung" : "Credits & Attribution"}</div>
              <p style="margin:8px 0 0;font-size:0.86rem;line-height:1.55">
                ${a ? "Basierend auf dem " : "Powered by the "}
                <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" class="ha-about-owner">
                  HA-UI Standard (FaserF/repo-template) ↗
                </a>
                ${a ? " — einem einheitlichen, modernen Home-Assistant-Panel- und Konfigurationsframework von " : " — a unified, glassmorphic Home Assistant panel & configuration framework maintained by "}
                <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" class="ha-about-owner">@FaserF</a>${e.codeowners.length ? M` (${function(e) {
					return M`${e.map((e, t) => {
						let n = e.replace(/^@/, "").trim();
						return M`${t > 0 ? ", " : ""}<a class="ha-about-owner" href=${`https://github.com/${encodeURIComponent(n)}`} target="_blank" rel="noopener noreferrer">@${n}</a>`;
					})}`;
				}(e.codeowners)})` : ""}.
              </p>
              ${e.credits.length ? M`
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                      ${e.credits.map((e) => fo(e, "neutral"))}
                    </div>
                  ` : N}
            </div>
          ` : t.subTab === "readme" ? function(e, t, n, r) {
					if (!e.readmeSections.length) return go({
						title: r ? "Keine README gefunden" : "No README found",
						subtitle: r ? "Lege eine README.md im Repository-Root an." : "Add a README.md to the repository root."
					});
					let i = e.readmeSections.find((e) => e.id === t.readmeSectionId) ?? e.readmeSections[0];
					return M`
    <div class="ha-subtabs" role="tablist" aria-label=${r ? "README-Kapitel" : "README chapters"}>
      ${e.readmeSections.map((e) => M`
          <button
            type="button"
            role="tab"
            aria-selected=${e.id === i.id ? "true" : "false"}
            class="ha-subtab ${e.id === i.id ? "active" : ""}"
            @click=${() => n({ readmeSectionId: e.id })}
          >
            ${e.title}
          </button>
        `)}
    </div>
    <div class="ha-glass-card ha-md">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0;font-size:1.05rem">${i.title}</h3>
        ${e.documentation ? M`
              <a class="ha-ui-btn" style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            ` : N}
      </div>
      ${co(i.html)}
    </div>
  `;
				}(e, t, n, a) : function(e, t, n, r, i) {
					if (t.issuesLoading) return ho(4, 52);
					if (t.issuesError) return go({
						title: r ? "GitHub-Issues konnten nicht geladen werden" : "Could not load GitHub issues",
						subtitle: t.issuesError,
						actionLabel: i ? r ? "Erneut versuchen" : "Retry" : void 0,
						onAction: i
					});
					let a = t.issues ?? [];
					return a.length ? M`
    <div class="ha-glass-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
        <span class="ha-hero-eyebrow">${r ? "Offene GitHub-Issues" : "Open GitHub Issues"} (${e.githubRepo})</span>
        ${i ? M`<button type="button" class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem;min-height:var(--faserf-tap-min,44px)" @click=${i}>${r ? "Aktualisieren" : "Refresh"}</button>` : N}
      </div>
      ${a.map((e) => M`
          <a class="ha-issue-row" href=${e.html_url} target="_blank" rel="noopener noreferrer">
            <div>
              <strong>#${e.number} ${e.title}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:3px">
                ${r ? "Erstellt am" : "Opened"} ${e.created_at.slice(0, 10)}
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${(e.labels ?? []).slice(0, 2).map((e) => fo(e.name, "accent"))}
            </div>
          </a>
        `)}
    </div>
  ` : go({
						title: r ? "Keine offenen Issues" : "No Open Issues",
						subtitle: e.githubRepo ? r ? `Alles sieht sauber aus in ${e.githubRepo}.` : `Everything looks clean in ${e.githubRepo}.` : r ? "Kein GitHub-Repository verknüpft." : "No GitHub repository linked.",
						actionLabel: n ? r ? "Neues Issue öffnen" : "Open New Issue" : void 0,
						onAction: n ? () => window.open(n, "_blank", "noopener,noreferrer") : void 0
					});
				}(e, t, o, a, r)}

      ${M`
    <footer class="ha-about-footer" data-faserf-footer>
      <div>
        <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>@FaserF ↗</a>
        ${""}
        <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>FaserF/repo-template</a>
      </div>
      <div data-faserf-ai-notice style="margin-top:6px;opacity:0.82;">
        ${a ? "KI-Transparenz: Künstliche Intelligenz unterstützt die Entwicklung und Wartung von FaserF Open-Source-Repositories unter menschlicher Kontrolle." : "AI Transparency: Artificial intelligence assists in developing and maintaining FaserF open-source repositories under human oversight."}
      </div>
    </footer>
  `}
    </div>
  `;
			}(t, r, (t) => {
				e.onAboutPatch(t), t.subTab === "issues" && !r.issues && !r.issuesLoading && e.onLoadIssues();
			}, () => e.onLoadIssues(), {
				locale: i ? "de" : "en",
				standalone: e.standalone,
				onNavigateHa: (e) => eo(e),
				onCopyText: (t) => e.onCopyText(t),
				onOpenSettings: () => e.onOpenSystem("config")
			})}
  `;
		}({
			hostEl: this,
			meta: e,
			hass: this.hass,
			isGerman: this.isGerman,
			standalone: this.standalone,
			sysTab: this._sysTab,
			cfg: this._cfg,
			about: this._about,
			onOpenSystem: (e) => this._openSystem(e),
			onCfgChange: (e) => {
				this._cfg = e;
			},
			onSaveConfig: (e) => void this._saveConfig(e),
			onLoadConfig: (e) => void this._loadConfig(e),
			onBackConfigStep: () => this._goBackConfigStep(),
			onReloadEntry: (e) => void this._reloadEntry(e),
			onAboutPatch: (e) => {
				this._about = {
					...this._about,
					...e
				}, this._syncUrl();
			},
			onLoadIssues: () => void this._loadIssues(),
			onCopyText: (e) => void this.copyText(e)
		})}
      </div>
      ${this._toast ? p6(this._toast, "info", void 0, void 0, () => {
			this._toast = "";
		}) : N}
      ${no(t, o, (e) => {
			this._tab = e, this._syncUrl();
		}, "Navigation", {
			active: this._tab === "system",
			label: this.isGerman ? "Einstellungen & Über" : "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
};
t8 = r8, t8.baseStyles = [
	pb,
	_a,
	uo,
	f6,
	_6,
	lo,
	e6,
	fb
], n8([L({ attribute: !1 })], r8.prototype, "hass", void 0), n8([L({ attribute: !1 })], r8.prototype, "route", void 0), n8([L({ type: Boolean })], r8.prototype, "narrow", void 0), n8([L({ type: Boolean })], r8.prototype, "standalone", void 0), n8([R()], r8.prototype, "_tab", void 0), n8([R()], r8.prototype, "_sysTab", void 0), n8([R()], r8.prototype, "_preferredEntryId", void 0), n8([R()], r8.prototype, "_toast", void 0), n8([R()], r8.prototype, "_overview", void 0), n8([R()], r8.prototype, "_about", void 0), n8([R()], r8.prototype, "_cfg", void 0), n8([R()], r8.prototype, "_resilienceState", void 0);
// node_modules/@faserf/ha-ui/dist/ha-ui/charts.js
var i8 = e`
  .ha-chart-card {
    padding: var(--faserf-space-md, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-chart-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .ha-chart-title {
    margin: 0;
    font-size: var(--faserf-text-base, 1rem);
    font-weight: 700;
    color: var(--faserf-text);
  }
`, 
// node_modules/@faserf/ha-ui/dist/ha-ui/dashboard-card-base.js
a8, o8 = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, s8 = class extends I {
	constructor() {
		super(...arguments), this._config = {}, this.eco = "ha";
	}
	setConfig(e) {
		this._config = e ?? {};
	}
	getCardSize() {
		return 3;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 3,
			min_columns: 6,
			min_rows: 2
		};
	}
	updated(e) {
		if (super.updated(e), e.has("hass")) {
			let e = on(this), t = an(e.theme, this.hass, this);
			sn(e.theme, e.oled, {
				root: this,
				eco: this.eco,
				hass: this.hass
			}), this.setAttribute("data-faserf-resolved-theme", t);
		}
	}
	findStateBySuffix(e) {
		let t = this.hass?.states ?? {}, n = Object.keys(t).find((t) => t.startsWith("sensor.") && e.some((e) => t.endsWith(e)));
		return n ? t[n].state : null;
	}
};
a8 = s8, a8.styles = [pb, e`
      :host {
        display: block;
      }
      ha-card {
        display: block;
        padding: var(--faserf-space-md, 1rem);
        background: var(--ha-card-background, var(--faserf-surface));
        border: 1px solid var(--ha-card-border-color, var(--faserf-border));
        border-radius: var(--ha-card-border-radius, var(--faserf-radius-lg, 18px));
        color: var(--primary-text-color, var(--faserf-text));
      }
      .dc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .dc-title {
        margin: 0;
        font-size: var(--faserf-text-base, 1rem);
        font-weight: 700;
      }
      .dc-link {
        color: var(--faserf-accent-text, var(--primary-color));
        text-decoration: none;
        font-size: var(--faserf-text-xs, 0.78rem);
        font-weight: 600;
        min-height: var(--faserf-tap-min, 44px);
        display: inline-flex;
        align-items: center;
      }
      .dc-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
        gap: 8px;
      }
      .dc-tile {
        background: var(--faserf-surface-2, var(--secondary-background-color));
        border: 1px solid var(--faserf-border, var(--divider-color));
        border-radius: var(--faserf-radius-sm, 10px);
        padding: 10px;
        text-align: center;
      }
      .dc-val {
        font-size: var(--faserf-text-lg, 1.125rem);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--faserf-text, var(--primary-text-color));
      }
      .dc-lbl {
        font-size: var(--faserf-text-xs, 0.75rem);
        color: var(--faserf-text-muted, var(--secondary-text-color));
      }
    `], o8([L({ attribute: !1 })], s8.prototype, "hass", void 0), o8([R()], s8.prototype, "_config", void 0), e`
  .ha-fe-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    margin-bottom: 12px;
  }
  .ha-fe-crumbs {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    font-size: var(--faserf-text-sm, 0.875rem);
  }
  .ha-fe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(192px, 1fr));
    gap: 10px;
  }
  .ha-fe-tile {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    padding: 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    transition: border-color var(--faserf-duration-fast, 160ms) ease;
  }
  .ha-fe-tile:hover {
    border-color: var(--faserf-accent);
  }
  .ha-fe-btn {
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    font-size: var(--faserf-text-xs, 0.78rem);
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ha-fe-btn.primary {
    background: var(--faserf-accent);
    color: var(--faserf-on-accent);
    border-color: transparent;
  }
`, e`
  .ha-ir-card {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ha-ir-field label {
    display: block;
    font-size: var(--faserf-text-sm, 0.875rem);
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--faserf-text);
  }
  .ha-ir-input,
  .ha-ir-textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-ir-textarea {
    min-height: 96px;
    resize: vertical;
  }
  .ha-ir-pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    background: var(--faserf-surface-2);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-sm, 10px);
    padding: 12px;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
    max-height: 240px;
    overflow: auto;
  }
`, e`
  .ha-quota-buckets {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
  }
  .ha-quota-bucket {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ha-quota-bucket-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-quota-bucket-head strong {
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .ha-quota-bar-track {
    height: 7px;
    border-radius: 999px;
    background: var(--surface-2, rgba(255, 255, 255, 0.08));
    overflow: hidden;
  }
  .ha-quota-bar-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 300ms var(--ha-ui-spring, ease);
  }
  .ha-quota-bar-fill.warn {
    background: var(--warn, #f59e0b);
  }
  .ha-quota-bar-fill.neg {
    background: var(--neg, #ef4444);
  }
  .ha-breakdown-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-breakdown-row {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .ha-breakdown-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
  }
  .ha-breakdown-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ha-breakdown-value {
    color: var(--muted);
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .ha-spark-bars {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 54px;
    padding-top: 4px;
  }
  .ha-spark-col {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    min-width: 0;
  }
  .ha-spark-bar {
    width: 100%;
    min-height: 2px;
    border-radius: 4px 4px 0 0;
    background: color-mix(in srgb, var(--accent) 80%, transparent);
    transition: height 240ms ease;
  }
  .ha-spark-lbl {
    font-size: 0.62rem;
    color: var(--muted);
    margin-top: 2px;
    white-space: nowrap;
  }
`, e`
  .ha-log-shell {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    overflow: hidden;
  }
  .ha-log-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 10px 12px;
    border-bottom: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
  }
  .ha-log-list {
    max-height: 420px;
    overflow: auto;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
  }
  .ha-log-row {
    display: grid;
    grid-template-columns: auto auto 1fr;
    gap: 8px;
    padding: 6px 12px;
    border-bottom: 1px solid var(--faserf-border);
    align-items: baseline;
  }
  .ha-log-row:last-child {
    border-bottom: none;
  }
  .ha-log-lvl {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.7rem;
  }
  .ha-log-lvl.error { color: var(--faserf-err); }
  .ha-log-lvl.warning { color: var(--faserf-warn); }
  .ha-log-lvl.info { color: var(--faserf-info); }
  .ha-log-lvl.debug { color: var(--faserf-text-muted); }
`, e`
  .ha-std-shell {
    display: flex;
    flex-direction: column;
    gap: var(--faserf-space-md, 1rem);
    container-type: inline-size;
  }
  .ha-std-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    /**
     * 4 primary tabs (General · Appearance · Connections · Advanced) + Cmd+K search
     */
    padding: 4px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
  }
  .ha-std-tab {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid transparent;
    background: transparent;
    color: var(--faserf-text-muted, var(--muted));
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-std-tab[aria-selected="true"] {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, #ffffff);
  }
  .ha-std-tab:focus-visible,
  .ha-std-refresh:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }
  .ha-std-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: var(--faserf-space-sm, 0.75rem);
  }
  .ha-std-card {
    padding: var(--faserf-density-pad, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-std-kpi-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-kpi-value {
    margin-block-start: 4px;
    font-size: clamp(1.25rem, 1rem + 0.8cqi, 1.65rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .ha-std-kpi-sub {
    margin-block-start: 2px;
    font-size: 0.78rem;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-std-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    font-variant-numeric: tabular-nums;
  }
  .ha-std-refresh {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface-2, var(--surface-2));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  @container (max-width: 34rem) {
    .ha-std-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;
// panel/src/styles.ts
var c8 = e`
  :host {
    display: block;
    min-height: 100vh;
    background: var(--faserf-bg, var(--primary-background-color));
    color: var(--faserf-text, var(--primary-text-color));
    font-family: var(--faserf-font-sans, system-ui, -apple-system, sans-serif);
    box-sizing: border-box;
  }

  .shell {
    max-width: 1440px;
    margin: 0 auto;
    padding: var(--faserf-space-md, 1rem);
    display: flex;
    flex-direction: column;
    gap: var(--faserf-space-md, 1rem);
  }

  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--faserf-space-sm, 0.75rem);
    padding-bottom: var(--faserf-space-sm, 0.75rem);
    border-bottom: 1px solid var(--faserf-border);
  }

  .brand {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .brand h1 {
    margin: 0;
    font-size: 1.35rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .brand small {
    color: var(--faserf-text-muted);
    font-size: 0.8rem;
  }

  .tabs {
    display: flex;
    gap: var(--faserf-space-2xs, 0.25rem);
    flex-wrap: wrap;
    align-items: center;
  }

  button {
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-md, 10px);
    padding: 0.45rem 0.85rem;
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease;
  }

  button:hover {
    background: var(--faserf-surface-3);
    border-color: var(--faserf-border-strong);
  }

  button.primary,
  button.active {
    background: var(--faserf-accent);
    color: var(--faserf-on-accent);
    border-color: transparent;
    font-weight: 600;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    gap: var(--faserf-space-sm, 0.75rem);
  }

  .kpi {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 14px);
    padding: var(--faserf-space-md, 1rem);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .kpi-label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--faserf-text-muted);
    font-weight: 600;
  }

  .kpi-val {
    font-size: 1.65rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }

  .kpi-sub {
    font-size: 0.78rem;
    color: var(--faserf-text-subtle);
    font-variant-numeric: tabular-nums;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--faserf-space-sm, 0.75rem);
  }

  .card {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 14px);
    padding: var(--faserf-space-md, 1rem);
    display: flex;
    flex-direction: column;
    gap: var(--faserf-space-xs, 0.5rem);
  }

  .row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--faserf-space-xs, 0.5rem);
    flex-wrap: wrap;
  }

  .actions {
    display: flex;
    gap: var(--faserf-space-xs, 0.5rem);
    flex-wrap: wrap;
  }

  .meta {
    margin: 0;
    font-size: 0.85rem;
    color: var(--faserf-text-muted);
    font-variant-numeric: tabular-nums;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 600;
    background: var(--faserf-ok-soft);
    color: var(--faserf-ok);
  }

  .pill.offline {
    background: var(--faserf-err-soft);
    color: var(--faserf-err);
  }

  .pill.warn {
    background: var(--faserf-warn-soft);
    color: var(--faserf-warn);
  }

  .dpad {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--faserf-space-xs, 0.5rem);
    max-width: 240px;
    margin: var(--faserf-space-xs, 0.5rem) auto;
  }

  .update-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: var(--faserf-space-xs, 0.5rem);
    border-top: 1px solid var(--faserf-border);
  }

  .err-text {
    color: var(--faserf-err);
    font-size: 0.78rem;
  }

  .notes {
    white-space: pre-wrap;
    font-family: var(--faserf-font-mono);
    font-size: 0.75rem;
    color: var(--faserf-text-muted);
    margin: 4px 0 0;
  }

  .field {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--faserf-space-sm, 0.75rem);
    padding: 6px 0;
  }

  input[type="number"],
  select {
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-sm, 8px);
    padding: 6px 10px;
    font: inherit;
    font-variant-numeric: tabular-nums;
  }

  .table-wrap {
    overflow-x: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    text-align: left;
    padding: 8px 10px;
    border-bottom: 1px solid var(--faserf-border);
  }

  th {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--faserf-text-muted);
  }

  .chart-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .status-banner {
    font-size: 0.8rem;
    color: var(--faserf-info);
  }

  @media (max-width: 640px) {
    .shell {
      padding: var(--faserf-space-sm, 0.75rem);
    }
    .grid {
      grid-template-columns: 1fr;
    }
  }
`;
// \0@oxc-project+runtime@0.164.0/helpers/esm/decorate.js
function l8(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// panel/src/index.ts
var u8 = class extends I {
	constructor(...e) {
		super(...e), this._tab = "overview", this._devices = [], this._loading = !1, this._errorMessage = "", this._loadedOnce = !1, this._ambient = {
			interval_seconds: 60,
			wallpaper_source: "all",
			custom_url: "",
			show_weather: !0,
			show_energy: !0,
			show_calendar: !0,
			show_media: !0,
			show_updates: !0,
			show_seconds: !1,
			energy_saver: !0,
			dim_level: .35,
			spatial_depth_mode: "subtle"
		}, this._status = "", this._action = async (e, t, n = {}) => {
			this.hass && (await this.hass.callWS({
				type: "cevlon/device_action",
				entry_id: e,
				action: t,
				data: n
			}), this._status = `Executed ${t}`, await this._refresh());
		}, this._saveAmbient = async () => {
			if (!this.hass) return;
			let e = await this.hass.callWS({
				type: "cevlon/ambient_config",
				settings: this._ambient
			});
			e?.settings && (this._ambient = e.settings), this._status = "Ambient settings saved";
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.hass && !this._loadedOnce && (this._loadedOnce = !0, this._refresh());
	}
	updated(e) {
		e.has("hass") && this.hass && !this._loadedOnce && (this._loadedOnce = !0, this._refresh());
	}
	async _refresh() {
		if (!this.hass) this._loading = !1;
		else {
			this._loading = !0, this._errorMessage = "";
			try {
				let e = await this.hass.callWS({ type: "cevlon/devices_snapshot" });
				this._devices = e?.devices ?? [];
				let t = await this.hass.callWS({ type: "cevlon/ambient_config" });
				t?.settings && (this._ambient = t.settings);
			} catch (e) {
				this._errorMessage = e instanceof Error ? e.message : String(e);
			} finally {
				this._loading = !1;
			}
		}
	}
	render() {
		return M`
      <div class="shell">
        <header class="topbar">
          <div class="brand">
            <h1>Smart Home Launcher</h1>
            ${this._status ? M`<small class="status-banner">${this._status}</small>` : M`<small>TV & Kiosk Fleet Control</small>`}
          </div>
          <nav class="tabs" aria-label="Panel Navigation">
            ${[
			{
				id: "overview",
				label: "Overview"
			},
			{
				id: "remote",
				label: "Remote"
			},
			{
				id: "updates",
				label: "Updates"
			},
			{
				id: "kiosk",
				label: "Settings"
			}
		].map((e) => M`<button
                  class=${this._tab === e.id ? "active" : ""}
                  @click=${() => this._tab = e.id}
                >
                  ${e.label}
                </button>`)}
            <button @click=${() => this._refresh()}>Refresh</button>
          </nav>
        </header>
        ${this._tab === "kiosk" || this._tab === "diagnostics" || this._tab === "about" ? M`
              <section class="settings-stack">
                ${function(e, t, n) {
			return M`
    <section class="card">
      <strong>Ambient Kiosk Settings</strong>
      <div class="field">
        <label for="ambient-interval">Interval (seconds)</label>
        <input
          id="ambient-interval"
          type="number"
          min="10"
          .value=${String(e.interval_seconds)}
          @change=${(n) => {
				t({
					...e,
					interval_seconds: Number(n.target.value) || 60
				});
			}}
        />
      </div>
      <div class="field">
        <label for="ambient-dim">Dim level</label>
        <input
          id="ambient-dim"
          type="number"
          step="0.05"
          min="0"
          max="0.95"
          .value=${String(e.dim_level)}
          @change=${(n) => {
				t({
					...e,
					dim_level: Number(n.target.value) || 0
				});
			}}
        />
      </div>
      <div class="field">
        <label for="ambient-source">Wallpaper source</label>
        <select
          id="ambient-source"
          .value=${e.wallpaper_source}
          @change=${(n) => {
				t({
					...e,
					wallpaper_source: n.target.value
				});
			}}
        >
          <option value="all">All sources</option>
          <option value="unsplash">Curated landscapes</option>
          <option value="local">Local media</option>
          <option value="custom">Custom URL</option>
        </select>
      </div>
      <div class="field">
        <label for="ambient-spatial-depth">Layer Elevation Depth</label>
        <select
          id="ambient-spatial-depth"
          .value=${e.spatial_depth_mode ?? "subtle"}
          @change=${(n) => {
				let r = n.target.value;
				t({
					...e,
					spatial_depth_mode: r
				});
			}}
        >
          <option value="off">Off (Flat)</option>
          <option value="subtle">Subtle (Default)</option>
          <option value="cinema">Cinema Depth</option>
        </select>
      </div>
      <div class="actions">
        <button class="primary" @click=${n}>Save Ambient Settings</button>
      </div>
    </section>
  `;
		}(this._ambient, (e) => {
			this._ambient = e;
		}, this._saveAmbient)}
                ${function(e) {
			let t = Object.values(e?.states ?? {}).filter((e) => e.entity_id.includes("smarthome_launcher") || e.entity_id.includes("launcher")).slice(0, 40);
			return M`
    <section class="card">
      <div class="row">
        <strong>Integration Diagnostics</strong>
        <span class="meta">${fn(t.length)} entities</span>
      </div>
      ${t.length === 0 ? M`<p class="meta">No launcher entities reported by Home Assistant yet.</p>` : M`
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Entity ID</th>
                    <th>State</th>
                    <th>Friendly Name</th>
                  </tr>
                </thead>
                <tbody>
                  ${t.map((e) => M`
                      <tr>
                        <td>${e.entity_id}</td>
                        <td>${mn(e.state)}</td>
                        <td>${mn(e.attributes?.friendly_name)}</td>
                      </tr>
                    `)}
                </tbody>
              </table>
            </div>
          `}
    </section>
  `;
		}(this.hass)}
                ${M`
    <section class="card">
      <strong>Smart Home Launcher Integration</strong>
      <p class="meta">Hybrid transport: Companion (:8765) → Android TV Remote v2 → ADB TCP / Wireless Debugging.</p>
      <p class="meta">Includes dynamic Update Store entities, native Ambilight/Wallpaper sync, and zero-copy HA auth.</p>
    </section>
  `}
              </section>
            ` : function(e, t) {
			return function(e, t) {
				let n = function(e) {
					if ((
					// node_modules/@faserf/ui-core/dist/view-state.js
					function(e) {
						if (!e || typeof e != "object") return !1;
						let t = e.status;
						return t === "loading" || t === "empty" || t === "error" || t === "data";
					})(e)) return e.status === "error" ? {
						...e,
						message: e.message || hn(e.error)
					} : e;
					if (e.loading) return { status: "loading" };
					if (e.error !== null && e.error !== void 0 && e.error !== "") return {
						status: "error",
						error: e.error,
						message: hn(e.error),
						heading: e.errorHeading,
						retryLabel: e.retryLabel
					};
					let t = e.data;
					return t == null || (e.isEmpty ? e.isEmpty(t) : un(t) || (Array.isArray(t) ? t.length === 0 : t instanceof Map || t instanceof Set ? t.size === 0 : typeof t == "object" && Object.getPrototypeOf(t) === Object.prototype && Object.keys(t).length === 0)) ? {
						status: "empty",
						heading: e.emptyHeading,
						description: e.emptyDescription,
						actionLabel: e.emptyActionLabel
					} : {
						status: "data",
						data: t
					};
				}(e);
				switch (n.status) {
					case "loading": return t.loading();
					case "error": return t.error(n.message, n);
					case "empty": return t.empty(n);
					case "data": return t.data(n.data);
				}
			}(e, {
				loading: () => M`
      <faserf-skeleton
        .count=${t.skeletonCount ?? 3}
        .height=${t.skeletonHeight ?? "1.25rem"}
        .label=${t.skeletonLabel ?? "Loading…"}
      ></faserf-skeleton>
    `,
				error: (e, n) => M`
      <faserf-error-state
        .heading=${n.heading ?? t.errorHeading ?? "Something went wrong"}
        .message=${e}
        .retryLabel=${n.retryLabel ?? t.retryLabel ?? "Retry"}
        ?hide-retry=${!t.onRetry}
        @retry=${() => t.onRetry?.()}
      ></faserf-error-state>
    `,
				empty: (e) => M`
      <faserf-empty-state
        .heading=${e.heading ?? t.emptyHeading ?? "No data available"}
        .description=${e.description ?? t.emptyDescription ?? ""}
        .actionLabel=${e.actionLabel ?? t.emptyActionLabel ?? ""}
        @action=${() => t.onEmptyAction?.()}
      ></faserf-empty-state>
    `,
				data: (e) => t.renderData(e)
			});
		}({
			loading: this._loading,
			error: this._errorMessage || void 0,
			data: this._devices,
			emptyHeading: "No launcher devices paired",
			emptyDescription: "Add a Smart Home Launcher entry in Integrations to manage TV and kiosk hosts.",
			errorHeading: "Failed to load launcher devices"
		}, {
			onRetry: () => void this._refresh(),
			renderData: (e) => this._tab === "remote" ? function(e, t) {
				return M`
    <div class="grid">
      ${e.map((e) => M`
          <article class="card">
            <div class="row">
              <strong>${e.device_name}</strong>
              <span class="pill ${e.online ? "" : "offline"}">${e.online ? "ready" : "offline"}</span>
            </div>
            <div class="dpad">
              <div></div>
              <button @click=${() => t(e.entry_id, "key", { key: "DPAD_UP" })}>Up</button>
              <div></div>
              <button @click=${() => t(e.entry_id, "key", { key: "DPAD_LEFT" })}>Left</button>
              <button class="primary" @click=${() => t(e.entry_id, "key", { key: "DPAD_CENTER" })}>OK</button>
              <button @click=${() => t(e.entry_id, "key", { key: "DPAD_RIGHT" })}>Right</button>
              <div></div>
              <button @click=${() => t(e.entry_id, "key", { key: "DPAD_DOWN" })}>Down</button>
              <div></div>
            </div>
            <div class="actions">
              <button @click=${() => t(e.entry_id, "key", { key: "BACK" })}>Back</button>
              <button @click=${() => t(e.entry_id, "key", { key: "HOME" })}>Home</button>
              <button @click=${() => t(e.entry_id, "key", { key: "VOLUME_DOWN" })}>Vol -</button>
              <button @click=${() => t(e.entry_id, "key", { key: "VOLUME_UP" })}>Vol +</button>
              <button @click=${() => t(e.entry_id, "key", { key: "MEDIA_PLAY_PAUSE" })}>Play/Pause</button>
            </div>
          </article>
        `)}
    </div>
  `;
			}(e, this._action) : this._tab === "updates" ? function(e, t) {
				return M`
    <div class="grid">
      ${e.map((e) => {
					let n = e.updates.filter((e) => e.update_available).length;
					return M`
          <article class="card">
            <div class="row">
              <strong>${e.device_name} (${fn(n)} available)</strong>
              <div class="actions">
                <button @click=${() => t(e.entry_id, "check_updates")}>Check</button>
                ${n > 0 ? M`<button class="primary" @click=${() => t(e.entry_id, "update_all")}>Update All</button>` : N}
              </div>
            </div>
            ${e.updates.map((n) => M`
                <div class="update-item">
                  <div class="row">
                    <span>${n.name} (${mn(n.installed_version)} → ${mn(n.latest_version)})</span>
                    ${n.in_progress ? M`<span class="pill warn">${n.phase ?? "Installing"} ${pn((n.progress ?? 0) / 100)}</span>` : n.update_available ? M`<button @click=${() => t(e.entry_id, "install_update", {
						id: n.id,
						version: n.latest_version
					})}>Install</button>` : M`<span class="pill">OK</span>`}
                  </div>
                  ${n.last_error ? M`<small class="err-text">${n.last_error}</small>` : N}
                  ${n.status_message && n.in_progress ? M`<small class="meta">${n.status_message}</small>` : N}
                  ${n.release_summary ? M`<details><summary class="meta">Release notes</summary><pre class="notes">${n.release_summary}</pre></details>` : N}
                </div>
              `)}
          </article>
        `;
				})}
    </div>
  `;
			}(e, this._action) : function(e, t) {
				let n = e.map((e) => e.vitals.cpu_percent).filter((e) => typeof e == "number"), r = n.length >= 2 ? n : [n[0] ?? 18, (n[0] ?? 18) + 4], i = e.map((e) => ({
					label: e.device_name,
					value: Number(e.vitals.ram_percent ?? 0),
					displayValue: e.vitals.ram_percent == null ? "—" : pn(e.vitals.ram_percent / 100),
					color: e.online ? "var(--faserf-accent)" : "var(--faserf-err)"
				}));
				return M`
    ${(
				// panel/src/views.ts
				function(e) {
					let t = e.filter((e) => e.online).length, n = e.reduce((e, t) => e + t.updates.filter((e) => e.update_available).length, 0), r = e.map((e) => e.vitals.cpu_percent).filter((e) => typeof e == "number"), i = r.length ? r.reduce((e, t) => e + t, 0) / r.length : null, a = e.map((e) => e.vitals.ram_percent).filter((e) => typeof e == "number"), o = a.length ? a.reduce((e, t) => e + t, 0) / a.length : null;
					return M`
    <section class="kpi-grid" aria-label="Launcher Fleet KPIs">
      <div class="kpi">
        <span class="kpi-label">Devices Online</span>
        <span class="kpi-val">${fn(t)} / ${fn(e.length)}</span>
        <span class="kpi-sub">${pn(e.length ? t / e.length : 0)} reachable</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">Pending Updates</span>
        <span class="kpi-val">${fn(n)}</span>
        <span class="kpi-sub">${n > 0 ? "Action available" : "All up to date"}</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">Avg CPU Load</span>
        <span class="kpi-val">${i === null ? mn(null) : pn(i / 100)}</span>
        <span class="kpi-sub">Across active TV/kiosk hosts</span>
      </div>
      <div class="kpi">
        <span class="kpi-label">Avg Memory</span>
        <span class="kpi-val">${o === null ? mn(null) : pn(o / 100)}</span>
        <span class="kpi-sub">Live companion telemetry</span>
      </div>
    </section>
  `;
				})(e)}
    <div class="grid">
      <div class="card chart-row">
        <div class="row">
          <strong>Fleet CPU Profile</strong>
          <span class="meta">${fn(e.length)} nodes</span>
        </div>
        ${ha(r, {
					width: 320,
					height: 64,
					color: "var(--faserf-accent)",
					label: "Fleet CPU profile"
				})}
      </div>
      <div class="card chart-row">
        <strong>Memory Utilization</strong>
        ${ga(i, {
					maxItems: 8,
					defaultColor: "var(--faserf-accent)"
				})}
      </div>
    </div>
    <div class="grid">
      ${e.map((e) => M`
          <article class="card">
            <div class="row">
              <strong>${e.device_name}</strong>
              <span class="pill ${e.online ? "" : "offline"}">
                ${e.online ? e.active_transport ?? "online" : "offline"}
              </span>
            </div>
            <p class="meta">
              ${e.device_class} · v${mn(e.launcher_version)} · ${e.foreground_app ?? "idle"}
            </p>
            <p class="meta">
              CPU ${e.vitals.cpu_percent == null ? "—" : pn(e.vitals.cpu_percent / 100)} ·
              RAM ${e.vitals.ram_percent == null ? "—" : pn(e.vitals.ram_percent / 100)} ·
              Free ${e.vitals.storage_free_percent == null ? "—" : pn(e.vitals.storage_free_percent / 100)}
            </p>
            <div class="actions">
              <button class="primary" @click=${() => t(e.entry_id, "check_updates")}>Check Updates</button>
              <button @click=${() => t(e.entry_id, "key", { key: "HOME" })}>Home</button>
              <button @click=${() => t(e.entry_id, "key", { key: "WAKEUP" })}>Wake</button>
            </div>
          </article>
        `)}
    </div>
  `;
			}(e, this._action)
		})}
        ${N}
      </div>
    `;
	}
}, d8 = (u8.styles = [
	pb,
	i8,
	c8
], u8);
l8([L({ attribute: !1 })], d8.prototype, "hass", void 0), l8([R()], d8.prototype, "_tab", void 0), l8([R()], d8.prototype, "_devices", void 0), l8([R()], d8.prototype, "_loading", void 0), l8([R()], d8.prototype, "_errorMessage", void 0), l8([R()], d8.prototype, "_ambient", void 0), l8([R()], d8.prototype, "_status", void 0), d8 = l8([((e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
})("cevlon-panel")], d8);
export { d8 as SmartHomeLauncherPanel };
