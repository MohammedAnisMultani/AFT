import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function SearchBox({ className }: { className: string }) {
  const [text, setText] = useState('');
  const navigate = useNavigate();

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        navigate(`/shop?q=${encodeURIComponent(text)}`);
      }}
    >
      <Search size={17} />
      <input
        type="search"
        placeholder="Search tools..."
        aria-label="Search tools"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
    </form>
  );
}