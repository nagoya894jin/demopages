import { Component, type ReactNode } from "react";

/** 3D表示が使えない環境でも、その部分だけを隠してページ全体は表示し続ける。 */
export default class HideOnError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
