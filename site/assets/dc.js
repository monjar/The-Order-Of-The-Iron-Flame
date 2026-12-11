// Minimal runtime for the design's template syntax:
//   {{path}}                         value binding (text or attribute)
//   <sc-if value="{{cond}}">         conditional block
//   <sc-for list="{{xs}}" as="x">    repeated block
// The template stays as HTML in a <template> element; each render walks it
// and produces Preact vnodes, so Preact's diffing keeps input focus intact.
import { h, Component } from "./vendor/preact.module.js";

const ONE = /^\{\{\s*([\w$.]+)\s*\}\}$/;
const ANY = /\{\{\s*([\w$.]+)\s*\}\}/g;

function lookup(scope, path) {
  let v = scope;
  for (const k of path.split(".")) {
    if (v == null) return undefined;
    v = v[k];
  }
  return v;
}

function resolve(str, scope) {
  const m = ONE.exec(str);
  if (m) return lookup(scope, m[1]);
  return str.replace(ANY, (_, p) => {
    const v = lookup(scope, p);
    return v == null ? "" : String(v);
  });
}

function children(node, scope) {
  const out = [];
  for (const c of node.childNodes) {
    const r = convert(c, scope);
    if (Array.isArray(r)) out.push(...r);
    else if (r != null) out.push(r);
  }
  return out;
}

function convert(node, scope) {
  if (node.nodeType === 3) {
    if (!node.data.includes("{{")) return node.data;
    const v = resolve(node.data, scope);
    return v == null || v === false ? null : v;
  }
  if (node.nodeType !== 1) return null;
  const tag = node.localName;
  if (tag === "sc-if") return resolve(node.getAttribute("value"), scope) ? children(node, scope) : null;
  if (tag === "sc-for") {
    const list = resolve(node.getAttribute("list"), scope) || [];
    const as = node.getAttribute("as");
    return list.flatMap((item) => children(node, Object.assign(Object.create(scope), { [as]: item })));
  }
  const props = {};
  for (const a of node.attributes) {
    let name = a.name;
    if (name.startsWith("hint-")) continue;
    // The design's onChange follows React: it fires on every keystroke.
    if (name === "onchange" && (tag === "input" || tag === "textarea")) name = "oninput";
    props[name] = a.value.includes("{{") ? resolve(a.value, scope) : a.value;
  }
  return h(tag, props, ...children(node, scope));
}

let template = null;
export function useTemplate(el) {
  template = el.content;
}

export class DCLogic extends Component {
  render() {
    return children(template, this.renderVals());
  }
}
