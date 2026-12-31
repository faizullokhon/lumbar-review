import { Component, type ReactNode } from 'react';
/** Shown when the app or its storage cannot open. It uses no app code, so the warning signs stay readable. */
export function Failed() {
  return <main className="main stack" style={{ maxWidth: 680, margin: '0 auto' }}><h1>Lumbar could not open / Lumbar не открылся</h1>
    <p>Your records are still stored in this browser. Do not clear browser data. / Ваши записи остались в этом браузере. Не очищайте его данные.</p>
    <p><button type="button" className="btn primary" onClick={() => location.reload()}>Reload / Перезагрузить</button></p>
    <p><strong>Go to an emergency department now if you have numbness between your legs, new bladder or bowel trouble, or symptoms in both legs.</strong></p>
    <p lang="ru"><strong>Срочно обратитесь в приёмное отделение, если появились онемение в промежности, проблемы с мочеиспусканием или стулом либо симптомы в обеих ногах.</strong></p></main>;
}
/** Last resort if the whole app fails to draw. */
export class Crash extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <Failed />;
  }
}
