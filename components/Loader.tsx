'use client';

import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 850);
    return () => clearTimeout(t);
  }, []);

  if (hidden) return null;

  return (
    <div id="loader" role="status" aria-label="Loading">
      <div className="loader-inner">
        ZIHAN <span>EDITOR</span>
      </div>
    </div>
  );
}
