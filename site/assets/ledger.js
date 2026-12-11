import { h, render, Component } from "./vendor/preact.module.js";
import { useTemplate } from "./dc.js";
import { Component as Ledger } from "./ledger-component.js";
import { getGround, onGroundChange } from "./site.js";

useTemplate(document.getElementById("ledger-template"));

class App extends Component {
  componentDidMount() {
    onGroundChange(() => this.forceUpdate());
  }
  render() {
    return h(Ledger, { ground: getGround() });
  }
}

render(h(App), document.getElementById("app"));
