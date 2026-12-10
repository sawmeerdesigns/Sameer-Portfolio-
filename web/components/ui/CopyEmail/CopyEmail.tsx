'use client';
import { useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon/Icon';
import './CopyEmail.css';

function legacyCopy(text: string) {
  const field = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
  field.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(field);
  field.select();
  const ok = document.execCommand('copy');
  field.remove();
  if (!ok) throw new Error('copy failed');
}

// Hero "Copy email": Clipboard API, with a legacy fallback for older browsers.
export function CopyEmail({ email: EMAIL }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [status, setStatus] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(EMAIL);
      else legacyCopy(EMAIL);
      setState('copied');
      setStatus(`Email address ${EMAIL} copied to clipboard`);
    } catch {
      setState('failed');
      setStatus(`Couldn’t copy automatically. The address is ${EMAIL}.`);
    }
    clearTimeout(timer.current);
    // On failure the address stays visible so it can be copied by hand.
    timer.current = setTimeout(() => setState((s) => (s === 'failed' ? s : 'idle')), 2000);
  };

  return (
    <>
      <button className={`button button-primary button-copy${state === 'copied' ? ' is-copied' : ''}`} type="button" onClick={copy}>
        {state === 'copied' ? <>Copied <Icon name="check" /></> : state === 'failed' ? EMAIL : <>Copy email <Icon name="copy" /></>}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">{status}</span>
    </>
  );
}
