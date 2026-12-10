import { VisualEditing } from 'next-sanity/visual-editing';
import './DraftBar.css';

// Rendered only in draft mode: the Presentation tool bridge, plus a way out when previewing outside the Studio.
export function DraftBar() {
  return (
    <>
      <VisualEditing />
      <a className="draft-bar mono" href="/api/draft-mode/disable">Previewing drafts · exit preview</a>
    </>
  );
}
