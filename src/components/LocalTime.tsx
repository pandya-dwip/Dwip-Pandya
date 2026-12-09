import { useEffect, useState } from 'react';
import { profile } from '../data/content';

const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: profile.timeZone });

export default function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <time dateTime={now.toISOString()}>{fmt.format(now)} IST</time>;
}
