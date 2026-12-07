export default function LayoutBoard({ children }) {
  return (
    <div className="layout-board">
      <div className="board-backdrop" aria-hidden="true" />
      <div className="board-overlay" aria-hidden="true" />
      {children}
    </div>
  );
}
export function SectionSpacer({ id }) {
  return (
    <div id={id} aria-hidden="true">
      <LayoutBoard />
    </div>
  );
}
export function LoadingCurtain() {
  return (
    <div id="loading-screen" className="page-curtain" aria-hidden="true">
      <LayoutBoard />
    </div>
  );
}
